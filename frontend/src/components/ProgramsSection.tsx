'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, GraduationCap, BarChart3, BookOpen, Check, X } from 'lucide-react';
import { Course } from '@/lib/api';

interface ProgramsSectionProps {
  courses?: Course[];
  onEnquireClick: (courseTitle?: string) => void;
}

const defaultCourses: Partial<Course>[] = [
  {
    id: 1,
    title: 'CA',
    subtitle: 'Chartered Accountancy',
    short_description: 'Build a strong foundation and become a future-ready CA with expert guidance.',
    full_description: 'Comprehensive coaching for CA Foundation, Intermediate, and Final exams. Our expert faculty provides rigorous problem-solving sessions, regular mock tests, personalized feedback, and strategic career mentorship.',
    duration: '3 - 5 Years',
    features: ['Foundation, Inter & Final modules', 'Daily practice problem sets', 'One-on-one doubt resolution', 'Mock exam series with evaluation'],
    badge: 'Top Rated',
    icon: 'GraduationCap',
  },
  {
    id: 2,
    title: 'CMA',
    subtitle: 'Cost & Management Accounting',
    short_description: 'Gain in-depth knowledge in management accounting and build a rewarding career.',
    full_description: 'End-to-end CMA guidance tailored to master cost accounting principles, financial management, corporate reporting, and strategic decision making. Includes practical case study workshops.',
    duration: '3 Years',
    features: ['Strategic Cost Management', 'Corporate Financial Reporting', 'Case Study Based Learning', 'Exam-oriented study notes'],
    badge: 'Popular',
    icon: 'BarChart3',
  },
  {
    id: 3,
    title: 'Integrated Programmes',
    subtitle: 'CA + B.Com & CMA + B.Com',
    short_description: 'Dual-qualification integrated programs combining university B.Com degree with CA or CMA professional coaching.',
    full_description: 'Integrated degree coaching combined with professional skill development in CA/CMA preparation, Tally, GST, Income Tax return filing, and corporate accounting fundamentals.',
    duration: '',
    features: ['CA + B.Com & CMA + B.Com', 'University Degree & Professional Coaching', 'Practical GST & Tally Training', 'High Placement Support'],
    badge: 'Integrated Degree',
    icon: 'BookOpen',
  },
];

const courseImages = [
  '/images/ca_student.webp',
  '/images/cma_student.webp',
  '/images/bcom_student.webp',
];

