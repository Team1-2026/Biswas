'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import EnquiryModal from '@/components/EnquiryModal';
import { fetchCaBatches, fetchCourses, extractYoutubeId, submitEnquiryApi, formatBatchDate, formatCourseLevelName, CaBatch } from '@/lib/api';
import {
  CheckCircle2,
  GraduationCap,
  Calendar,
  BookOpen,
  MapPin,
  Clock,
  Award,
  ChevronDown,
  ChevronUp,
  Play,
  Send,
  Sparkles,
  Users,
  Target,
  ClipboardCheck,
  ArrowRight,
  ShieldCheck,
  Building2,
  Tv
} from 'lucide-react';

export default function CaCoachingPage() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [selectedCourseForModal, setSelectedCourseForModal] = useState<string>('CA Foundation');

  // Hero Lead Form State
  const [heroForm, setHeroForm] = useState({
    name: '',
    email: '',
    phone: '',
    course_level: 'CA Foundation',
    mode: 'Face to Face Classes',
  });
  const [heroSubmitting, setHeroSubmitting] = useState(false);
  const [heroSuccessMsg, setHeroSuccessMsg] = useState('');

  // Batch Filter State
  const [selectedLevel, setSelectedLevel] = useState<string>('ca-foundation');
  const [selectedMode, setSelectedMode] = useState<string>('all');
  const [batches, setBatches] = useState<CaBatch[]>([]);
  const [loadingBatches, setLoadingBatches] = useState<boolean>(true);

  // Overview Tab State
  const [activeOverviewTab, setActiveOverviewTab] = useState<'foundation' | 'intermediate' | 'final'>('foundation');

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Video Overlay Modal
  const [showVideo, setShowVideo] = useState(false);
  const [youtubeId, setYoutubeId] = useState<string>('Tmwjrl3VHp4');

  useEffect(() => {
    fetchCourses().then((courses) => {
      const ca = courses.find((c) => (c.slug.includes('ca') && !c.slug.includes('cma')) || c.title.toLowerCase().startsWith('ca'));
      if (ca?.video_url) {
        setYoutubeId(extractYoutubeId(ca.video_url));
      }
    }).catch(console.error);
  }, []);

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
    setActiveNavTab(id);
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
    const sectionIds = ['courseOverView', 'Batch&Fee', 'Testimonials', 'WhyBiswas', 'AdmissionProcess', 'FAQ'];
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
        course_interested: `${heroForm.course_level} (${heroForm.mode})`,
        message: 'Lead submitted via CA Coaching page hero form.',
      });
      if (res.success) {
        setHeroSuccessMsg(res.message || 'Thank you! We will call you shortly.');
        setHeroForm({ name: '', email: '', phone: '', course_level: 'CA Foundation', mode: 'Face to Face Classes' });
      }
    } catch (e) {
      console.error(e);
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
      q: 'Does Biswas Institute offer both Offline (Face to Face) and Online Classes in Kerala?',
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

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-[#0c3974] selection:text-white">
      <Navbar onOpenEnquiry={() => setIsEnquiryOpen(true)} />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0b1b2d] via-[#0e2a47] to-[#173a63] text-white pt-10 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.15),transparent_50%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb Navigation */}
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 mb-6">
            <Link href="/" className="hover:text-amber-400 transition-colors">Home</Link>
            <span>&gt;</span>
            <Link href="/ca-courses" className="hover:text-amber-400 transition-colors">Courses</Link>
            <span>&gt;</span>
            <span className="text-white font-bold">CA Coaching Classes</span>
          </div>

          {/* Separate Logo Card Box - Responsive for Mobile & Desktop */}
          <div className="bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-3xl p-3 sm:p-5 px-3.5 sm:px-6 border border-white/20 shadow-lg flex items-center gap-2.5 sm:gap-4 max-w-full sm:max-w-fit mb-6">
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


          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-400" /> #1 CA Coaching Institute in Kerala
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight text-white">
                Best <span className="text-[#f59e0b]">CA Coaching Classes</span> in Kerala
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Biswas Institute is the premier CA Academy in Kerala with centers in <strong className="text-white">Kochi</strong>, <strong className="text-white">Trivandrum</strong>, and <strong className="text-white">Calicut</strong>. We offer comprehensive, exam-focused guidance for <strong className="text-amber-400">CA Foundation</strong>, <strong className="text-amber-400">CA Intermediate</strong>, and <strong className="text-amber-400">CA Final</strong> with personalized mentoring, mock test evaluations, and 100% doubt-clearing sessions.
              </p>

              {/* Badges Bar */}
              <div className="grid grid-cols-2 gap-3 text-xs font-semibold text-slate-300 pt-2 max-w-lg">
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-2.5 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Experiential Learning
                </div>
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-2.5 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Top Ranker Faculty
                </div>
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-2.5 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> 95% Pass Rate
                </div>
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-2.5 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Doubt-Clearing Sessions
                </div>
              </div>

              {/* Video Thumbnail Box */}
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-slate-900/60 shadow-xl group max-w-lg mt-4">
                <div className="relative aspect-video flex items-center justify-center bg-slate-800">
                  <img
                    src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800"
                    alt="CA Coaching Preview Video"
                    className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
                  />
                  <button
                    onClick={() => setShowVideo(true)}
                    className="absolute z-10 w-14 h-14 rounded-full bg-[#0c3974] hover:bg-[#08264d] text-white flex items-center justify-center shadow-2xl transition-transform hover:scale-110"
                    title="Watch Course Video"
                  >
                    <Play className="w-6 h-6 fill-current ml-1" />
                  </button>
                  <div className="absolute bottom-3 left-4 right-4 bg-slate-900/80 backdrop-blur-md rounded-lg px-3 py-1.5 text-xs text-slate-200 flex items-center justify-between">
                    <span className="font-semibold">Watch CA Course Walkthrough Video</span>
                    <span className="text-[10px] bg-amber-500/20 text-amber-300 font-bold px-2 py-0.5 rounded">3 Mins</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Lead Capture Form */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-800 border border-slate-100">
                <div className="mb-6">
                  <h3 className="text-xl font-black text-[#0e2a47]">Get Class Details Now</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Fill in your details to receive instant course syllabus, batch schedule & fee structure brochure.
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
                        Full Name <span className="text-red-500">*</span>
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
                        Select CA Course Level <span className="text-red-500">*</span>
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
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Preferred Mode <span className="text-red-500">*</span>
                      </label>
                      <div className="grid grid-cols-1 gap-2">
                        {[
                          'Face to Face Classes',
                          'Live Online Classes',
                          'Recorded Classes',
                        ].map((m) => (
                          <label
                            key={m}
                            className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${heroForm.mode === m
                              ? 'bg-amber-50 border-amber-500 text-amber-900 font-bold'
                              : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                              }`}
                          >
                            <input
                              type="radio"
                              name="hero_mode"
                              value={m}
                              checked={heroForm.mode === m}
                              onChange={() => setHeroForm({ ...heroForm, mode: m })}
                              className="accent-[#f59e0b]"
                            />
                            <span>{m}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Mobile Phone Number <span className="text-red-500">*</span>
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
                      🔒 Your data is kept 100% confidential. No spam calls.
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
          className={`${isSticky
            ? 'fixed top-16 sm:top-[72px] left-0 right-0 shadow-md'
            : 'relative shadow-xs'
            } z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 transition-[box-shadow] duration-200`}
        >
          <div className="max-w-7xl mx-auto px-2 sm:px-4 py-2 sm:py-2.5">
            <div className="grid grid-cols-3 gap-1 sm:flex sm:flex-row sm:items-center sm:justify-center sm:gap-0 sm:space-x-3 text-[10px] min-[360px]:text-[10.5px] min-[400px]:text-[11px] sm:text-xs font-bold">
              {[
                { id: 'courseOverView', label: 'Course Overview' },
                { id: 'Batch&Fee', label: 'Batch Timings' },
                { id: 'Testimonials', label: 'Toppers' },
                { id: 'WhyBiswas', label: 'Why Biswas' },
                { id: 'AdmissionProcess', label: 'Admission Process' },
                { id: 'FAQ', label: 'FAQs' },
              ].map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => scrollToId(item.id)}
                  className={`w-full sm:w-auto text-center px-1.5 sm:px-4 py-1.5 sm:py-2 rounded-xl sm:rounded-full font-extrabold transition-all duration-200 cursor-pointer truncate ${activeNavTab === item.id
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


      {/* Section 1: Course Overview */}
      <section id="courseOverView" className="scroll-mt-36 sm:scroll-mt-36 py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f59e0b] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              Complete CA Roadmap
            </span>
            <h2 className="text-3xl font-extrabold text-[#0e2a47]">
              Chartered Accountancy Course Structure
            </h2>
            <p className="text-sm text-slate-600">
              The CA journey consists of 3 comprehensive levels administered by ICAI. Discover the syllabus, duration, and exam details for each stage below.
            </p>
          </div>

          {/* Highlights Counter Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 text-center space-y-2">
              <div className="w-12 h-12 bg-amber-500/10 text-amber-600 rounded-xl flex items-center justify-center mx-auto font-black">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h4 className="text-2xl font-black text-[#0e2a47]">3 Levels</h4>
              <p className="text-xs text-slate-500 font-medium">Foundation, Intermediate & Final</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 text-center space-y-2">
              <div className="w-12 h-12 bg-blue-500/10 text-blue-600 rounded-xl flex items-center justify-center mx-auto font-black">
                <BookOpen className="w-6 h-6" />
              </div>
              <h4 className="text-2xl font-black text-[#0e2a47]">16 Papers</h4>
              <p className="text-xs text-slate-500 font-medium">Comprehensive Conceptual Coverage</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 text-center space-y-2">
              <div className="w-12 h-12 bg-emerald-500/10 text-emerald-600 rounded-xl flex items-center justify-center mx-auto font-black">
                <Calendar className="w-6 h-6" />
              </div>
              <h4 className="text-2xl font-black text-[#0e2a47]">3.5 - 4.5 Years</h4>
              <p className="text-xs text-slate-500 font-medium">Average Duration Including Practical Training</p>
            </div>
          </div>

          {/* Level Switcher Tabs */}
          <div className="space-y-6">
            <div className="flex justify-center border-b border-slate-200">
              <div className="flex space-x-4">
                <button
                  onClick={() => setActiveOverviewTab('foundation')}
                  className={`pb-4 px-6 text-sm font-extrabold border-b-2 transition-all ${activeOverviewTab === 'foundation'
                    ? 'border-[#f59e0b] text-[#f59e0b]'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                    }`}
                >
                  CA Foundation
                </button>
                <button
                  onClick={() => setActiveOverviewTab('intermediate')}
                  className={`pb-4 px-6 text-sm font-extrabold border-b-2 transition-all ${activeOverviewTab === 'intermediate'
                    ? 'border-[#f59e0b] text-[#f59e0b]'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                    }`}
                >
                  CA Intermediate
                </button>
                <button
                  onClick={() => setActiveOverviewTab('final')}
                  className={`pb-4 px-6 text-sm font-extrabold border-b-2 transition-all ${activeOverviewTab === 'final'
                    ? 'border-[#f59e0b] text-[#f59e0b]'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                    }`}
                >
                  CA Final
                </button>
              </div>
            </div>

            {/* Tab Details */}
            {activeOverviewTab === 'foundation' && (
              <div className="bg-amber-50/50 rounded-3xl p-6 sm:p-8 border border-amber-200/60 space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-extrabold text-[#0e2a47]">CA Foundation Level</h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Entry-level examination for students after 10+2 (Higher Secondary) or appearing students.
                    </p>
                  </div>
                  <button
                    onClick={() => openRegisterModal('CA Foundation')}
                    className="inline-flex items-center gap-2 bg-[#0c3974] hover:bg-[#08264d] text-white font-bold text-xs px-6 py-3 rounded-full shadow-md self-start md:self-auto cursor-pointer"
                  >
                    Enquire for Foundation <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-amber-200/50 text-xs">
                  <div>
                    <h4 className="font-extrabold text-slate-900 uppercase text-xs tracking-wider mb-3">
                      Syllabus & 4 Core Papers:
                    </h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span><strong>Paper 1:</strong> Accounting (100 Marks)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span><strong>Paper 2:</strong> Business Laws (100 Marks)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span><strong>Paper 3:</strong> Quantitative Aptitude (Maths, Stats, Logical Reasoning - 100 Marks)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span><strong>Paper 4:</strong> Business Economics (100 Marks)</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-extrabold text-slate-900 uppercase text-xs tracking-wider mb-3">
                      Eligibility & Duration:
                    </h4>
                    <ul className="space-y-2 text-slate-700">
                      <li><strong>Eligibility:</strong> Passed 10+2 from a recognized board.</li>
                      <li><strong>Study Duration:</strong> 4 Months Mandatory Study Period after Registration.</li>
                      <li><strong>Exam Attempts:</strong> Held thrice a year (May / June, September, January).</li>
                      <li><strong>Passing Criteria:</strong> Minimum 40% in each paper and 50% in aggregate.</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeOverviewTab === 'intermediate' && (
              <div className="bg-blue-50/50 rounded-3xl p-6 sm:p-8 border border-blue-200/60 space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-extrabold text-[#0e2a47]">CA Intermediate Level</h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Second level of the CA course following Foundation or Direct Entry route for Commerce/Non-Commerce Graduates.
                    </p>
                  </div>
                  <button
                    onClick={() => openRegisterModal('CA Intermediate')}
                    className="inline-flex items-center gap-2 bg-[#1d4ed8] hover:bg-blue-800 text-white font-bold text-xs px-6 py-3 rounded-full shadow-md self-start md:self-auto"
                  >
                    Enquire for Intermediate <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-blue-200/50 text-xs">
                  <div>
                    <h4 className="font-extrabold text-slate-900 uppercase text-xs tracking-wider mb-3">
                      Syllabus & 6 Papers (Group I & Group II):
                    </h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <span><strong>Group I:</strong> Advanced Accounting, Corporate Laws, Taxation (Direct & Indirect)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <span><strong>Group II:</strong> Cost & Management Accounting, Auditing & Ethics, Financial Management & Strategic Management</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-extrabold text-slate-900 uppercase text-xs tracking-wider mb-3">
                      Key Highlights:
                    </h4>
                    <ul className="space-y-2 text-slate-700">
                      <li><strong>Duration:</strong> 8 Months Study Period before exam.</li>
                      <li><strong>Direct Entry:</strong> Commerce Graduates with 55%+ marks exempted from Foundation.</li>
                      <li><strong>Evaluation:</strong> Practical case study oriented testing.</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeOverviewTab === 'final' && (
              <div className="bg-emerald-50/50 rounded-3xl p-6 sm:p-8 border border-emerald-200/60 space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-extrabold text-[#0e2a47]">CA Final Level</h3>
                    <p className="text-xs text-slate-600 mt-1">
                      The apex level of Chartered Accountancy examination leading to official ICAI Membership.
                    </p>
                  </div>
                  <button
                    onClick={() => openRegisterModal('CA Final')}
                    className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-6 py-3 rounded-full shadow-md self-start md:self-auto"
                  >
                    Enquire for CA Final <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-emerald-200/50 text-xs">
                  <div>
                    <h4 className="font-extrabold text-slate-900 uppercase text-xs tracking-wider mb-3">
                      Syllabus & 6 Advanced Papers:
                    </h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Financial Reporting (FR), Advanced Financial Management (AFM)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Advanced Auditing, Assurance & Professional Ethics</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Direct Tax Laws & International Taxation, Indirect Tax Laws</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-extrabold text-slate-900 uppercase text-xs tracking-wider mb-3">
                      Articleship & Qualification:
                    </h4>
                    <ul className="space-y-2 text-slate-700">
                      <li><strong>Articleship:</strong> 2 Years Practical Training under a practicing CA.</li>
                      <li><strong>Result:</strong> Upon passing, earn the designated title of &quot;Chartered Accountant&quot; (CA).</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* Section 2: Dynamic Upcoming Batches & Schedules (#Batch&Fee) */}
      <section id="Batch&Fee" className="scroll-mt-36 sm:scroll-mt-36 py-16 bg-slate-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#f59e0b] bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                Live Dynamic Schedule
              </span>
              <h2 className="text-3xl font-black text-white mt-2">
                Upcoming CA Batch Timings & Schedules
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Filter by level to view upcoming batch commencement dates and schedules.
              </p>
            </div>

            <button
              onClick={() => setIsEnquiryOpen(true)}
              className="inline-flex items-center gap-2 bg-[#0c3974] hover:bg-[#08264d] text-white text-xs font-bold px-6 py-3 rounded-full shadow-lg self-start md:self-auto cursor-pointer"
            >
              Request Custom Batch Timing
            </button>
          </div>

          {/* Interactive Filter Control Bar */}
          <div className="bg-slate-800/90 rounded-3xl p-6 border border-slate-700/60 shadow-xl space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {/* Filter 1: Course Level */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Choose Course Level
                </label>
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-[#f59e0b] focus:outline-none"
                >
                  <option value="all">All CA Levels</option>
                  <option value="ca-foundation">CA Foundation</option>
                  <option value="ca-intermediate">CA Intermediate</option>
                  <option value="ca-final">CA Final</option>
                </select>
              </div>

              {/* Filter 2: Mode Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Class Mode
                </label>
                <select
                  value={selectedMode}
                  onChange={(e) => setSelectedMode(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-[#f59e0b] focus:outline-none"
                >
                  <option value="all">All Class Modes</option>
                  <option value="face-to-face">Face to Face (Classroom)</option>
                  <option value="live-online">Live Interactive Online</option>
                </select>
              </div>

            </div>

            {/* Batch Results Table */}
            <div className="overflow-x-auto rounded-2xl border border-slate-700 bg-slate-900/60">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-800 text-slate-200 uppercase text-[10px] tracking-wider font-extrabold border-b border-slate-700">
                  <tr>
                    <th className="px-6 py-4">Level</th>
                    <th className="px-6 py-4">Start Date</th>
                    <th className="px-6 py-4">Day & Timing</th>
                    <th className="px-6 py-4">Class Mode</th>
                    <th className="px-6 py-4">Exam Attempt</th>
                    <th className="px-6 py-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 font-medium">
                  {loadingBatches ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-8 text-center text-slate-400">
                        Loading live batch details...
                      </td>
                    </tr>
                  ) : batches.length > 0 ? (
                    batches.map((b) => (
                      <tr key={b.id} className="hover:bg-slate-800/50 transition-colors">
                        <td className="px-6 py-4 font-bold text-white">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-400 text-[11px]">
                            {formatCourseLevelName(b.course_level)}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-bold text-amber-300">
                          {formatBatchDate(b.start_date)}
                        </td>
                        <td className="px-6 py-4 text-slate-300">
                          {b.timing}
                        </td>
                        <td className="px-6 py-4 text-slate-300 capitalize">
                          <span className="font-semibold text-white">{b.mode.replace('-', ' ')}</span>
                        </td>
                        <td className="px-6 py-4 font-bold text-amber-300">
                          {b.exam_attempt}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <button
                            onClick={() => openRegisterModal(b.course_level.replace('-', ' '))}
                            className="bg-[#0c3974] hover:bg-[#08264d] text-white font-bold text-xs px-4 py-2 rounded-xl transition-all shadow-xs cursor-pointer"
                          >
                            Register Now
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="px-6 py-8 text-center text-slate-400">
                        No upcoming batches found matching your selected filters. Please change filters or click &quot;Request Custom Batch Timing&quot;.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>

        </div>
      </section>

      {/* Section 3: Toppers & Achievers (#Testimonials) */}
      <section id="Testimonials" className="scroll-mt-36 sm:scroll-mt-36 py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Proven Results & Ranks
            </span>
            <h2 className="text-3xl font-extrabold text-[#0e2a47]">
              Biswas Institute CA Achievers
            </h2>
            <p className="text-sm text-slate-600">
              Our students consistently secure top all-India ranks and high pass percentages in ICAI exams.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Arjun Nair',
                rank: 'CA Final Rank 14',
                quote: 'The conceptual clarity and mock exam evaluations at Biswas Institute were fundamental to securing an All-India rank.',
                image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200',
              },
              {
                name: 'Pooja Hegde',
                rank: 'CA Inter 580/800',
                quote: 'The individual attention from ranker faculty and doubt clearing sessions helped me clear both groups in my very first attempt.',
                image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
              },
              {
                name: 'Rahul K.',
                rank: 'CA Foundation Distinction',
                quote: 'Daily practice problem sets and test series made the actual exam feel familiar and manageable. Highly recommended!',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
              },
            ].map((st, i) => (
              <div
                key={i}
                className="bg-slate-50 rounded-3xl p-6 border border-slate-200 flex flex-col justify-between hover:shadow-lg transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={st.image}
                      alt={st.name}
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-amber-400"
                    />
                    <div>
                      <h4 className="font-extrabold text-slate-900 text-base">{st.name}</h4>
                      <span className="text-xs font-bold text-[#f59e0b] bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                        {st.rank}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed italic">
                    &quot;{st.quote}&quot;
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-200/60 flex items-center justify-between text-[11px] font-bold text-slate-400">
                  <span>Biswas Alumni</span>
                  <span className="text-emerald-600">First Attempt Pass</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Section 4: Why Biswas Institute (#WhyBiswas) */}
      <section id="WhyBiswas" className="scroll-mt-36 sm:scroll-mt-36 py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl font-extrabold text-[#0e2a47]">
              Why Choose Biswas Institute for CA Coaching in Kerala?
            </h2>
            <p className="text-sm text-slate-600">
              We combine traditional classroom rigor with modern digital learning aids to ensure optimal exam preparation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-3 hover:border-amber-400 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                <Users className="w-6 h-6" />
              </div>
              <h4 className="text-base font-extrabold text-[#0e2a47]">Small Batch Sizes</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Limited students per batch ensuring every student gets individual attention and personal mentoring.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-3 hover:border-amber-400 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <BookOpen className="w-6 h-6" />
              </div>
              <h4 className="text-base font-extrabold text-[#0e2a47]">Custom Study Kits</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Simplified, chart-based study material and question banks updated to the latest ICAI syllabus.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-3 hover:border-amber-400 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <ClipboardCheck className="w-6 h-6" />
              </div>
              <h4 className="text-base font-extrabold text-[#0e2a47]">Rigorous Mock Series</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Periodic full-length mock exams conducted under strict examination conditions with detailed feedback reports.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-3 hover:border-amber-400 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
                <Tv className="w-6 h-6" />
              </div>
              <h4 className="text-base font-extrabold text-[#0e2a47]">Backup Recordings</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Missed a class? Access recorded video lectures anytime on our learning portal with unlimited views.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Section 5: Admission Process (#AdmissionProcess) */}
      <section id="AdmissionProcess" className="scroll-mt-36 sm:scroll-mt-36 py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              Simple 4-Step Process
            </span>
            <h2 className="text-3xl font-extrabold text-[#0e2a47]">
              How to Enroll at Biswas Institute
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {[
              {
                step: '01',
                title: 'Submit Inquiry',
                desc: 'Fill up the online form or call our counselor to express your interest in CA coaching.',
              },
              {
                step: '02',
                title: 'Attend Free Demo',
                desc: 'Attend a live face-to-face or online demo class to experience our faculty interaction.',
              },
              {
                step: '03',
                title: 'Batch Selection',
                desc: 'Choose your preferred class mode (Face to Face / Live Online) and class timing.',
              },
              {
                step: '04',
                title: 'Material & Onboarding',
                desc: 'Receive your physical study kit, student portal login, and start your journey to becoming a CA!',
              },
            ].map((s, idx) => (
              <div
                key={idx}
                className="bg-slate-50 rounded-3xl p-6 border border-slate-200 space-y-3 relative overflow-hidden"
              >
                <div className="text-4xl font-black text-slate-200">{s.step}</div>
                <h4 className="text-lg font-extrabold text-[#0e2a47]">{s.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Section 6: FAQ Accordion (#FAQ) */}
      <section id="FAQ" className="scroll-mt-36 sm:scroll-mt-36 py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

          <div className="text-center space-y-3">
            <h2 className="text-3xl font-extrabold text-[#0e2a47]">
              Frequently Asked Questions
            </h2>
            <p className="text-xs text-slate-600">
              Got questions about CA course levels, eligibility, or coaching fees? We have answers.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden transition-all shadow-xs"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-slate-900 text-sm hover:text-[#f59e0b] transition-colors"
                >
                  <span>{faq.q}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-amber-500 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-5 pb-5 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Video Modal */}
      {showVideo && (
        <div className="fixed inset-0 z-[100] bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full bg-black rounded-3xl overflow-hidden shadow-2xl">
            <button
              onClick={() => setShowVideo(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center font-bold"
            >
              ✕
            </button>
            <div className="aspect-video w-full">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`}
                title="CA Course Details"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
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
