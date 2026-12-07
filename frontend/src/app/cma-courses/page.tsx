'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import EnquiryModal from '@/components/EnquiryModal';
import { fetchCaBatches, fetchCourses, fetchPublicSettings, extractYoutubeId, submitEnquiryApi, formatBatchDate, formatCourseLevelName, CaBatch, Course, CourseLevel } from '@/lib/api';

import {
  CheckCircle2,
  GraduationCap,
  Calendar,
  BookOpen,
  Clock,
  Award,
  ChevronDown,
  ChevronUp,
  Play,
  Send,
  Sparkles,
  Users,
  ClipboardCheck,
  ArrowRight,
  ShieldCheck,
  Building2,
  Landmark,
  TrendingUp,
  FileText,
  HelpCircle,
  Phone,
  Mail,
  X,
  Briefcase,
  Layers,
  FileSpreadsheet,
} from 'lucide-react';
import { IgnouLogo, UniversityBuildingIcon } from '@/components/UniversityLogos';

export default function CmaCoursesPage() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [selectedCourseForModal, setSelectedCourseForModal] = useState<string>('CMA Foundation');

  // Hero Lead Form State
  const [heroForm, setHeroForm] = useState({
    name: '',
    email: '',
    phone: '',
    course_level: 'CMA Foundation',
  });
  const [heroSubmitting, setHeroSubmitting] = useState(false);
  const [heroSuccessMsg, setHeroSuccessMsg] = useState('');

  // Batch Filter State
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [selectedMode, setSelectedMode] = useState<string>('all');
  const [batches, setBatches] = useState<CaBatch[]>([]);
  const [loadingBatches, setLoadingBatches] = useState<boolean>(true);

  // Dynamic Course Levels from Server
  const [courseLevels, setCourseLevels] = useState<string[]>([
    'CMA Foundation',
    'CMA CAT',
    'CMA Intermediate',
    'CMA Final',
  ]);
  const [loadingLevels, setLoadingLevels] = useState<boolean>(true);

  // Overview Tab State
  const [activeOverviewTab, setActiveOverviewTab] = useState<'foundation' | 'cat' | 'intermediate' | 'final'>('foundation');
  const [overviewSubTab, setOverviewSubTab] = useState<'eligibility' | 'registration' | 'syllabus'>('eligibility');

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Video Overlay Modal
  const [showVideo, setShowVideo] = useState(false);
  const [youtubeId, setYoutubeId] = useState<string>('Tmwjrl3VHp4');

  // Active Sticky Sub-Nav Tab State
  const [activeNavTab, setActiveNavTab] = useState<string>('courseOverView');
  const [isSticky, setIsSticky] = useState(false);
  const navPlaceholderRef = useRef<HTMLDivElement>(null);
  const isScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleSticky = () => {
      if (!navPlaceholderRef.current) return;
      const rect = navPlaceholderRef.current.getBoundingClientRect();
      const threshold = window.innerWidth >= 640 ? 72 : 64;
      setIsSticky(rect.top <= threshold);
    };

    window.addEventListener('scroll', handleSticky, { passive: true });
    window.addEventListener('resize', handleSticky, { passive: true });
    handleSticky();
    return () => {
      window.removeEventListener('scroll', handleSticky);
      window.removeEventListener('resize', handleSticky);
    };
  }, []);

  // ICMAI Info Modal State
  const [showIcmaiModal, setShowIcmaiModal] = useState(false);

  // Smooth scroll helper with sticky header offset
  const scrollToId = (id: string) => {
    const navTabId = id === 'cma-courses-levels' ? 'courseOverView' : id;
    setActiveNavTab(navTabId);
    const el = document.getElementById(id);
    if (el) {
      isScrollingRef.current = true;
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);

      const headerOffset = window.innerWidth >= 640 ? 138 : 144;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: 'smooth',
      });

      scrollTimeoutRef.current = setTimeout(() => {
        isScrollingRef.current = false;
      }, 800);
    }
  };

  useEffect(() => {
    const sectionIds = ['courseOverView', 'Batch&Fee', 'Careers', 'WhyBiswas', 'AdmissionProcess', 'FAQ'];
    const handleScroll = () => {
      if (isScrollingRef.current) return;
      const headerOffset = window.innerWidth >= 640 ? 145 : 148;

      let currentSection = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= headerOffset + 60) {
            currentSection = id;
          }
        }
      }
      setActiveNavTab(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  // Fetch courses dynamically from Server (GET /api/courses)
  useEffect(() => {
    // Clear any stale legacy localStorage keys
    try {
      localStorage.removeItem('biswas_ca_youtube_id');
      localStorage.removeItem('biswas_cma_youtube_id');
    } catch {}

    Promise.all([fetchCourses(), fetchPublicSettings()])
      .then(([courses, settings]) => {
        const cmaCourse =
          courses?.find((c) => c.slug === 'cma-cost-management-accounting') ||
          courses?.find((c) => c.slug.includes('cma') && !c.slug.includes('cat'));

        const videoUrl = cmaCourse?.video_url || settings?.cma_youtube_url;
        if (videoUrl) {
          setYoutubeId(extractYoutubeId(videoUrl));
        }

        if (cmaCourse?.levels && cmaCourse.levels.length > 0) {
          const names = cmaCourse.levels.map((l) => l.name);
          setCourseLevels(names);
          setHeroForm((prev) => ({
            ...prev,
            course_level: names.includes(prev.course_level) ? prev.course_level : names[0],
          }));
        } else {
          // If levels relation is not found, extract from courses list
          const relevant = courses
            .filter((c) => c.title.toUpperCase().includes('CMA'))
            .map((c) => c.title);
          if (relevant.length > 0) {
            setCourseLevels(relevant);
          }
        }
      })
      .catch((err) => console.error('Failed to load courses from server:', err))
      .finally(() => setLoadingLevels(false));
  }, []);

  useEffect(() => {
    const params: { course_level?: string; mode?: string; course_type?: 'ca' | 'cma' } = {
      course_type: 'cma',
    };
    if (selectedLevel !== 'all') params.course_level = selectedLevel;
    if (selectedMode !== 'all') params.mode = selectedMode;

    fetchCaBatches(params)
      .then((data) => {
        const cmaOnly = (data || []).filter((b) => (b.course_level || '').toLowerCase().includes('cma'));
        setBatches(cmaOnly);
      })
      .catch((e) => console.error(e))
      .finally(() => setLoadingBatches(false));
  }, [selectedLevel, selectedMode]);

  const handleHeroSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setHeroSubmitting(true);
    setHeroSuccessMsg('');
    try {
      const res = await submitEnquiryApi({
        name: heroForm.name,
        email: heroForm.email,
        phone: heroForm.phone,
        course_interested: heroForm.course_level,
        message: 'Lead submitted via CMA Courses page hero form.',
      });
      if (res.success) {
        setHeroSuccessMsg(res.message || 'Thank you! We will call you shortly.');
        setHeroForm({ name: '', email: '', phone: '', course_level: courseLevels[0] || 'CMA Foundation' });
      }
    } catch (err) {
      console.error(err);
      setHeroSuccessMsg('Thank you! Your request has been recorded. We will contact you shortly.');
    } finally {
      setHeroSubmitting(false);
    }
  };

  const openRegisterModal = (courseName: string) => {
    setSelectedCourseForModal(courseName);
    setIsEnquiryOpen(true);
  };

  const faqs = [
    {
      q: 'What is Cost and Management Accountant (CMA) and who conducts it?',
      a: 'Cost and Management Accountant (CMA) is a globally recognized professional qualification in Cost Audit, Management Accounting, Financial Strategy, and Direct & Indirect Taxation conducted by The Institute of Cost Accountants of India (ICMAI).',
    },
    {
      q: 'What are the 3 stages of the CMA Course?',
      a: 'The CMA course is divided into three levels: Stage 1: CMA Foundation (or CAT after 10+2), Stage 2: CMA Intermediate (after Foundation or Direct Entry for Graduates/CA Inter/CS Exec), and Stage 3: CMA Final (after passing Intermediate and completing mandatory practical training).',
    },
    {
      q: 'What is the Direct Entry eligibility for CMA Intermediate?',
      a: 'Graduates in any discipline (except Fine Arts), or candidates who passed ICSI Executive / ICAI Intermediate exams are eligible for Direct Entry into CMA Intermediate without taking the CMA Foundation exam.',
    },
    {
      q: 'What training programs are required alongside the CMA Course?',
      a: 'The ICMAI course includes mandatory SAP Finance & Accounting Training, Microsoft Office Training, E-Filing & Statutory Compliance, Soft Skills Orientation, and 15 Months of mandatory Practical Training under a practicing CMA or corporate finance department.',
    },
    {
      q: 'What career and audit opportunities exist for CMAs in India?',
      a: 'CMAs are authorized by various Ministries of the Government of India for conducting Cost Audits, Internal Audits, Special Audits, Stock Audits, and issuing GST compliance returns. They hold key managerial roles like CFO, Finance Controller, Valuation Analyst, and Cost Consultant.',
    },
    {
      q: 'Does Biswas Institute offer both Offline (Face to Face) and Live Online CMA Classes?',
      a: 'Yes! Biswas Institute offers Face-to-Face classroom coaching, as well as Live Interactive Online Classes with comprehensive academic support.',
    },
  ];

  // Fallback CMA Batches data when API returns empty
  const fallbackCmaBatches = [
    {
      id: 101,
      course_level: 'cma-foundation',
      level_name: 'CMA Foundation',
      mode: 'Face-to-Face & Online',
      start_date: '15-Nov-2026',
      timing: '9:30 AM - 1:30 PM (Mon to Fri)',
      exam_target: 'June 2027 Exam',
      fee: '₹22,000',
    },
    {
      id: 102,
      course_level: 'cma-intermediate',
      level_name: 'CMA Intermediate (Group 1 & 2)',
      mode: 'Face-to-Face',
      start_date: '20-Nov-2026',
      timing: '8:30 AM - 2:00 PM (Mon to Sat)',
      exam_target: 'Dec 2027 Exam',
      fee: '₹42,000',
    },
    {
      id: 103,
      course_level: 'cma-final',
      level_name: 'CMA Final (Group 3 & 4)',
      mode: 'Live Online',
      start_date: '01-Dec-2026',
      timing: '6:30 PM - 9:00 PM (Evening Batch)',
      fee: '₹48,000',
    },
    {
      id: 104,
      course_level: 'cma-cat',
      level_name: 'CMA CAT (Certificate in Accounting Technicians)',
      mode: 'Face-to-Face & Online',
      start_date: '10-Nov-2026',
      timing: '10:00 AM - 1:00 PM (Regular)',
      exam_target: 'June 2027 Exam',
      fee: '₹18,000',
    },
  ];

  // Dynamic CMA Batches from API (fallback if none in DB)
  const dynamicCmaBatches = (batches || []).filter((b) => b.course_level?.toLowerCase().includes('cma'));
  const sourceCmaBatches = dynamicCmaBatches.length > 0
    ? dynamicCmaBatches.map((b) => {
        const levelFormatted = formatCourseLevelName(b.course_level);
        return {
          id: b.id,
          course_level: b.course_level,
          level_name: levelFormatted,
          mode: b.mode,
          start_date: formatBatchDate(b.start_date),
          timing: b.timing,
          exam_target: b.exam_attempt,
          fee: b.fee || '',
        };
      })
    : fallbackCmaBatches;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-[#0c3974] selection:text-white">
      {/* Navigation Bar */}
      <Navbar onOpenEnquiry={() => setIsEnquiryOpen(true)} />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-[#eaf3fd] via-[#f1f7fe] to-white text-slate-800 pt-8 pb-16 overflow-hidden border-b border-slate-200">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(29,78,216,0.08),transparent_50%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb Navigation */}
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-5">
            <Link href="/" className="hover:text-[#1d4ed8] transition-colors">Home</Link>
            <span>&gt;</span>
            <Link href="/cma-courses" className="hover:text-[#1d4ed8] transition-colors">Courses</Link>
            <span>&gt;</span>
            <span className="text-slate-800 font-bold">CMA Programmes</span>
          </div>

          {/* Separate Logo Card Box - Responsive for Mobile & Desktop */}
          <div className="bg-white/90 backdrop-blur-md rounded-2xl sm:rounded-3xl p-3 sm:p-5 px-3.5 sm:px-7 border border-blue-100/90 shadow-xs flex items-center gap-2.5 sm:gap-4 max-w-full sm:max-w-fit mb-3">
            <img
              src="/images/biswas_icon_only.png"
              alt="Biswas College of Commerce Emblem"
              className="w-10 h-10 sm:w-14 sm:h-14 object-contain shrink-0 drop-shadow-xs"
            />

            {/* Vertical Divider */}
            <div className="w-[1.5px] h-8 sm:h-12 bg-slate-200/90 shrink-0 mx-0.5 sm:mx-2" />

            <div className="flex flex-col justify-center min-w-0 flex-1">
              <h3 className="text-[11px] sm:text-lg md:text-xl font-black tracking-tight text-[#0c3974] uppercase font-sans leading-snug sm:leading-none whitespace-normal sm:whitespace-nowrap break-words">
                BISWAS COLLEGE OF COMMERCE
              </h3>
              <p className="text-[8.5px] sm:text-xs tracking-wider sm:tracking-widest text-slate-400 font-bold uppercase mt-0.5 sm:mt-1">
                CMA COACHING <span className="text-slate-300 font-normal">·</span> PROFESSIONAL EDUCATION
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

            {/* Left Hero Content */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-4">

              {/* Accreditation Badge */}
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-900 text-[11px] sm:text-xs font-black uppercase tracking-wider shadow-2xs">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" /> #1 CMA COACHING INSTITUTE
                </div>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[34px] xl:text-[42px] 2xl:text-5xl font-black leading-tight tracking-tight text-[#0c3974] pt-0.5 break-words">
                India&apos;s Best CMA Coaching Institute
              </h1>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Cost and Management Accountant (CMA) is a globally recognized professional qualification. We offer comprehensive, exam-focused guidance for CMA Foundation, CMA Intermediate, and CMA Final, with ICMAI ranker faculty, SAP/GST practical training, and 100% doubt-clearing sessions.
              </p>

              {/* Badges Bar */}
              <div className="grid grid-cols-2 gap-3 text-xs font-semibold text-slate-700 pt-1 max-w-lg">
                <div className="flex items-center gap-2 bg-white border border-blue-100 px-3.5 py-2.5 rounded-xl shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-[#1d4ed8] shrink-0" /> Experiential Learning
                </div>
                <div className="flex items-center gap-2 bg-white border border-blue-100 px-3.5 py-2.5 rounded-xl shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-[#1d4ed8] shrink-0" /> ICMAI Ranker Faculty
                </div>
                <div className="flex items-center gap-2 bg-white border border-blue-100 px-3.5 py-2.5 rounded-xl shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-[#1d4ed8] shrink-0" /> 95%+ Pass Percentage
                </div>
                <div className="flex items-center gap-2 bg-white border border-blue-100 px-3.5 py-2.5 rounded-xl shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-[#1d4ed8] shrink-0" /> Doubt-Clearing Sessions
                </div>
              </div>

              {/* Video Walkthrough Box */}
              <div className="relative rounded-2xl overflow-hidden border border-blue-100 bg-white shadow-xl group max-w-lg mt-4">
                <div className="relative aspect-video flex items-center justify-center bg-slate-900">
                  {youtubeId ? (
                    <img
                      src={`https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`}
                      alt="CMA Course Details Video"
                      className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-slate-900 flex items-center justify-center" />
                  )}
                  <button
                    onClick={() => setShowVideo(true)}
                    className="absolute z-10 w-14 h-14 rounded-full bg-[#0c3974] hover:bg-[#08264d] text-white flex items-center justify-center shadow-2xl transition-transform hover:scale-110"
                    title="Watch Course Video"
                  >
                    <Play className="w-6 h-6 fill-current ml-1" />
                  </button>
                  <div className="absolute bottom-3 left-4 right-4 bg-slate-900/90 backdrop-blur-md rounded-xl px-3 py-2 text-xs text-slate-200 flex items-center justify-between border border-white/10">
                    <span className="font-semibold text-white">Watch CMA Course Walkthrough & Facility Tour</span>
                    <span className="text-[10px] bg-[#0c3974] text-white font-black px-2 py-0.5 rounded-full">3 Mins</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Lead Capture Form */}
            <div className="lg:col-span-5 xl:col-span-4">
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-800 border border-slate-200 relative">

                <div className="absolute -top-3 right-6 bg-[#0c3974] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-md">
                  Instant Inquiry
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-black text-[#0c3974]">Get Class Details Now !</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Fill up this form to receive CMA batch schedules, fee breakdowns, and syllabus brochures instantly.
                  </p>
                </div>

                {heroSuccessMsg ? (
                  <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-semibold space-y-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-emerald-900">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" /> Submission Successful!
                    </div>
                    <p>{heroSuccessMsg}</p>
                    <button
                      onClick={() => setHeroSuccessMsg('')}
                      className="text-xs font-bold text-emerald-700 underline"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleHeroSubmit} className="space-y-4 text-xs">
                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={heroForm.name}
                        onChange={(e) => setHeroForm({ ...heroForm, name: e.target.value })}
                        placeholder="Enter your full name"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] focus:border-transparent bg-slate-50/50"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Course Level <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={heroForm.course_level}
                        onChange={(e) => setHeroForm({ ...heroForm, course_level: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] bg-slate-50/50 cursor-pointer"
                      >
                        {courseLevels.map((lvl) => (
                          <option key={lvl} value={lvl}>
                            {lvl}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={heroForm.email}
                        onChange={(e) => setHeroForm({ ...heroForm, email: e.target.value })}
                        placeholder="your.email@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] bg-slate-50/50"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Mobile Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        pattern="[0-9]{10}"
                        value={heroForm.phone}
                        onChange={(e) => setHeroForm({ ...heroForm, phone: e.target.value })}
                        placeholder="10-digit mobile number"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] bg-slate-50/50"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={heroSubmitting}
                      className="w-full mt-2 bg-[#0c3974] hover:bg-[#08264d] text-white font-extrabold text-sm py-3.5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {heroSubmitting ? 'Submitting...' : 'Submit & Get Details'} <Send className="w-4 h-4" />
                    </button>

                    <p className="text-[10px] text-center text-slate-400">
                      🔒 Your information is 100% confidential.
                    </p>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Sticky Section Navigation Anchors Bar */}
      <div ref={navPlaceholderRef} className="relative z-40 w-full h-[76px] sm:h-[54px]">
        <nav
          className={`${
            isSticky
              ? 'fixed top-16 sm:top-[72px] left-0 right-0 shadow-md'
              : 'relative shadow-xs'
          } z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 transition-[box-shadow] duration-200`}
        >
          <div className="max-w-7xl mx-auto px-2 sm:px-4 py-2 sm:py-2.5">
            <div className="grid grid-cols-3 gap-1 sm:flex sm:flex-row sm:items-center sm:justify-center sm:gap-0 sm:space-x-3 text-[10px] min-[360px]:text-[10.5px] min-[400px]:text-[11px] sm:text-xs font-bold">
              {[
                { id: 'courseOverView', label: 'Course Overview' },
                { id: 'Batch&Fee', label: 'Batch Timings' },
                { id: 'Careers', label: 'Career Scope' },
                { id: 'WhyBiswas', label: 'Why Biswas' },
                { id: 'AdmissionProcess', label: 'Admission Process' },
                { id: 'FAQ', label: 'FAQ' },
              ].map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => scrollToId(item.id)}
                  className={`w-full sm:w-auto text-center px-1.5 sm:px-4 py-1.5 sm:py-2 rounded-xl sm:rounded-full font-extrabold transition-all duration-200 cursor-pointer truncate ${
                    activeNavTab === item.id
                      ? 'bg-[#0c3974] text-white shadow-sm'
                      : 'text-slate-600 bg-slate-50/80 sm:bg-transparent hover:bg-blue-50 hover:text-[#0c3974]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </nav>
      </div>

      {/* Section 1: Course Overview (#courseOverView) */}
      <section id="courseOverView" className="scroll-mt-36 sm:scroll-mt-36 py-12 bg-[#f8fafc] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          {/* About the CMA Course */}
          <div className="bg-white sm:rounded-3xl p-6 sm:p-10 border border-blue-100 shadow-sm space-y-6 sm:space-y-8 flex flex-col items-center text-center">
            <div className="w-full max-w-3xl text-center space-y-3">
              <h2 className="text-3xl sm:text-4xl font-bold font-roboto text-[#0c3974]">About the CMA Course</h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Cost and Management Accountant (CMA) is a globally accepted and highly demanded professional qualification governed by The Institute of Cost Accountants of India (ICMAI). CMAs drive strategic cost control, statutory cost audits, tax management, and corporate financial planning.
              </p>
            </div>

            {/* 4 Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 w-full">
              <button
                type="button"
                onClick={() => {
                  setActiveOverviewTab('foundation');
                  setOverviewSubTab('eligibility');
                  scrollToId('cma-courses-levels');
                }}
                className="bg-[#f0f6ff] rounded-2xl p-5 border border-blue-100 shadow-xs sm:shadow-none hover:shadow-md hover:border-[#1d4ed8] hover:bg-blue-50/70 transition-all cursor-pointer flex flex-col items-center text-center justify-between space-y-3 group active:scale-[0.98]"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-blue-100 text-[#0c3974] group-hover:bg-[#0c3974] group-hover:text-white transition-colors flex items-center justify-center shadow-2xs shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="flex flex-col items-center text-center">
                  <h4 className="font-extrabold text-[#0c3974] text-base group-hover:text-[#1d4ed8] transition-colors">3 Stages</h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">Foundation, Intermediate & Final</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveOverviewTab('foundation');
                  setOverviewSubTab('syllabus');
                  scrollToId('cma-courses-levels');
                }}
                className="bg-[#f0f6ff] rounded-2xl p-5 border border-blue-100 shadow-xs sm:shadow-none hover:shadow-md hover:border-[#1d4ed8] hover:bg-blue-50/70 transition-all cursor-pointer flex flex-col items-center text-center justify-between space-y-3 group active:scale-[0.98]"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-blue-100 text-[#0c3974] group-hover:bg-[#0c3974] group-hover:text-white transition-colors flex items-center justify-center shadow-2xs shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="flex flex-col items-center text-center">
                  <h4 className="font-extrabold text-[#0c3974] text-base group-hover:text-[#1d4ed8] transition-colors">20 Papers</h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">Comprehensive curriculum (Syllabus)</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setShowIcmaiModal(true)}
                className="bg-[#f0f6ff] rounded-2xl p-5 border border-blue-100 shadow-xs sm:shadow-none hover:shadow-md hover:border-[#1d4ed8] hover:bg-blue-50/70 transition-all cursor-pointer flex flex-col items-center text-center justify-between space-y-3 group active:scale-[0.98]"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-blue-100 text-[#0c3974] group-hover:bg-[#0c3974] group-hover:text-white transition-colors flex items-center justify-center shadow-2xs shrink-0">
                  <Landmark className="w-5 h-5" />
                </div>
                <div className="flex flex-col items-center text-center">
                  <h4 className="font-extrabold text-[#0c3974] text-base group-hover:text-[#1d4ed8] transition-colors">ICMAI</h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">Regulated by premier statutory body</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => scrollToId('Careers')}
                className="bg-[#f0f6ff] rounded-2xl p-5 border border-blue-100 shadow-xs sm:shadow-none hover:shadow-md hover:border-[#1d4ed8] hover:bg-blue-50/70 transition-all cursor-pointer flex flex-col items-center text-center justify-between space-y-3 group active:scale-[0.98]"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-blue-100 text-[#0c3974] group-hover:bg-[#0c3974] group-hover:text-white transition-colors flex items-center justify-center shadow-2xs shrink-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div className="flex flex-col items-center text-center">
                  <h4 className="font-extrabold text-[#0c3974] text-base group-hover:text-[#1d4ed8] transition-colors">Bright Career Opportunities</h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">In cost audit, finance & PSUs</p>
                </div>
              </button>
            </div>
          </div>

          {/* FULL WIDTH: CMA + B.Com Section */}
          <div className="bg-transparent p-0 border-0 shadow-none sm:bg-white sm:rounded-3xl sm:p-10 sm:border sm:border-blue-100 sm:shadow-sm space-y-6 sm:space-y-8">
            <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold font-roboto text-[#0c3974]">CMA + B.Com</h2>
                <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                  Pursue your CMA studies while completing your B.Com degree through distance learning.
                </p>
              </div>
              <Link
                href="/cma-bcom"
                className="inline-flex items-center gap-2 bg-[#1d4ed8] hover:bg-[#0c3974] text-white text-xs sm:text-sm font-extrabold px-5 py-3 rounded-xl shadow-xs transition-all shrink-0 self-start sm:self-auto cursor-pointer active:scale-95 group"
              >
                <span>Know More</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Individual Standalone Feature Boxes */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              <div className="flex items-start gap-4 bg-white sm:bg-[#f0f6ff] rounded-2xl p-5 border border-blue-100 shadow-xs sm:shadow-none">
                <div className="w-10 h-10 rounded-xl bg-blue-50 sm:bg-white border border-blue-100 text-[#1d4ed8] flex items-center justify-center shrink-0 mt-0.5">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-[#0c3974] text-sm sm:text-base">CMA Coaching</h4>
                  <p className="text-xs text-slate-500 mt-1">Structured coaching for your CMA journey.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white sm:bg-[#f0f6ff] rounded-2xl p-5 border border-blue-100 shadow-xs sm:shadow-none">
                <div className="w-10 h-10 rounded-xl bg-blue-50 sm:bg-white border border-blue-100 text-[#1d4ed8] flex items-center justify-center shrink-0 mt-0.5">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-[#0c3974] text-sm sm:text-base">B.Com Degree</h4>
                  <p className="text-xs text-slate-500 mt-1">Pursue alongside your CMA studies through distance learning.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white sm:bg-[#f0f6ff] rounded-2xl p-5 border border-blue-100 shadow-xs sm:shadow-none">
                <div className="w-10 h-10 rounded-xl bg-blue-50 sm:bg-white border border-blue-100 text-[#1d4ed8] flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-[#0c3974] text-sm sm:text-base">Distance Mode</h4>
                  <p className="text-xs text-slate-500 mt-1">Through IGNOU and other open universities.</p>
                </div>
              </div>
            </div>

            {/* Info Disclaimer Alert */}
            <div className="flex items-center gap-3 bg-white sm:bg-blue-50/80 rounded-2xl p-4 border border-blue-100 shadow-xs sm:shadow-none text-xs sm:text-sm text-slate-600">
              <HelpCircle className="w-5 h-5 text-[#1d4ed8] shrink-0" />
              <span>We provide coaching and academic support. The B.Com degree is awarded by the respective university.</span>
            </div>

            {/* IGNOU & Open University Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
              <div
                className="flex items-center justify-between bg-white rounded-2xl px-5 py-4 border border-slate-200 shadow-2xs hover:border-[#1d4ed8] transition-colors cursor-pointer"
                onClick={() => {
                  setSelectedCourseForModal('IGNOU B.Com Support');
                  setIsEnquiryOpen(true);
                }}
              >
                <div className="flex items-center gap-4 sm:gap-6">
                  <IgnouLogo />
                  <span className="font-extrabold text-sm text-slate-800">IGNOU</span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </div>

              <div
                className="flex items-center justify-between bg-white rounded-2xl px-5 py-4 border border-slate-200 shadow-2xs hover:border-[#1d4ed8] transition-colors cursor-pointer"
                onClick={() => {
                  setSelectedCourseForModal('Open University B.Com Support');
                  setIsEnquiryOpen(true);
                }}
              >
                <div className="flex items-center gap-3">
                  <UniversityBuildingIcon className="w-9 h-9 shrink-0" />
                  <span className="font-extrabold text-sm text-slate-800">Other Open Universities</span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </div>
            </div>
          </div>

          {/* Level Tabs (Foundation, Intermediate, Final) */}
          <div id="cma-courses-levels" className="scroll-mt-36 sm:scroll-mt-36 bg-transparent p-0 border-0 shadow-none sm:bg-white sm:rounded-3xl sm:p-10 sm:border sm:border-blue-100 sm:shadow-sm space-y-6 sm:space-y-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold font-roboto text-[#0c3974]">CMA Program Architecture</h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2">
                Explore our structured programmes for CMA Foundation, CMA CAT, Intermediate and Final.
              </p>

              {/* Level Tabs Switcher - Single Row on Mobile */}
              <div className="flex flex-row items-center gap-1.5 sm:gap-3 mt-4 sm:mt-6 overflow-x-auto scrollbar-none pb-1 flex-nowrap">
                <button
                  type="button"
                  onClick={() => {
                    setActiveOverviewTab('foundation');
                    setOverviewSubTab('eligibility');
                  }}
                  className={`px-3.5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0 transition-all cursor-pointer ${activeOverviewTab === 'foundation'
                    ? 'bg-[#0c3974] text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                >
                  CMA Foundation
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveOverviewTab('cat');
                    setOverviewSubTab('eligibility');
                  }}
                  className={`px-3.5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0 transition-all cursor-pointer ${activeOverviewTab === 'cat'
                    ? 'bg-[#0c3974] text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                >
                  CMA CAT
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveOverviewTab('intermediate');
                    setOverviewSubTab('eligibility');
                  }}
                  className={`px-3.5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0 transition-all cursor-pointer ${activeOverviewTab === 'intermediate'
                    ? 'bg-[#0c3974] text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                >
                  CMA Intermediate
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveOverviewTab('final');
                    setOverviewSubTab('eligibility');
                  }}
                  className={`px-3.5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0 transition-all cursor-pointer ${activeOverviewTab === 'final'
                    ? 'bg-[#0c3974] text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                >
                  CMA Final
                </button>
              </div>
            </div>

            {/* Active Level Detail Display */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

              {/* Main Table for Selected Level */}
              <div className="lg:col-span-8">
                {activeOverviewTab === 'foundation' && (
                  <div className="bg-white rounded-3xl p-6 sm:p-8 border border-blue-200 shadow-sm space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold font-roboto text-[#0c3974]">CMA Foundation</h3>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1">
                        The first step towards a rewarding career in Cost and Management Accounting.
                      </p>
                    </div>

                    <div className="flex gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={() => setOverviewSubTab('eligibility')}
                        className={`px-4 py-2 rounded-full font-bold text-xs transition-all cursor-pointer ${overviewSubTab === 'eligibility'
                            ? 'bg-[#0c3974] text-white shadow-xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                      >
                        Eligibility Criteria
                      </button>
                      <button
                        type="button"
                        onClick={() => setOverviewSubTab('registration')}
                        className={`px-4 py-2 rounded-full font-bold text-xs transition-all cursor-pointer ${overviewSubTab === 'registration'
                            ? 'bg-[#0c3974] text-white shadow-xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                      >
                        Registration Details
                      </button>
                      <button
                        type="button"
                        onClick={() => setOverviewSubTab('syllabus')}
                        className={`px-4 py-2 rounded-full font-bold text-xs transition-all cursor-pointer ${overviewSubTab === 'syllabus'
                            ? 'bg-[#0c3974] text-white shadow-xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                      >
                        Syllabus
                      </button>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-blue-200 shadow-2xs">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-[#0c3974] text-white font-extrabold">
                          <tr>
                            <th className="px-6 py-4 w-2/5">
                              {overviewSubTab === 'eligibility' ? 'Criteria' : overviewSubTab === 'registration' ? 'Detail' : 'Paper / Subject'}
                            </th>
                            <th className="px-6 py-4 w-3/5">
                              {overviewSubTab === 'eligibility' ? 'Features' : overviewSubTab === 'registration' ? 'Information' : 'Subject Details'}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-blue-100 bg-white text-slate-700">
                          {overviewSubTab === 'eligibility' ? (
                            <>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Educational qualification</td>
                                <td className="px-6 py-4">Class 12th or equivalent from any recognized Central/State Board</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Marks required</td>
                                <td className="px-6 py-4">No minimum mark requirement</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Registration deadline</td>
                                <td className="px-6 py-4">Register in ICMAI at least 4 months before the exam.</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Exam Pattern</td>
                                <td className="px-6 py-4">Multiple Choice Questions (MCQ format - 100 marks per paper)</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Passing Criteria</td>
                                <td className="px-6 py-4">Minimum 40% in each subject & 50% aggregate across all 4 papers</td>
                              </tr>
                            </>
                          ) : overviewSubTab === 'registration' ? (
                            <>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">ICMAI Registration Portal</td>
                                <td className="px-6 py-4">Online via ICMAI Official Portal (eicmai.in)</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">ICMAI Registration Fee</td>
                                <td className="px-6 py-4">₹6,000 (excluding exam fee)</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Validity of Registration</td>
                                <td className="px-6 py-4">3 Years (Re-validation option available)</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Exam Frequency</td>
                                <td className="px-6 py-4">Twice a year (June & December terms)</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Study Support</td>
                                <td className="px-6 py-4">Biswas Institute provides comprehensive ICMAI coaching & study materials</td>
                              </tr>
                            </>
                          ) : (
                            <>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Paper 1</td>
                                <td className="px-6 py-4 font-semibold text-[#0c3974]">Fundamentals of Economics & Management</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Paper 2</td>
                                <td className="px-6 py-4 font-semibold text-[#0c3974]">Fundamentals of Accounting</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Paper 3</td>
                                <td className="px-6 py-4 font-semibold text-[#0c3974]">Fundamentals of Laws and Ethics</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Paper 4</td>
                                <td className="px-6 py-4 font-semibold text-[#0c3974]">Fundamentals of Business Mathematics & Statistics</td>
                              </tr>
                            </>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeOverviewTab === 'cat' && (
                  <div className="bg-white rounded-3xl p-6 sm:p-8 border border-blue-200 shadow-sm space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold font-roboto text-[#0c3974]">CMA CAT</h3>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1">
                        An alternative pathway to CMA Intermediate through the Certificate in Accounting Technicians (CAT) programme.
                      </p>
                    </div>

                    <div className="flex gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={() => setOverviewSubTab('eligibility')}
                        className={`px-4 py-2 rounded-full font-bold text-xs transition-all cursor-pointer ${overviewSubTab === 'eligibility'
                            ? 'bg-[#0c3974] text-white shadow-xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                      >
                        Eligibility Criteria
                      </button>
                      <button
                        type="button"
                        onClick={() => setOverviewSubTab('registration')}
                        className={`px-4 py-2 rounded-full font-bold text-xs transition-all cursor-pointer ${overviewSubTab === 'registration'
                            ? 'bg-[#0c3974] text-white shadow-xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                      >
                        Registration Details
                      </button>
                      <button
                        type="button"
                        onClick={() => setOverviewSubTab('syllabus')}
                        className={`px-4 py-2 rounded-full font-bold text-xs transition-all cursor-pointer ${overviewSubTab === 'syllabus'
                            ? 'bg-[#0c3974] text-white shadow-xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                      >
                        Syllabus
                      </button>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-blue-200 shadow-2xs">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-[#0c3974] text-white font-extrabold">
                          <tr>
                            <th className="px-6 py-4 w-2/5">
                              {overviewSubTab === 'eligibility' ? 'Criteria' : overviewSubTab === 'registration' ? 'Detail' : 'Paper / Component'}
                            </th>
                            <th className="px-6 py-4 w-3/5">
                              {overviewSubTab === 'eligibility' ? 'Features' : overviewSubTab === 'registration' ? 'Information' : 'Details'}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-blue-100 bg-white text-slate-700">
                          {overviewSubTab === 'eligibility' ? (
                            <>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Educational qualification</td>
                                <td className="px-6 py-4">Students who have passed or are appearing for Class 12 (10+2) are eligible for admission.</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Marks required</td>
                                <td className="px-6 py-4">No specific minimum Class 12 marks requirement is listed on the official CAT admission page.</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Registration deadline</td>
                                <td className="px-6 py-4">For the June term: 28 February. For the December term: 31 August. Confirm the applicable term&apos;s deadline with ICMAI.</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Exam Pattern</td>
                                <td className="px-6 py-4">Multiple Choice Questions (MCQ) format. Each paper carries 100 marks.</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Passing Criteria</td>
                                <td className="px-6 py-4">Minimum 40% in each paper and 50% aggregate across both papers of CAT Part I.</td>
                              </tr>
                            </>
                          ) : overviewSubTab === 'registration' ? (
                            <>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">ICMAI Registration Portal</td>
                                <td className="px-6 py-4">Online through the official ICMAI CAT portal or via an authorised Regional Council, Chapter or ROCC.</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">ICMAI Registration Fee</td>
                                <td className="px-6 py-4">₹12,660 for the CAT course; examination and assessment fees are charged separately.</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Validity of Registration</td>
                                <td className="px-6 py-4">If the student does not appear for an examination within 3 years, registration is cancelled. If the student appears within 3 years, registration remains valid for 7 years.</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Exam Frequency</td>
                                <td className="px-6 py-4">Twice a year, in the June and December terms.</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Study Support</td>
                                <td className="px-6 py-4">ICMAI study materials, coaching options, computerised accounting training, e-filing, orientation and internship.</td>
                              </tr>
                            </>
                          ) : (
                            <>
                              <tr className="bg-blue-50/80 font-bold text-[#0c3974]">
                                <td colSpan={2} className="px-6 py-2.5 uppercase tracking-wider text-xs">CAT Course Part I — Four examination papers</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 1</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Fundamentals of Financial Accounting</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 2</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Applied Business and Industrial Laws</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 3</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Financial Accounting – 2</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 4</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Statutory Compliance</td>
                              </tr>
                              <tr className="bg-blue-50/80 font-bold text-[#0c3974]">
                                <td colSpan={2} className="px-6 py-2.5 uppercase tracking-wider text-xs">CAT Course Part II — Practical and skill-based components</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Component 1</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Computer Fundamentals and Computerised Accounting (Tally)</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Component 2</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Employability Skills</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Component 3</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">E-filing</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Component 4</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Introduction to Costing Principles and Preparation of Cost Statements</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Component 5</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Orientation programme and internship</td>
                              </tr>
                            </>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeOverviewTab === 'intermediate' && (
                  <div className="bg-white rounded-3xl p-6 sm:p-8 border border-blue-200 shadow-sm space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold font-roboto text-[#0c3974]">CMA Intermediate</h3>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1">
                        Develop advanced expertise across financial management, taxation, and costing.
                      </p>
                    </div>

                    <div className="flex gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={() => setOverviewSubTab('eligibility')}
                        className={`px-4 py-2 rounded-full font-bold text-xs transition-all cursor-pointer ${overviewSubTab === 'eligibility'
                            ? 'bg-[#0c3974] text-white shadow-xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                      >
                        Eligibility Criteria
                      </button>
                      <button
                        type="button"
                        onClick={() => setOverviewSubTab('registration')}
                        className={`px-4 py-2 rounded-full font-bold text-xs transition-all cursor-pointer ${overviewSubTab === 'registration'
                            ? 'bg-[#0c3974] text-white shadow-xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                      >
                        Registration Details
                      </button>
                      <button
                        type="button"
                        onClick={() => setOverviewSubTab('syllabus')}
                        className={`px-4 py-2 rounded-full font-bold text-xs transition-all cursor-pointer ${overviewSubTab === 'syllabus'
                            ? 'bg-[#0c3974] text-white shadow-xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                      >
                        Syllabus
                      </button>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-blue-200 shadow-2xs">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-[#0c3974] text-white font-extrabold">
                          <tr>
                            <th className="px-6 py-4 w-2/5">
                              {overviewSubTab === 'eligibility' ? 'Criteria' : overviewSubTab === 'registration' ? 'Detail' : 'Group & Paper'}
                            </th>
                            <th className="px-6 py-4 w-3/5">
                              {overviewSubTab === 'eligibility' ? 'Features' : overviewSubTab === 'registration' ? 'Information' : 'Subject Name'}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-blue-100 bg-white text-slate-700">
                          {overviewSubTab === 'eligibility' ? (
                            <>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Educational qualification</td>
                                <td className="px-6 py-4">Pass CMA Foundation OR Direct Entry Route</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Direct Entry Eligibility</td>
                                <td className="px-6 py-4">Graduates in any stream (except Fine Arts) or Qualified CA Inter / CS Executive</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Marks required</td>
                                <td className="px-6 py-4">Pass marks in graduation / qualifying exams</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Study Period</td>
                                <td className="px-6 py-4">8 months mandatory study period before examination</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Passing Criteria</td>
                                <td className="px-6 py-4">Minimum 40% in each paper and 50% aggregate per group</td>
                              </tr>
                            </>
                          ) : overviewSubTab === 'registration' ? (
                            <>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Direct Entry Route</td>
                                <td className="px-6 py-4">Available for Graduates, Post Graduates, and CA/CS inter passed candidates</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">ICMAI Registration Fee</td>
                                <td className="px-6 py-4">₹23,100 (Both Groups) / ₹12,000 (Single Group)</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Validity of Registration</td>
                                <td className="px-6 py-4">7 Years (Re-validation option available)</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Mandatory Skills Training</td>
                                <td className="px-6 py-4">100 Hours SAP, MS Office, E-Filing & Soft Skills Training before exams</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Exam Frequency</td>
                                <td className="px-6 py-4">Twice a year (June & December terms)</td>
                              </tr>
                            </>
                          ) : (
                            <>
                              <tr className="bg-blue-50/80 font-bold text-[#0c3974]">
                                <td colSpan={2} className="px-6 py-2.5 uppercase tracking-wider text-xs">Group - I Subjects</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 5</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Financial Accounting</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 6</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Industrial Laws & Applied Ethics</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 7</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Direct Taxation & Statutory Compliance</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 8</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Cost Accounting</td>
                              </tr>
                              <tr className="bg-blue-50/80 font-bold text-[#0c3974]">
                                <td colSpan={2} className="px-6 py-2.5 uppercase tracking-wider text-xs">Group - II Subjects</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 9</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Operations Management & Strategic Management</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 10</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Corporate Accounting & Auditing</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 11</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Financial Management & Business Data Analytics</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 12</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Management Accounting</td>
                              </tr>
                            </>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeOverviewTab === 'final' && (
                  <div className="bg-white rounded-3xl p-6 sm:p-8 border border-blue-200 shadow-sm space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold font-roboto text-[#0c3974]">CMA Final</h3>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1">
                        The final milestone towards becoming an authorized Cost and Management Accountant.
                      </p>
                    </div>

                    <div className="flex gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={() => setOverviewSubTab('eligibility')}
                        className={`px-4 py-2 rounded-full font-bold text-xs transition-all cursor-pointer ${overviewSubTab === 'eligibility'
                            ? 'bg-[#0c3974] text-white shadow-xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                      >
                        Eligibility Criteria
                      </button>
                      <button
                        type="button"
                        onClick={() => setOverviewSubTab('registration')}
                        className={`px-4 py-2 rounded-full font-bold text-xs transition-all cursor-pointer ${overviewSubTab === 'registration'
                            ? 'bg-[#0c3974] text-white shadow-xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                      >
                        Registration Details
                      </button>
                      <button
                        type="button"
                        onClick={() => setOverviewSubTab('syllabus')}
                        className={`px-4 py-2 rounded-full font-bold text-xs transition-all cursor-pointer ${overviewSubTab === 'syllabus'
                            ? 'bg-[#0c3974] text-white shadow-xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                      >
                        Syllabus
                      </button>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-blue-200 shadow-2xs">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-[#0c3974] text-white font-extrabold">
                          <tr>
                            <th className="px-6 py-4 w-2/5">
                              {overviewSubTab === 'eligibility' ? 'Criteria' : overviewSubTab === 'registration' ? 'Detail' : 'Group & Paper'}
                            </th>
                            <th className="px-6 py-4 w-3/5">
                              {overviewSubTab === 'eligibility' ? 'Features' : overviewSubTab === 'registration' ? 'Information' : 'Subject Name'}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-blue-100 bg-white text-slate-700">
                          {overviewSubTab === 'eligibility' ? (
                            <>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Educational qualification</td>
                                <td className="px-6 py-4">Pass both Group I & Group II of CMA Intermediate</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Practical Training</td>
                                <td className="px-6 py-4">15 Months mandatory practical training under practicing CMA or industry</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Marks required</td>
                                <td className="px-6 py-4">No minimum mark requirement</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Passing Criteria</td>
                                <td className="px-6 py-4">Minimum 40% in each paper and 50% aggregate per group</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Professional Recognition</td>
                                <td className="px-6 py-4">Qualifies for Associate Membership (ACMA) with ICMAI</td>
                              </tr>
                            </>
                          ) : overviewSubTab === 'registration' ? (
                            <>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Eligibility Requirements</td>
                                <td className="px-6 py-4">Pass both groups of CMA Intermediate & valid ICMAI registration</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">ICMAI Registration Fee</td>
                                <td className="px-6 py-4">₹25,000 (Both Groups) / ₹15,000 (Single Group)</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Validity of Registration</td>
                                <td className="px-6 py-4">7 Years</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Training Requirements</td>
                                <td className="px-6 py-4">Industry Oriented Training Programme (IOTP) & 15 Months Practical Training</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Exam Frequency</td>
                                <td className="px-6 py-4">Twice a year (June & December terms)</td>
                              </tr>
                            </>
                          ) : (
                            <>
                              <tr className="bg-blue-50/80 font-bold text-[#0c3974]">
                                <td colSpan={2} className="px-6 py-2.5 uppercase tracking-wider text-xs">Group - III Subjects</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 13</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Corporate Laws & Compliance</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 14</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Strategic Financial Management (SFM)</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 15</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Direct Tax Laws & International Taxation</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 16</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Strategic Cost Management (SCM)</td>
                              </tr>
                              <tr className="bg-blue-50/80 font-bold text-[#0c3974]">
                                <td colSpan={2} className="px-6 py-2.5 uppercase tracking-wider text-xs">Group - IV Subjects</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 17</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Cost & Management Audit</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 18</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Corporate Financial Reporting (CFR)</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 19</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Indirect Tax Laws & Practice</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 20</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Strategic Performance Management & Business Valuation</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Practical Training</td>
                                <td className="px-6 py-3.5 font-medium text-slate-700">Includes 15 months of mandatory practical training / articleship under a practicing CMA firm or corporate unit.</td>
                              </tr>
                            </>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar: Have Questions & Contact Banner */}
              <div className="lg:col-span-4 space-y-6">

                {/* Have Questions? Card */}
                <div className="bg-[#eef5fc] rounded-3xl p-6 border border-blue-200 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-xl font-bold font-roboto text-[#0c3974]">Have Questions?</h3>
                    <p className="text-xs text-slate-600 mt-1">Our team is here to help you.</p>
                  </div>
                  <a
                    href="https://wa.me/919447125370"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#0c3974] hover:bg-[#07244a] text-white font-extrabold text-xs py-3.5 px-6 rounded-full shadow-md transition-all cursor-pointer"
                  >
                    Talk to Us <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Section 2: Batch & Fee Schedule (#Batch&Fee) */}
      <section id="Batch&Fee" className="scroll-mt-36 sm:scroll-mt-36 py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          <div className="flex flex-col items-center text-center space-y-3">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#1d4ed8] text-xs font-bold uppercase tracking-wider">
                Upcoming Schedules
              </span>
            </div>
            <div className="inline-flex flex-col items-start text-left max-w-full">
              <h2 className="text-3xl sm:text-4xl font-bold font-roboto text-[#0c3974]" style={{ textAlign: 'left' }}>
                CMA Batch Timings & Schedules
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm mt-1.5 text-left" style={{ textAlign: 'left' }}>
                Choose your preferred course level and class mode below to view upcoming schedules.
              </p>
            </div>
          </div>

          {/* Filters Bar */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <span>Filter Batches:</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-3 py-2 bg-white border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] cursor-pointer"
              >
                <option value="all">All Stages</option>
                {courseLevels.map((lvl) => {
                  const slug = lvl.toLowerCase().replace(/\s+/g, '-');
                  return (
                    <option key={slug} value={slug}>
                      {lvl}
                    </option>
                  );
                })}
              </select>

              <select
                value={selectedMode}
                onChange={(e) => setSelectedMode(e.target.value)}
                className="px-3 py-2 bg-white border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]"
              >
                <option value="all">All Modes</option>
                <option value="face-to-face">Face-to-Face</option>
                <option value="live-online">Live Online</option>
              </select>
            </div>
          </div>

          {/* Batches Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sourceCmaBatches
              .filter((b) => {
                if (selectedLevel !== 'all' && b.course_level !== selectedLevel) return false;
                if (selectedMode === 'face-to-face' && !b.mode.toLowerCase().includes('face')) return false;
                if (selectedMode === 'live-online' && !b.mode.toLowerCase().includes('online')) return false;
                return true;
              })
              .map((batch) => (
              <div
                key={batch.id}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-6 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-amber-100 text-amber-900 rounded-full">
                      {batch.level_name}
                    </span>
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg">
                      Admissions Open
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-extrabold text-[#0c3974]">{formatCourseLevelName(batch.level_name)}</h3>
                  </div>

                  <div className="space-y-2.5 text-xs text-slate-600 pt-2 border-t border-slate-100">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-slate-500">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" /> Start Date:
                      </span>
                      <strong className="text-slate-800">{formatBatchDate(batch.start_date)}</strong>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-slate-500">
                        <Clock className="w-3.5 h-3.5 text-slate-400" /> Timing:
                      </span>
                      <span className="font-semibold text-slate-800 text-[11px]">{batch.timing}</span>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="flex items-center gap-1.5 text-slate-500">
                        <Layers className="w-3.5 h-3.5 text-slate-400" /> Mode:
                      </span>
                      <span className="font-semibold text-slate-800">
                        {batch.mode?.replace(/\s*\+\s*App Backup/gi, '').replace(/App Backup/gi, '').trim()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <button
                    onClick={() => openRegisterModal(formatCourseLevelName(batch.level_name))}
                    className="w-full bg-[#1d4ed8] hover:bg-blue-800 text-white text-xs font-extrabold px-5 py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    Enroll Now <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Section 3: Career Scope & Opportunities (#Careers) */}
      <section id="Careers" className="scroll-mt-36 sm:scroll-mt-36 py-16 bg-[#f8fafc] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              Career Outlook
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-roboto text-[#0c3974]">Career Opportunities & Govt Recognition for CMAs</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Cost Accountants play a pivotal role in private corporations, public sector undertakings (PSUs), government ministries, and independent audit practice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#1d4ed8] flex items-center justify-center font-bold">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#0c3974]">Corporate & PSU Leadership</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Work as Chief Financial Officer (CFO), Financial Controller, Head of Internal Audit, Cost Manager, and Valuation Analyst in top Indian & multinational companies.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
                <FileSpreadsheet className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#0c3974]">Independent Practice & Statutory Audits</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Set up an independent CMA practice authorized to conduct statutory Cost Audits under the Companies Act, Special Stock Audits, and GST Compliance Audits.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                <Landmark className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#0c3974]">Government & Academic Roles</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Authorized by various Ministries of the Government of India for certifying official returns, tax filings, and serving as faculty in premier universities.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Section 4: Why Biswas Institute (#WhyBiswas) */}
      <section id="WhyBiswas" className="scroll-mt-36 sm:scroll-mt-36 py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f59e0b] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0e2a47]">Why Choose Biswas for CMA Coaching?</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              With 19+ years of educational excellence, Biswas Institute combines academic rigor with practical corporate training to produce All India Rankers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'ICMAI Ranker Faculty',
                desc: 'Learn directly from practicing Cost Accountants, All-India rank holders, and seasoned industry consultants.',
                icon: Users,
                color: 'bg-amber-500/10 text-amber-600',
                border: 'hover:border-amber-400',
              },
              {
                title: 'Integrated SAP & GST Training',
                desc: 'Hands-on practical modules covering SAP Finance, Advanced Excel, and e-filing statutory returns.',
                icon: ClipboardCheck,
                color: 'bg-blue-500/10 text-blue-600',
                border: 'hover:border-blue-400',
              },
              {
                title: '95%+ Pass Percentage',
                desc: 'Consistently higher pass percentages than national averages driven by systematic revision schedules.',
                icon: TrendingUp,
                color: 'bg-purple-500/10 text-purple-600',
                border: 'hover:border-purple-400',
              },
              {
                title: 'Chapter-wise Mock Test Series',
                desc: 'Regular evaluation tests patterned on exact ICMAI marking schemes with personal feedback.',
                icon: FileText,
                color: 'bg-emerald-500/10 text-emerald-600',
                border: 'hover:border-emerald-400',
              },
              {
                title: '100% Doubt-Clearing Sessions',
                desc: 'Dedicated daily 1-on-1 doubt solving desks for Foundation, Intermediate, and Final students.',
                icon: HelpCircle,
                color: 'bg-rose-500/10 text-rose-600',
                border: 'hover:border-rose-400',
              },
            ].map((feature, idx) => (
              <div key={idx} className={`p-6 rounded-3xl bg-slate-50 border border-slate-200 ${feature.border} transition-all space-y-3`}>
                <div className={`w-10 h-10 rounded-xl ${feature.color} flex items-center justify-center font-bold`}>
                  <feature.icon className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-base text-[#0e2a47]">{feature.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Section 5: Admission Process (#AdmissionProcess) */}
      <section id="AdmissionProcess" className="scroll-mt-36 sm:scroll-mt-36 py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f59e0b] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              Simple Step-by-Step
            </span>
            <h2 className="text-3xl font-extrabold text-[#0e2a47]">
              Admission & Enrollment Process
            </h2>
            <p className="text-sm text-slate-600">
              Getting started with your CMA journey at Biswas Institute is seamless and straightforward.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3 relative">
              <span className="w-8 h-8 rounded-full bg-[#0c3974] text-white font-black flex items-center justify-center text-xs shadow-xs">
                1
              </span>
              <h3 className="text-base font-extrabold text-[#0e2a47]">Enquiry & Counselling</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Fill out the online form or call us to speak with an expert academic counselor.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3 relative">
              <span className="w-8 h-8 rounded-full bg-[#0c3974] text-white font-black flex items-center justify-center text-xs shadow-xs">
                2
              </span>
              <h3 className="text-base font-extrabold text-[#0e2a47]">Select Level & Mode</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Choose your course level (Foundation, Inter, Final) and preferred mode (Face-to-Face or Online).
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3 relative">
              <span className="w-8 h-8 rounded-full bg-[#0c3974] text-white font-black flex items-center justify-center text-xs shadow-xs">
                3
              </span>
              <h3 className="text-base font-extrabold text-[#0e2a47]">Registration & Payment</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Complete registration online or at our center with flexible installment payment options.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3 relative">
              <span className="w-8 h-8 rounded-full bg-[#0c3974] text-white font-black flex items-center justify-center text-xs shadow-xs">
                4
              </span>
              <h3 className="text-base font-extrabold text-[#0e2a47]">Start Learning</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Receive physical books, app login credentials, and attend orientation with faculty.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: FAQ Section (#FAQ) */}
      <section id="FAQ" className="scroll-mt-36 sm:scroll-mt-36 py-16 bg-[#f8fafc] border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold font-roboto text-[#0c3974]">Frequently Asked Questions</h2>
            <p className="text-xs sm:text-sm text-slate-500">Everything you need to know about the CMA course and admission process.</p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs transition-all"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between font-bold text-sm text-[#0c3974] gap-4 cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-5 h-5 text-[#1d4ed8] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Modal Overlay */}
      {showVideo && (
        <div className="fixed inset-0 z-[100] bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-black rounded-3xl overflow-hidden shadow-2xl">
            <button
              onClick={() => setShowVideo(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="aspect-video">
              <iframe
                src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`}
                title="CMA Course Details"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      {/* ICMAI Information Modal */}
      {showIcmaiModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setShowIcmaiModal(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-[#0c3974] flex items-center justify-center shrink-0">
                <Landmark className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1d4ed8]">Apex Statutory Body</span>
                <h3 className="text-xl sm:text-2xl font-bold font-roboto text-[#0c3974]">About ICMAI</h3>
              </div>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <p>
                The <strong>Institute of Cost Accountants of India (ICMAI)</strong>, previously known as ICWAI, was established on May 28, 1959 under the Cost and Works Accountants Act, 1959, enacted by the Parliament of India.
              </p>
              <p>
                Functioning under the administrative control of the Ministry of Corporate Affairs, Government of India, ICMAI is the only recognized statutory professional organization in India exclusively dedicated to the education and regulation of Cost and Management Accountancy.
              </p>
              <div className="bg-blue-50/70 border border-blue-100 rounded-xl p-3.5 space-y-1.5 text-xs text-slate-700">
                <div className="font-extrabold text-[#0c3974]">Key Roles & Responsibilities:</div>
                <ul className="list-disc list-inside space-y-1 text-slate-600">
                  <li>Formulating and issuing Cost Accounting Standards (CAS) for industries and corporations.</li>
                  <li>Sole statutory authority empowered under the Companies Act to conduct Cost Audits.</li>
                  <li>Administering CMA Foundation, Intermediate, and Final exams and awarding professional qualifications.</li>
                  <li>Promoting cost leadership, financial planning, and operational efficiency across PSUs and private enterprises.</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-end">
              <button
                type="button"
                onClick={() => setShowIcmaiModal(false)}
                className="px-5 py-2.5 rounded-xl bg-[#0c3974] hover:bg-[#08264d] text-white text-xs font-bold transition-all cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Enquiry Form Modal Integration */}
      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        preselectedCourse={selectedCourseForModal}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