export default function ProgramsSection({ courses, onEnquireClick }: ProgramsSectionProps) {
  const displayCourses = (courses && courses.length > 0 ? courses : (defaultCourses as Course[])).filter(
    (c) =>
      c.slug !== 'cs-company-secretary' &&
      c.title !== 'CS Course' &&
      !c.title?.toLowerCase().startsWith('cs ') &&
      c.slug !== 'cma-cat-certificate-in-accounting-technicians' &&
      !c.slug?.toLowerCase().includes('cma-cat') &&
      c.title !== 'CMA CAT' &&
      !c.title?.toLowerCase().includes('cma cat')
  );
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const isCaCourse = (c: Partial<Course>) => {
    const t = (c.title || '').toLowerCase();
    const s = (c.slug || '').toLowerCase();
    return (t.includes('ca') && !t.includes('cma') && !t.includes('b.com')) || s.includes('ca-chartered') || s === 'ca';
  };

  const isCmaCourse = (c: Partial<Course>) => {
    const t = (c.title || '').toLowerCase();
    const s = (c.slug || '').toLowerCase();
    return (t.includes('cma') && !t.includes('b.com')) || s.includes('cma-cost') || s === 'cma';
  };

  const isIntegratedCourse = (c: Partial<Course>) => {
    const t = (c.title || '').toLowerCase();
    const s = (c.slug || '').toLowerCase();
    return t.includes('integrated') || t.includes('b.com') || s.includes('bcom') || s.includes('integrated');
  };

  const getCourseIcon = (iconName?: string) => {
    switch (iconName) {
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6 text-[#1d4ed8]" />;
      case 'BarChart3':
        return <BarChart3 className="w-6 h-6 text-[#1d4ed8]" />;
      case 'BookOpen':
        return <BookOpen className="w-6 h-6 text-[#1d4ed8]" />;
      default:
        return <GraduationCap className="w-6 h-6 text-[#1d4ed8]" />;
    }
  };

  return (
    <section id="courses" className="pt-10 pb-12 lg:pt-14 lg:pb-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#1d4ed8]">
              OUR PROGRAMS
            </span>
            <h2 className="font-roboto text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0e2a47] tracking-tight mt-1">
              Explore Your Path
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1 max-w-xl">
              Choose from our wide range of professional courses in Finance, Accounting and Commerce.
            </p>
          </div>

          {/*  <a
            href="#courses"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1d4ed8] hover:text-[#0e2a47] transition-colors"
          >
            View All Courses <ArrowRight className="w-4 h-4" />
          </a> */}
        </div>

        {/* Cards Layout */}
        <div className={`grid grid-cols-1 ${displayCourses.length >= 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'} gap-6 lg:gap-8`}>
          {displayCourses.map((course, idx) => {
            const isCa = isCaCourse(course);
            const isCma = isCmaCourse(course);
            const href = isCa ? '/ca-courses' : isCma ? '/cma-courses' : null;

            const cardContent = (
              <>
                <div>
                  {/* Image Banner Wrapper */}
                  <div className="relative">
                    <div className="h-48 sm:h-56 w-full overflow-hidden rounded-t-3xl bg-slate-100">
                      <img
                        src={courseImages[idx % courseImages.length]}
                        alt={course.title}
                        width={640}
                        height={360}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Floating Circular Icon Badge at Bottom-Left of Image */}
                    <div className="absolute -bottom-6 left-6 w-12 h-12 rounded-2xl bg-white shadow-md border border-slate-200/90 flex items-center justify-center z-20">
                      {getCourseIcon(course.icon)}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 pt-9 space-y-2">
                    <h3 className="text-2xl font-extrabold text-[#0e2a47] line-clamp-1 group-hover:text-[#1d4ed8] transition-colors">
                      {course.title}
                    </h3>

                    <p className="text-xs font-semibold text-[#1d4ed8] line-clamp-1">
                      {course.subtitle || course.category}
                    </p>

                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                      {course.short_description}
                    </p>
                  </div>
                </div>

                {/* Action Link Footer */}
                <div className="p-6 pt-0">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1d4ed8] group-hover:text-[#0e2a47] transition-colors group-hover:translate-x-1 duration-200">
                    Know More <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </>
            );

            const cardClasses =
              "bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-card-hover hover:border-blue-300 hover:shadow-lg transition-all group flex flex-col justify-between h-full cursor-pointer text-left";

            if (href) {
              return (
                <Link
                  key={course.id || idx}
                  href={href}
                  className={cardClasses}
                >
                  {cardContent}
                </Link>
              );
            }

            return (
              <div
                key={course.id || idx}
                onClick={() => setSelectedCourse(course)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedCourse(course);
                  }
                }}
                className={cardClasses}
              >
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>

      {/* Course Detail Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedCourse(null)}
              className="absolute top-4 sm:top-6 right-4 sm:right-6 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4 pr-8">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0">
                {getCourseIcon(selectedCourse.icon)}
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0e2a47]">
                  {selectedCourse.title}
                </h3>
                <p className="text-xs font-semibold text-[#1d4ed8]">
                  {selectedCourse.subtitle}
                  {selectedCourse.duration && !isIntegratedCourse(selectedCourse) ? ` (${selectedCourse.duration})` : ''}
                </p>
              </div>
            </div>

            <p className="text-slate-700 text-xs sm:text-sm leading-relaxed mb-6">
              {selectedCourse.full_description || selectedCourse.short_description}
            </p>

            {/* If Integrated Programmes: List CA + B.Com & CMA + B.Com with their own Know More buttons */}
            {isIntegratedCourse(selectedCourse) ? (
              <div className="space-y-3.5 mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Select Integrated Stream:
                </h4>

                {/* CA + B.Com Card */}
                <Link
                  href="/ca-bcom-coaching"
                  onClick={() => setSelectedCourse(null)}
                  className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-blue-50/60 to-slate-50 border border-blue-100/80 shadow-2xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 group cursor-pointer block"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-[#1d4ed8] px-2 py-0.5 rounded-md">
                        Dual Programme
                      </span>
                    </div>
                    <h5 className="text-base sm:text-lg font-extrabold text-[#0e2a47] group-hover:text-[#1d4ed8] transition-colors">
                      CA + B.Com
                    </h5>
                    <p className="text-xs text-slate-600 max-w-sm leading-relaxed">
                      Rigorous CA Foundation & Intermediate coaching alongside an accredited university B.Com degree.
                    </p>
                  </div>

                  <span className="shrink-0 inline-flex items-center gap-1.5 bg-[#0e2a47] group-hover:bg-[#1d4ed8] text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-xs transition-all group-hover:translate-x-0.5">
                    Know More <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>

                {/* CMA + B.Com Card */}
                <Link
                  href="/cma-bcom-coaching"
                  onClick={() => setSelectedCourse(null)}
                  className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-blue-50/60 to-slate-50 border border-blue-100/80 shadow-2xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 group cursor-pointer block"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2 py-0.5 rounded-md">
                        Dual Programme
                      </span>
                    </div>
                    <h5 className="text-base sm:text-lg font-extrabold text-[#0e2a47] group-hover:text-[#1d4ed8] transition-colors">
                      CMA + B.Com
                    </h5>
                    <p className="text-xs text-slate-600 max-w-sm leading-relaxed">
                      Official ICMAI study center CMA preparation combined with university B.Com, GST & Tally.
                    </p>
                  </div>

                  <span className="shrink-0 inline-flex items-center gap-1.5 bg-[#0e2a47] group-hover:bg-[#1d4ed8] text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-xs transition-all group-hover:translate-x-0.5">
                    Know More <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </div>
            ) : (
              selectedCourse.features && selectedCourse.features.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-xs font-bold text-[#0e2a47] mb-2">Key Highlights:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedCourse.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                        <Check className="w-3.5 h-3.5 text-[#1d4ed8] shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )
            )}

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => {
                  const title = selectedCourse.title;
                  setSelectedCourse(null);
                  onEnquireClick(title);
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0c3974] hover:bg-[#08264d] text-white font-bold text-xs px-6 py-3 rounded-full shadow-md transition-all cursor-pointer"
              >
                Enquire for {selectedCourse.title} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
