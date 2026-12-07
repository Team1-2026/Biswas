'use client';

import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import EnquiryModal from '@/components/EnquiryModal';
import { fetchCaBatches, fetchCourses, fetchPublicSettings, extractYoutubeId, submitEnquiryApi, formatBatchDate, formatCourseLevelName, CaBatch } from '@/lib/api';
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
  Layers,
  FileSpreadsheet,
} from 'lucide-react';
import { IgnouLogo, UniversityBuildingIcon } from '@/components/UniversityLogos';

export default function CaCoursesPage() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [selectedCourseForModal, setSelectedCourseForModal] = useState<string>('CA Foundation');

  // Hero Lead Form State
  const [heroForm, setHeroForm] = useState({
    name: '',
    email: '',
    phone: '',
    course_level: 'CA Foundation',
  });
  const [heroSubmitting, setHeroSubmitting] = useState(false);
  const [heroSuccessMsg, setHeroSuccessMsg] = useState('');

  // Batch Filter State
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [selectedMode, setSelectedMode] = useState<string>('all');
  const [batches, setBatches] = useState<CaBatch[]>([]);
  const [loadingBatches, setLoadingBatches] = useState<boolean>(true);

  // Overview Tab State
  const [activeOverviewTab, setActiveOverviewTab] = useState<'foundation' | 'intermediate' | 'final'>('foundation');
  const [overviewSubTab, setOverviewSubTab] = useState<'eligibility' | 'registration' | 'syllabus'>('eligibility');

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Video Overlay Modal
  const [showVideo, setShowVideo] = useState(false);
  const [youtubeId, setYoutubeId] = useState<string>('Tmwjrl3VHp4');

  useEffect(() => {
    // Clear any stale legacy localStorage keys
    try {
      localStorage.removeItem('biswas_ca_youtube_id');
      localStorage.removeItem('biswas_cma_youtube_id');
    } catch {}

    Promise.all([fetchCourses(), fetchPublicSettings()])
      .then(([courses, settings]) => {
        const ca = courses?.find((c) => (c.slug.includes('ca') && !c.slug.includes('cma')) || c.title.toLowerCase().startsWith('ca'));
        const videoUrl = ca?.video_url || settings?.ca_youtube_url;
        if (videoUrl) {
          setYoutubeId(extractYoutubeId(videoUrl));
        }
      })
      .catch((e) => console.error(e));
  }, []);

  // ICAI Details Modal
  const [showIcaiModal, setShowIcaiModal] = useState(false);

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

  const scrollToId = (id: string) => {
    const navTabId = id === 'ca-courses-levels' ? 'courseOverView' : id;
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

  useEffect(() => {
    const params: { course_level?: string; mode?: string; course_type?: 'ca' | 'cma' } = {
      course_type: 'ca',
    };
    if (selectedLevel !== 'all') params.course_level = selectedLevel;
    if (selectedMode !== 'all') params.mode = selectedMode;

    fetchCaBatches(params)
      .then((data) => {
        const caOnly = (data || []).filter((b) => {
          const lvl = (b.course_level || '').toLowerCase();
          return (lvl.startsWith('ca-') || lvl.includes('ca')) && !lvl.includes('cma');
        });
        setBatches(caOnly);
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
        message: 'Lead submitted via CA Courses page hero form.',
      });
      if (res.success) {
        setHeroSuccessMsg(res.message || 'Thank you! We will call you shortly.');
        setHeroForm({ name: '', email: '', phone: '', course_level: 'CA Foundation' });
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
      q: 'What is Chartered Accountancy (CA) and who conducts it?',
      a: 'Chartered Accountancy is a prestigious professional course in Accounting, Taxation, Auditing, and Corporate Finance conducted by the Institute of Chartered Accountants of India (ICAI).',
    },
    {
      q: 'What are the three levels of the CA Course?',
      a: 'The CA course consists of three sequential levels: Level 1: CA Foundation (Entry level after 10+2), Level 2: CA Intermediate (after Foundation or Direct Entry for Graduates), and Level 3: CA Final (after completing Practical Training/Articleship).',
    },
    {
      q: 'Does Biswas Institute offer both Offline (Face to Face) and Online Classes?',
      a: 'Yes! We provide Face-to-Face offline coaching, as well as Live Interactive Online Classes and HD Recorded Video Lectures accessible anytime on mobile and desktop.',
    },
    {
      q: 'What is the fee structure for CA Foundation, Inter, and Final?',
      a: (
        <div className="space-y-2.5">
          <p>
            Fees are customized based on the course and the student’s requirements. For detailed fee information, please click the{' '}
            <button
              type="button"
              onClick={() => setIsEnquiryOpen(true)}
              className="text-[#1d4ed8] font-bold underline hover:text-[#0c3974] cursor-pointer inline"
            >
              Enquire Now
            </button>{' '}
            button to contact our team.
          </p>
          <div>
            <button
              type="button"
              onClick={() => setIsEnquiryOpen(true)}
              className="inline-flex items-center gap-1.5 bg-[#1d4ed8] hover:bg-blue-800 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              Enquire Now <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ),
    },
    {
      q: 'Are mock tests included in the batch fee?',
      a: 'Yes! Every enrolled student receives chapter-wise practice test series, ranker test series, and personalized evaluation feedback.',
    },
  ];

  interface DisplayBatch {
    id: number;
    course_level: string;
    level_name: string;
    batch_title?: string;
    mode: string;
    mode_key: string;
    start_date: string;
    timing: string;
    exam_target: string;
    fee?: string;
  }

  // Fallback CA Batches data extracted from https://biswaseducation.com/ca-batches
  const fallbackCaBatches: DisplayBatch[] = [
    {
      id: 1,
      course_level: 'ca-foundation',
      level_name: 'CA Foundation',
      batch_title: 'CA Foundation (Batch 1)',
      mode: 'Face-to-Face & Online',
      mode_key: 'face-to-face',
      start_date: '06-04-2026',
      timing: '10.00 AM to 4.00 PM (Regular)',
      exam_target: 'Sept 2026 Exam',
      fee: '₹28,500',
    },
    {
      id: 2,
      course_level: 'ca-foundation',
      level_name: 'CA Foundation',
      batch_title: 'CA Foundation (Batch 2)',
      mode: 'Face-to-Face',
      mode_key: 'face-to-face',
      start_date: '11-05-2026',
      timing: '10.00 AM to 4.00 PM (Regular)',
      exam_target: 'Sept 2026 / Jan 2027 Exam',
      fee: '₹28,500',
    },
    {
      id: 3,
      course_level: 'ca-foundation',
      level_name: 'CA Foundation',
      batch_title: 'CA Foundation (Batch 3)',
      mode: 'Live Online',
      mode_key: 'live-online',
      start_date: '22-06-2026',
      timing: '10.00 AM to 4.00 PM (Regular)',
      exam_target: 'Jan 2027 Exam',
      fee: '₹24,000',
    },
    {
      id: 4,
      course_level: 'ca-intermediate',
      level_name: 'CA Intermediate',
      batch_title: 'CA Intermediate (Batch 1)',
      mode: 'Face-to-Face & Online',
      mode_key: 'face-to-face',
      start_date: '04-05-2026',
      timing: '10.00 AM to 4.00 PM (Regular)',
      exam_target: 'Jan 2027 / May 2027 Exam',
      fee: '₹48,000',
    },
    {
      id: 5,
      course_level: 'ca-intermediate',
      level_name: 'CA Intermediate',
      batch_title: 'CA Intermediate (Batch 2)',
      mode: 'Face-to-Face',
      mode_key: 'face-to-face',
      start_date: '01-06-2026',
      timing: '10.00 AM to 4.00 PM (Regular)',
      exam_target: 'May 2027 Exam',
      fee: '₹48,000',
    },
    {
      id: 6,
      course_level: 'ca-intermediate',
      level_name: 'CA Intermediate',
      batch_title: 'CA Intermediate (Batch 3)',
      mode: 'Live Online',
      mode_key: 'live-online',
      start_date: '01-07-2026',
      timing: '10.00 AM to 4.00 PM (Regular)',
      exam_target: 'May 2027 Exam',
      fee: '₹40,000',
    },
    {
      id: 7,
      course_level: 'ca-final',
      level_name: 'CA Final',
      batch_title: 'CA Final (Group 1 & 2)',
      mode: 'Face-to-Face & Online',
      mode_key: 'face-to-face',
      start_date: '01-08-2026',
      timing: '08.00 AM to 04.00 PM (Sat & Sun)',
      exam_target: 'May 2027 / Nov 2027 Exam',
      fee: '₹55,000',
    },
    {
      id: 8,
      course_level: 'ca-final',
      level_name: 'CA Final',
      batch_title: 'CA Final (Evening Batch)',
      mode: 'Live Online',
      mode_key: 'live-online',
      start_date: '15-08-2026',
      timing: '06.30 PM to 09.00 PM (Mon to Fri)',
      exam_target: 'May 2027 / Nov 2027 Exam',
      fee: '₹48,000',
    },
  ];

  // Filtered batches for display (prioritizing dynamic data from Admin API)
  const sourceBatches: DisplayBatch[] = useMemo(() => {
    if (batches && batches.length > 0) {
      const caBatches = batches.filter((b) => {
        const lvl = (b.course_level || '').toLowerCase();
        return (lvl.startsWith('ca-') || lvl.includes('ca')) && !lvl.includes('cma');
      });
      return caBatches.map((b) => {
        const levelFormatted = formatCourseLevelName(b.course_level);
        return {
          id: b.id,
          course_level: b.course_level,
          level_name: levelFormatted,
          batch_title: `${levelFormatted} Batch`,
          mode: b.mode,
          mode_key: b.mode.toLowerCase(),
          start_date: formatBatchDate(b.start_date),
          timing: b.timing,
          exam_target: b.exam_attempt,
          fee: b.fee,
        };
      });
    }
    return fallbackCaBatches;
  }, [batches]);

  const displayBatches: DisplayBatch[] = sourceBatches.filter((batch: DisplayBatch) => {
    const lvl = (batch.course_level || '').toLowerCase();
    if (lvl.includes('cma') || (!lvl.startsWith('ca-') && !lvl.includes('ca'))) return false;
    if (selectedLevel !== 'all' && batch.course_level !== selectedLevel) return false;
    if (selectedMode !== 'all') {
      if (selectedMode === 'face-to-face' && !batch.mode_key.includes('face')) return false;
      if (selectedMode === 'live-online' && !batch.mode_key.includes('online')) return false;
    }
    return true;
  });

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
            <Link href="/ca-courses" className="hover:text-[#1d4ed8] transition-colors">Courses</Link>
            <span>&gt;</span>
            <span className="text-slate-800 font-bold">CA Programmes</span>
          </div>

          {/* Separate Logo Card Box - Responsive for Mobile & Desktop */}
          <div className="bg-white/90 backdrop-blur-md rounded-2xl sm:rounded-3xl p-3 sm:p-5 px-3.5 sm:px-7 border border-blue-100/90 shadow-xs flex items-center gap-2.5 sm:gap-4 max-w-full sm:max-w-fit mb-3">
            <img
              src="/images/biswas_globe_dove.png"
              alt="Biswas Institute of Management Studies Emblem"
              className="w-10 h-10 sm:w-16 sm:h-16 object-contain shrink-0 drop-shadow-xs"
            />

            {/* Vertical Divider */}
            <div className="w-[1.5px] h-8 sm:h-12 bg-slate-200/90 shrink-0 mx-0.5 sm:mx-2" />

            <div className="flex flex-col justify-center min-w-0 flex-1">
              <h3 className="text-[11px] sm:text-lg md:text-xl font-black tracking-tight text-[#0c3974] uppercase font-sans leading-snug sm:leading-none whitespace-normal sm:whitespace-nowrap break-words">
                BISWAS INSTITUTE OF MANAGEMENT STUDIES
              </h3>
              <p className="text-[8.5px] sm:text-xs tracking-wider sm:tracking-widest text-slate-400 font-bold uppercase mt-0.5 sm:mt-1">
                CA COACHING <span className="text-slate-300 font-normal">·</span> PROFESSIONAL EDUCATION
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

            {/* Left Hero Content */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-4">

              {/* Accreditation Badge */}
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-900 text-[11px] sm:text-xs font-black uppercase tracking-wider shadow-2xs">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" /> #1 CA COACHING INSTITUTE
                </div>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[34px] xl:text-[42px] 2xl:text-5xl font-black leading-tight tracking-tight text-[#0c3974] pt-0.5 break-words">
                India&apos;s Best CA Coaching Institute
              </h1>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                We offer comprehensive, exam-focused guidance for CA Foundation, CA Intermediate, and CA Final, with personalized mentoring, mock test evaluation, and one hundred percent doubt-clearing sessions.
              </p>

              {/* Badges Bar */}
              <div className="grid grid-cols-2 gap-3 text-xs font-semibold text-slate-700 pt-1 max-w-lg">
                <div className="flex items-center gap-2 bg-white border border-blue-100 px-3.5 py-2.5 rounded-xl shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-[#1d4ed8] shrink-0" /> Experiential Learning
                </div>
                <div className="flex items-center gap-2 bg-white border border-blue-100 px-3.5 py-2.5 rounded-xl shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-[#1d4ed8] shrink-0" /> ICAI Ranker Faculty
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
                      alt="CA Course Details Video"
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
                    <span className="font-semibold text-white">Watch CA Course Walkthrough & Facility Tour</span>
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
                    Fill up this form to receive batch schedules, fee breakdowns, and syllabus brochures instantly.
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
                        Course <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={heroForm.course_level}
                        onChange={(e) => setHeroForm({ ...heroForm, course_level: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] bg-slate-50/50"
                      >
                        <option value="CA Foundation">CA Foundation</option>
                        <option value="CA Intermediate">CA Intermediate</option>
                        <option value="CA Final">CA Final</option>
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

          {/* 1. FULL WIDTH: About the CA Course */}
          <div className="bg-transparent p-0 border-0 shadow-none sm:bg-white sm:rounded-3xl sm:p-10 sm:border sm:border-blue-100 sm:shadow-sm space-y-6 sm:space-y-8 flex flex-col items-center text-center">
            <div className="w-full max-w-3xl text-center">
              <h2 className="text-3xl sm:text-4xl font-bold font-roboto text-[#0c3974]">About the CA Course</h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                Chartered Accountancy (CA) is a professional course in finance, tax, accounting, and auditing offered by the Institute of Chartered Accountants of India (ICAI).
              </p>
            </div>

            {/* 4 Cards Grid - 4 Columns Full Width (Center Aligned) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 w-full">
              <button
                type="button"
                onClick={() => {
                  setActiveOverviewTab('foundation');
                  setOverviewSubTab('eligibility');
                  scrollToId('ca-courses-levels');
                }}
                className="bg-white sm:bg-[#f0f6ff] rounded-2xl p-5 border border-blue-100 shadow-xs sm:shadow-none hover:shadow-md hover:border-[#1d4ed8] hover:bg-blue-50/70 transition-all cursor-pointer flex flex-col items-center text-center justify-between space-y-3 group active:scale-[0.98]"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 sm:bg-white border border-blue-100 text-[#0c3974] group-hover:bg-[#0c3974] group-hover:text-white transition-colors flex items-center justify-center shadow-2xs shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="flex flex-col items-center text-center">
                  <h4 className="font-extrabold text-[#0c3974] text-base group-hover:text-[#1d4ed8] transition-colors">3 Levels</h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">Foundation, Intermediate and Final</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveOverviewTab('foundation');
                  setOverviewSubTab('syllabus');
                  scrollToId('ca-courses-levels');
                }}
                className="bg-white sm:bg-[#f0f6ff] rounded-2xl p-5 border border-blue-100 shadow-xs sm:shadow-none hover:shadow-md hover:border-[#1d4ed8] hover:bg-blue-50/70 transition-all cursor-pointer flex flex-col items-center text-center justify-between space-y-3 group active:scale-[0.98]"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 sm:bg-white border border-blue-100 text-[#0c3974] group-hover:bg-[#0c3974] group-hover:text-white transition-colors flex items-center justify-center shadow-2xs shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="flex flex-col items-center text-center">
                  <h4 className="font-extrabold text-[#0c3974] text-base group-hover:text-[#1d4ed8] transition-colors">16 Papers</h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">Across all sections (Syllabus)</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setShowIcaiModal(true)}
                className="bg-white sm:bg-[#f0f6ff] rounded-2xl p-5 border border-blue-100 shadow-xs sm:shadow-none hover:shadow-md hover:border-[#1d4ed8] hover:bg-blue-50/70 transition-all cursor-pointer flex flex-col items-center text-center justify-between space-y-3 group active:scale-[0.98]"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 sm:bg-white border border-blue-100 text-[#0c3974] group-hover:bg-[#0c3974] group-hover:text-white transition-colors flex items-center justify-center shadow-2xs shrink-0">
                  <Landmark className="w-5 h-5" />
                </div>
                <div className="flex flex-col items-center text-center">
                  <h4 className="font-extrabold text-[#0c3974] text-base group-hover:text-[#1d4ed8] transition-colors">ICAI</h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">Regulated by a premier professional body</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => scrollToId('Careers')}
                className="bg-white sm:bg-[#f0f6ff] rounded-2xl p-5 border border-blue-100 shadow-xs sm:shadow-none hover:shadow-md hover:border-[#1d4ed8] hover:bg-blue-50/70 transition-all cursor-pointer flex flex-col items-center text-center justify-between space-y-3 group active:scale-[0.98]"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 sm:bg-white border border-blue-100 text-[#0c3974] group-hover:bg-[#0c3974] group-hover:text-white transition-colors flex items-center justify-center shadow-2xs shrink-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div className="flex flex-col items-center text-center">
                  <h4 className="font-extrabold text-[#0c3974] text-base group-hover:text-[#1d4ed8] transition-colors">Bright Career Opportunities</h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">In finance, tax, audit and more</p>
                </div>
              </button>
            </div>
          </div>

          {/* 2. FULL WIDTH: CA + B.Com Section */}
          <div className="bg-transparent p-0 border-0 shadow-none sm:bg-white sm:rounded-3xl sm:p-10 sm:border sm:border-blue-100 sm:shadow-sm space-y-6 sm:space-y-8">
            <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold font-roboto text-[#0c3974]">CA + B.Com</h2>
                <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                  Pursue your CA studies while completing your B.Com degree through distance learning.
                </p>
              </div>
              <Link
                href="/ca-bcom"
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
                  <h4 className="font-extrabold text-[#0c3974] text-sm sm:text-base">CA Coaching</h4>
                  <p className="text-xs text-slate-500 mt-1">Structured coaching for your CA journey.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white sm:bg-[#f0f6ff] rounded-2xl p-5 border border-blue-100 shadow-xs sm:shadow-none">
                <div className="w-10 h-10 rounded-xl bg-blue-50 sm:bg-white border border-blue-100 text-[#1d4ed8] flex items-center justify-center shrink-0 mt-0.5">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-[#0c3974] text-sm sm:text-base">B.Com Degree</h4>
                  <p className="text-xs text-slate-500 mt-1">Pursue alongside your CA studies through distance learning.</p>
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

          {/* 3. FULL WIDTH: CA Courses & Level Criteria Tables */}
          <div id="ca-courses-levels" className="scroll-mt-36 sm:scroll-mt-36 bg-transparent p-0 border-0 shadow-none sm:bg-white sm:rounded-3xl sm:p-10 sm:border sm:border-blue-100 sm:shadow-sm space-y-6 sm:space-y-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold font-roboto text-[#0c3974]">CA Courses</h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2">
                Explore our structured programmes for CA Foundation, Intermediate and Final.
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
                  CA Foundation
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
                  CA Intermediate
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
                  CA Final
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
                      <h3 className="text-2xl font-bold font-roboto text-[#0c3974]">CA Foundation</h3>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1">
                        The first step towards a rewarding career in Chartered Accountancy.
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
                                <td className="px-6 py-4">Class 12th or equivalent</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Marks required</td>
                                <td className="px-6 py-4">No minimum mark requirement</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Registration deadline</td>
                                <td className="px-6 py-4">Register in ICAI at least 4 months before the exam.</td>
                              </tr>
                            </>
                          ) : overviewSubTab === 'registration' ? (
                            <>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">ICAI Registration Portal</td>
                                <td className="px-6 py-4">Online via ICAI Self Service Portal (SSP)</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">ICAI Registration Fee</td>
                                <td className="px-6 py-4">₹9,000 (excluding exam fee)</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Validity of Registration</td>
                                <td className="px-6 py-4">3 Years (Re-validation option available)</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Exam Frequency</td>
                                <td className="px-6 py-4">3 Times a year (May/June, September, January)</td>
                              </tr>
                            </>
                          ) : (
                            <>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Paper 1</td>
                                <td className="px-6 py-4 font-semibold text-[#0c3974]">Principles and practices of Accounting</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Paper 2</td>
                                <td className="px-6 py-4 font-semibold text-[#0c3974]">Business Law & Business Correspondence and Reporting</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Paper 3</td>
                                <td className="px-6 py-4 font-semibold text-[#0c3974]">Business Mathematics and Logical Reasoning & Statistics</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Paper 4</td>
                                <td className="px-6 py-4 font-semibold text-[#0c3974]">Business Economics & Business and Commercial Knowledge</td>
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
                      <h3 className="text-2xl font-bold font-roboto text-[#0c3974]">CA Intermediate</h3>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1">
                        Build on your foundation and develop advanced knowledge across core subjects.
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
                                <td className="px-6 py-4">Pass CA Foundation or equivalent</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Marks required</td>
                                <td className="px-6 py-4">No minimum mark requirement</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Registration deadline</td>
                                <td className="px-6 py-4">Register in ICAI as per the applicable dates.</td>
                              </tr>
                            </>
                          ) : overviewSubTab === 'registration' ? (
                            <>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Direct Entry Route</td>
                                <td className="px-6 py-4">Graduates with 55%+ (Commerce) or 60%+ (Non-Commerce)</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">ICAI Registration Fee</td>
                                <td className="px-6 py-4">₹18,000 (Both Groups) / ₹13,000 (Single Group)</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Validity of Registration</td>
                                <td className="px-6 py-4">5 Years</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Study Period</td>
                                <td className="px-6 py-4">8 months mandatory study period before exam</td>
                              </tr>
                            </>
                          ) : (
                            <>
                              <tr className="bg-blue-50/80 font-bold text-[#0c3974]">
                                <td colSpan={2} className="px-6 py-2.5 uppercase tracking-wider text-xs">Group - I Subjects</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 1</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Accounting</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 2</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Corporate Laws & Other Laws</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 3</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Cost and Management Accounting</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 4</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Taxation</td>
                              </tr>
                              <tr className="bg-blue-50/80 font-bold text-[#0c3974]">
                                <td colSpan={2} className="px-6 py-2.5 uppercase tracking-wider text-xs">Group - II Subjects</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 5</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Advanced Accounting</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 6</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Auditing and Assurance</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 7</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Enterprise Information System & Strategic Management</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 8</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Financial Management & Economics for Finance</td>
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
                      <h3 className="text-2xl font-bold font-roboto text-[#0c3974]">CA Final</h3>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1">
                        The final step towards becoming a Chartered Accountant.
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
                                <td className="px-6 py-4">Pass CA Intermediate or equivalent</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Marks required</td>
                                <td className="px-6 py-4">No minimum mark requirement</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Registration deadline</td>
                                <td className="px-6 py-4">Register in ICAI as per the applicable dates.</td>
                              </tr>
                            </>
                          ) : overviewSubTab === 'registration' ? (
                            <>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Eligibility Requirements</td>
                                <td className="px-6 py-4">Pass both groups of CA Intermediate & complete Articleship</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">ICAI Registration Fee</td>
                                <td className="px-6 py-4">₹22,000 (Both Groups)</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Validity of Registration</td>
                                <td className="px-6 py-4">10 Years</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-4 font-bold text-slate-900 bg-slate-50/60">Training Requirements</td>
                                <td className="px-6 py-4">Advanced ITT and MCS completion before exams</td>
                              </tr>
                            </>
                          ) : (
                            <>
                              <tr className="bg-blue-50/80 font-bold text-[#0c3974]">
                                <td colSpan={2} className="px-6 py-2.5 uppercase tracking-wider text-xs">Group - I Subjects</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 1</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Financial Reporting</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 2</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Strategic Financial Management</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 3</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Corporate and Economic Laws</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 4</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Advanced Auditing & Professional Ethics</td>
                              </tr>
                              <tr className="bg-blue-50/80 font-bold text-[#0c3974]">
                                <td colSpan={2} className="px-6 py-2.5 uppercase tracking-wider text-xs">Group - II Subjects</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 5</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Strategic Cost Management & Performance Evaluation</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 6</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Elective Paper</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 7</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Direct Tax Laws & International Taxation</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Paper 8</td>
                                <td className="px-6 py-3.5 font-semibold text-[#0c3974]">Indirect Tax Laws</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3.5 font-bold text-slate-900 bg-slate-50/60">Practical Training</td>
                                <td className="px-6 py-3.5 font-medium text-slate-700">Includes Information Technology Training, Orientation Programme, GMCS and 3 years of Articleship.</td>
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
                CA Batch Timings & Schedules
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
                className="px-3 py-2 bg-white border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]"
              >
                <option value="all">All Stages</option>
                <option value="ca-foundation">CA Foundation</option>
                <option value="ca-intermediate">CA Intermediate</option>
                <option value="ca-final">CA Final</option>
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
            {displayBatches.length > 0 ? (
              displayBatches.map((batch) => (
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
                      <h3 className="text-xl font-extrabold text-[#0c3974]">{formatCourseLevelName(batch.batch_title || batch.level_name)}</h3>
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
                      onClick={() => openRegisterModal(formatCourseLevelName(batch.batch_title || batch.level_name))}
                      className="w-full bg-[#1d4ed8] hover:bg-blue-800 text-white text-xs font-extrabold px-5 py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      Enroll Now <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full bg-slate-50 border border-dashed border-slate-200 rounded-3xl p-10 text-center space-y-4">
                <p className="text-slate-600 text-sm font-medium">
                  No upcoming batches found matching your selected filters.
                </p>
                <button
                  onClick={() => setIsEnquiryOpen(true)}
                  className="bg-[#1d4ed8] hover:bg-blue-800 text-white text-xs font-extrabold px-6 py-2.5 rounded-xl shadow-md transition-all cursor-pointer"
                >
                  Request Custom Batch Timing
                </button>
              </div>
            )}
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
            <h2 className="text-3xl sm:text-4xl font-bold font-roboto text-[#0c3974]">Career Opportunities & Global Recognition for CAs</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Chartered Accountants command immense executive authority and statutory recognition across Big 4 accounting firms, multinational corporations, global investment banks, and independent audit practice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#1d4ed8] flex items-center justify-center font-bold">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#0c3974]">Corporate & Financial Leadership</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Work as Chief Financial Officer (CFO), Financial Controller, Global Investment Banker, Risk Advisory Partner, and Valuation Specialist in top Indian & Fortune 500 corporations.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
                <FileSpreadsheet className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#0c3974]">Independent Practice & Statutory Audits</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Establish an independent CA firm authorized to conduct mandatory Statutory Audits under the Companies Act, Forensic Audits, International Taxation, and Corporate Advisory.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                <Landmark className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#0c3974]">Global Scope & Regulatory Roles</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Enjoy worldwide career mobility through ICAI international MoUs (UK, Australia, Canada, UAE) and serve as key financial advisors to SEBI, RBI, and government statutory bodies.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Section 4: Why Biswas (#WhyBiswas) */}
      <section id="WhyBiswas" className="scroll-mt-36 sm:scroll-mt-36 py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f59e0b] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              Why Choose Us
            </span>
            <h2 className="text-3xl font-extrabold text-[#0e2a47]">
              Why Biswas Institute is the #1 Choice for CA Aspirants
            </h2>
            <p className="text-sm text-slate-600">
              We combine academic rigor, experienced faculty, and personalized support to ensure your success in the CA examinations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-3 hover:border-amber-400 transition-colors">
              <div className="w-10 h-10 bg-amber-500/10 text-amber-600 rounded-xl flex items-center justify-center font-bold">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-[#0e2a47]">Expert CA Faculty</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Learn from qualified Chartered Accountants and subject matter experts with years of teaching experience.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-3 hover:border-amber-400 transition-colors">
              <div className="w-10 h-10 bg-blue-500/10 text-blue-600 rounded-xl flex items-center justify-center font-bold">
                <ClipboardCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-[#0e2a47]">Mock Test Series</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Regular exam-pattern test series with strict evaluation and individual feedback to build exam confidence.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-3 hover:border-amber-400 transition-colors">
              <div className="w-10 h-10 bg-purple-500/10 text-purple-600 rounded-xl flex items-center justify-center font-bold">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-[#0e2a47]">Personal Mentorship</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Dedicated academic mentors to guide your study routine, time management, and exam strategy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Testimonials (#Testimonials) */}
      <section id="Testimonials" className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f59e0b] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              Student Success Stories
            </span>
            <h2 className="text-3xl font-extrabold text-[#0e2a47]">
              Hear From Our Rankers & Successful Students
            </h2>
            <p className="text-sm text-slate-600">
              Thousands of students have cleared CA Foundation, Intermediate, and Final with top ranks at Biswas Institute.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center gap-1 text-amber-400 text-sm">
                ★★★★★
              </div>
              <p className="text-xs text-slate-600 leading-relaxed italic">
                &quot;The faculty at Biswas Institute provided conceptual clarity and constant motivation. The mock test evaluation helped me score AIR 12 in CA Intermediate!&quot;
              </p>
              <div className="pt-2 border-t border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#0e2a47] text-amber-400 font-black flex items-center justify-center text-xs">
                  AP
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-[#0e2a47]">Ananya P.</h4>
                  <p className="text-[10px] text-slate-400">CA Intermediate - AIR 12</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center gap-1 text-amber-400 text-sm">
                ★★★★★
              </div>
              <p className="text-xs text-slate-600 leading-relaxed italic">
                &quot;The comprehensive practice test series and structured revision sessions were a lifesaver whenever I needed to master complex taxation and law topics before the main ICAI examination.&quot;
              </p>
              <div className="pt-2 border-t border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#0e2a47] text-amber-400 font-black flex items-center justify-center text-xs">
                  KR
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-[#0e2a47]">Karthik R.</h4>
                  <p className="text-[10px] text-slate-400">CA Final - Passed Both Groups</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center gap-1 text-amber-400 text-sm">
                ★★★★★
              </div>
              <p className="text-xs text-slate-600 leading-relaxed italic">
                &quot;Personalized doubt clearing sessions and individual feedback on paper presentation made a huge difference in clearing CA Foundation in my first attempt.&quot;
              </p>
              <div className="pt-2 border-t border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#0e2a47] text-amber-400 font-black flex items-center justify-center text-xs">
                  SM
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-[#0e2a47]">Sneha M.</h4>
                  <p className="text-[10px] text-slate-400">CA Foundation - 310/400 Marks</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Admission Process (#AdmissionProcess) */}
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
              Getting started with your CA journey at Biswas Institute is seamless and straightforward.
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

      {/* Section 7: FAQ (#FAQ) */}
      <section id="FAQ" className="scroll-mt-36 sm:scroll-mt-36 py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f59e0b] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              Got Questions?
            </span>
            <h2 className="text-3xl font-extrabold text-[#0e2a47]">
              Frequently Asked Questions (FAQs)
            </h2>
            <p className="text-sm text-slate-600">
              Find quick answers to common questions about our CA coaching programs.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full text-left px-6 py-4 flex items-center justify-between font-extrabold text-sm text-[#0e2a47] gap-4"
                >
                  <span>{faq.q}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-5 h-5 text-amber-500 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-5 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-200/60 bg-white">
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
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-black rounded-3xl overflow-hidden shadow-2xl">
            <button
              onClick={() => setShowVideo(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/20 text-white hover:bg-white/40 flex items-center justify-center transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="aspect-video w-full">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`}
                title="CA Course Details Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      {/* ICAI Information Modal */}
      {showIcaiModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setShowIcaiModal(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-[#0c3974] flex items-center justify-center shrink-0">
                <Landmark className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1d4ed8]">Apex Regulatory Body</span>
                <h3 className="text-xl sm:text-2xl font-bold font-roboto text-[#0c3974]">About ICAI</h3>
              </div>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <p>
                The <strong>Institute of Chartered Accountants of India (ICAI)</strong> is the national professional accounting body of India, established on July 1, 1949 as a statutory body under the Chartered Accountants Act, 1949.
              </p>
              <p>
                Operating under the administrative supervision of the Ministry of Corporate Affairs, Government of India, ICAI is the second-largest professional body of Chartered Accountants in the world.
              </p>
              <div className="bg-blue-50/70 border border-blue-100 rounded-xl p-3.5 space-y-1.5 text-xs text-slate-700">
                <div className="font-extrabold text-[#0c3974]">Key Roles & Responsibilities:</div>
                <ul className="list-disc list-inside space-y-1 text-slate-600">
                  <li>Formulating and prescribing Accounting Standards in India.</li>
                  <li>Conducting all three levels of the CA examination (Foundation, Inter, Final).</li>
                  <li>Regulating the profession, maintaining strict ethical guidelines, and issuing Certificates of Practice.</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-end">
              <button
                type="button"
                onClick={() => setShowIcaiModal(false)}
                className="px-5 py-2.5 rounded-xl bg-[#0c3974] hover:bg-[#08264d] text-white text-xs font-bold transition-all cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer & Enquiry Modal */}
      <Footer />

      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        preselectedCourse={selectedCourseForModal}
      />
    </div>
  );
}
