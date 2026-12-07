'use client';

import React, { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import EnquiryModal from '@/components/EnquiryModal';
import { fetchDemoClasses, extractYoutubeId, DemoClass } from '@/lib/api';
import {
  Play,
  X,
  Clock,
  User,
  BookOpen,
  ArrowRight,
  GraduationCap,
  Sparkles,
  Search,
  CheckCircle2,
  Video,
} from 'lucide-react';

export default function DemoClassesPage() {
  const [classes, setClasses] = useState<DemoClass[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeVideo, setActiveVideo] = useState<DemoClass | null>(null);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [preselectedCourse, setPreselectedCourse] = useState<string | undefined>();

  useEffect(() => {
    fetchDemoClasses()
      .then((data) => setClasses(data || []))
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  const openEnquiry = (courseName?: string) => {
    setPreselectedCourse(courseName);
    setIsEnquiryOpen(true);
  };

  const filteredClasses = useMemo(() => {
    return classes.filter((item) => {
      // Course filter
      if (selectedCourse !== 'all') {
        const itemCourse = (item.course || '').toLowerCase();
        const sel = selectedCourse.toLowerCase();
        if (!itemCourse.includes(sel)) return false;
      }
      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const titleMatch = (item.title || '').toLowerCase().includes(q);
        const subjectMatch = (item.subject || '').toLowerCase().includes(q);
        const facultyMatch = (item.faculty_name || '').toLowerCase().includes(q);
        const descMatch = (item.description || '').toLowerCase().includes(q);
        if (!titleMatch && !subjectMatch && !facultyMatch && !descMatch) return false;
      }
      return true;
    });
  }, [classes, selectedCourse, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-[#0c3974] selection:text-white flex flex-col justify-between">
      <div>
        {/* Navigation Bar */}
        <Navbar onOpenEnquiry={() => openEnquiry()} />

        {/* Hero Section */}
        <section className="relative bg-gradient-to-b from-[#eaf3fd] via-[#f1f7fe] to-slate-50 pt-8 pb-14 sm:pb-20 overflow-hidden border-b border-slate-200">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(29,78,216,0.08),transparent_50%)] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumb Navigation */}
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-6">
              <Link href="/" className="hover:text-[#1d4ed8] transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#0c3974] font-bold">Demo Classes</span>
            </div>

            <div className="text-center max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 border border-blue-200 text-[#0c3974] text-xs font-extrabold uppercase tracking-widest shadow-2xs">
                <Video className="w-3.5 h-3.5 text-red-600" />
                <span>Free Video Lecture Series</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0e2a47] tracking-tight leading-[1.12]">
                BISWAS Demo Classes
              </h1>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
                Experience our concept-oriented teaching methodology, in-depth problem solving, and
                strategic exam preparation directly from expert Chartered Accountants &amp; Cost
                Accountants.
              </p>
            </div>
          </div>
        </section>

        {/* Video Lectures Gallery Section */}
        <section className="py-10 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            {/* Filter Pills & Search Bar */}
            <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Category Pills */}
              <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                <button
                  onClick={() => setSelectedCourse('all')}
                  className={`px-4 py-2 rounded-2xl text-xs font-extrabold transition-all cursor-pointer ${
                    selectedCourse === 'all'
                      ? 'bg-[#0c3974] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  All Lectures ({classes.length})
                </button>
                <button
                  onClick={() => setSelectedCourse('ca')}
                  className={`px-4 py-2 rounded-2xl text-xs font-extrabold transition-all cursor-pointer ${
                    selectedCourse === 'ca'
                      ? 'bg-[#0c3974] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  CA Classes
                </button>
                <button
                  onClick={() => setSelectedCourse('cma')}
                  className={`px-4 py-2 rounded-2xl text-xs font-extrabold transition-all cursor-pointer ${
                    selectedCourse === 'cma'
                      ? 'bg-[#0c3974] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  CMA Classes
                </button>
                <button
                  onClick={() => setSelectedCourse('integrated')}
                  className={`px-4 py-2 rounded-2xl text-xs font-extrabold transition-all cursor-pointer ${
                    selectedCourse === 'integrated'
                      ? 'bg-[#0c3974] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Integrated Programmes
                </button>
              </div>

              {/* Search Bar */}
              <div className="relative w-full md:w-80">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by topic, subject, or faculty..."
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              </div>
            </div>

            {/* Video Cards Grid */}
            {loading ? (
              <div className="py-20 text-center text-slate-400 font-medium">
                Loading demo class videos...
              </div>
            ) : filteredClasses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {filteredClasses.map((item) => {
                  const ytId = extractYoutubeId(item.video_url);

                  return (
                    <div
                      key={item.id}
                      onClick={() => setActiveVideo(item)}
                      className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
                    >
                      <div>
                        {/* 16:9 Thumbnail Header */}
                        <div className="relative aspect-video bg-slate-900 overflow-hidden">
                          <img
                            src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
                            alt={item.title}
                            className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                          />

                          {/* Play Button Overlay */}
                          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                            <div className="w-14 h-14 rounded-full bg-[#0c3974]/95 group-hover:bg-[#1d4ed8] text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-all duration-200">
                              <Play className="w-6 h-6 fill-current ml-0.5" />
                            </div>
                          </div>

                          {/* Top Badges */}
                          <div className="absolute top-3 left-3 flex items-center gap-1.5">
                            <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-white/95 text-[#0c3974] shadow-xs">
                              {item.course}
                            </span>
                            {item.subject && (
                              <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-slate-900/80 text-white backdrop-blur-xs">
                                {item.subject}
                              </span>
                            )}
                          </div>

                          {/* Duration Badge */}
                          {item.duration && (
                            <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span>{item.duration}</span>
                            </div>
                          )}
                        </div>

                        {/* Card Body */}
                        <div className="p-6 space-y-2.5">
                          <h3 className="text-lg font-extrabold text-[#0e2a47] group-hover:text-[#1d4ed8] transition-colors line-clamp-2 leading-snug">
                            {item.title}
                          </h3>

                          {item.faculty_name && (
                            <p className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                              <User className="w-3.5 h-3.5 text-[#1d4ed8]" />
                              <span>{item.faculty_name}</span>
                            </p>
                          )}

                          {item.description && (
                            <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed pt-1">
                              {item.description}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Card Footer Button */}
                      <div className="p-6 pt-0">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1d4ed8] group-hover:text-[#0c3974] transition-colors group-hover:translate-x-1 duration-200">
                          Watch Free Lecture <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-16 px-4 bg-white rounded-3xl border border-dashed border-slate-300 text-center max-w-lg mx-auto space-y-3">
                <Video className="w-12 h-12 text-slate-300 mx-auto" />
                <h3 className="text-base font-bold text-slate-800">
                  {searchQuery || selectedCourse !== 'all'
                    ? 'No demo classes found matching your filters'
                    : 'Stay tuned for upcoming demo classes!'}
                </h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                  Our faculty regularly records topic walkthroughs and exam revision sessions. You
                  can also request a free live trial class.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => openEnquiry()}
                    className="inline-flex items-center gap-1.5 bg-[#0c3974] hover:bg-[#08264d] text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-md transition-all cursor-pointer"
                  >
                    Request Free Live Trial <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Why Biswas Demo Lectures Banner */}
        <section className="py-12 bg-white border-t border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#1d4ed8] flex items-center justify-center font-bold mx-auto md:mx-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h4 className="text-base font-extrabold text-[#0e2a47]">Taught by Rank Holders</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Every class is conducted by experienced practicing Chartered Accountants and ICMAI All India Rankers.
                </p>
              </div>

              <div className="space-y-2">
                <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold mx-auto md:mx-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h4 className="text-base font-extrabold text-[#0e2a47]">Concept-First Approach</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  No rote memorization. Master underlying principles of accounting, taxation, law, and corporate finance.
                </p>
              </div>

              <div className="space-y-2">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold mx-auto md:mx-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h4 className="text-base font-extrabold text-[#0e2a47]">Highest Pass Percentage</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Biswas consistently achieves the top passing percentage in Kerala for CA and CMA exams.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Enrollment Call-To-Action Banner */}
        <section className="py-14 sm:py-20 bg-gradient-to-br from-[#0c3974] to-[#081d33] text-white">
          <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold uppercase tracking-wider">
              Admissions Open 2026
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Ready to Join Biswas Institute?
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
              Book a 1-on-1 counseling session with our academic advisors or reserve your seat for
              the upcoming CA &amp; CMA batches.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => openEnquiry()}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-6 py-3.5 rounded-full border border-white/20 transition-all cursor-pointer shadow-xs"
              >
                Apply Online &amp; Enquire Now <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-6 py-3.5 rounded-full border border-white/20 transition-all"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <Footer />

      {/* Video Player Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/10 animate-in fade-in zoom-in-95 duration-200">
            {/* Close Button */}
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Video Player */}
            <div className="aspect-video w-full bg-black">
              <iframe
                className="w-full h-full border-0"
                src={`https://www.youtube.com/embed/${extractYoutubeId(activeVideo.video_url)}?autoplay=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Video Info Footer Bar */}
            <div className="p-4 sm:p-5 bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md inline-block mb-1">
                  {activeVideo.course} {activeVideo.subject ? `• ${activeVideo.subject}` : ''}
                </span>
                <h3 className="text-base font-extrabold text-white">{activeVideo.title}</h3>
                {activeVideo.faculty_name && (
                  <p className="text-xs text-slate-400">Faculty: {activeVideo.faculty_name}</p>
                )}
              </div>

              <button
                onClick={() => {
                  const courseTitle = `${activeVideo.course} (${activeVideo.title})`;
                  setActiveVideo(null);
                  openEnquiry(courseTitle);
                }}
                className="inline-flex items-center justify-center gap-1.5 bg-[#1d4ed8] hover:bg-blue-600 text-white font-bold text-xs px-5 py-2.5 rounded-full shrink-0 shadow-md cursor-pointer"
              >
                Enquire for this Subject <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Enquiry Form Modal */}
      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        preselectedCourse={preselectedCourse}
      />
    </div>
  );
}
