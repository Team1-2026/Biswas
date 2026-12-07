'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import EnquiryModal from '@/components/EnquiryModal';
import {
  GraduationCap,
  BookOpen,
  BarChart3,
  TrendingUp,
  ChevronRight,
  Info,
  ArrowRight,
  Globe,
  Building2,
  CheckCircle2,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';
import { IgnouLogo, UniversityBuildingIcon } from '@/components/UniversityLogos';

export default function CaBComCoachingPage() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [selectedCourseForModal, setSelectedCourseForModal] = useState('CA + B.Com Integrated');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-[#0c3974] selection:text-white">
      {/* Navigation Header */}
      <Navbar onOpenEnquiry={() => setIsEnquiryOpen(true)} />

      {/* Main Container */}
      <main className="pb-16">

        {/* HERO SECTION */}
        <section className="relative bg-gradient-to-b from-[#eaf3fd] via-[#f1f7fe] to-white pt-2 sm:pt-3 pb-8 sm:pb-12 overflow-hidden border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

            {/* Breadcrumb Navigation */}
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-2">
              <Link href="/" className="hover:text-[#1d4ed8] transition-colors">Home</Link>
              <span>&gt;</span>
              <Link href="/ca-courses" className="hover:text-[#1d4ed8] transition-colors">Courses</Link>
              <span>&gt;</span>
              <span className="text-slate-800 font-bold">CA Programmes</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start pt-1">

              {/* HERO CONTENT COLUMN */}
              <div className="lg:col-span-12 space-y-3">

                {/* Separate Logo Card Box - Responsive for Mobile & Desktop */}
                <div className="bg-white/90 backdrop-blur-md rounded-2xl sm:rounded-3xl p-3 sm:p-5 px-3.5 sm:px-6 border border-blue-100/90 shadow-xs flex items-center gap-2.5 sm:gap-4 max-w-full sm:max-w-fit mb-3">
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




                {/* Integrated Programme Pill Tag */}
                <div>
                  <span className="inline-block bg-[#dbeafe] text-[#1d4ed8] text-[10px] sm:text-[11px] font-extrabold uppercase px-3 sm:px-3.5 py-1 rounded-full border border-blue-200/80 tracking-wider shadow-2xs">
                    INTEGRATED PROGRAMME
                  </span>
                </div>

                {/* Main Heading in Classic Serif Font */}
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-roboto font-black text-[#0c3974] tracking-tight leading-none">
                  CA + B.Com
                </h1>

                {/* Sub-heading */}
                <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#0c3974] leading-snug w-full">
                  Pursue your CA journey while earning your B.Com degree.
                </h2>

                {/* Body Paragraph */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify w-full max-w-3xl">
                  Don&apos;t put your graduation on hold. With our CA + B.Com coaching, you can prepare for your CA examinations while pursuing a B.Com degree through distance learning from recognised open universities like IGNOU and others.
                </p>

                {/* CTA Button */}
                <div className="pt-1">
                  <button
                    onClick={() => {
                      setSelectedCourseForModal('CA + B.Com Integrated');
                      setIsEnquiryOpen(true);
                    }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0c3974] hover:bg-[#08264d] text-white font-extrabold text-xs sm:text-sm px-7 py-3 rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer"
                  >
                    Know More <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>


            </div>
          </div>
        </section>

        {/* THREE FEATURE CARDS CONTAINER */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 -mt-6 sm:-mt-8">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100/90 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-100">

            {/* Card 1: CA Preparation */}
            <div className="pt-4 md:pt-0 md:px-4 flex flex-col items-start space-y-3">
              <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-[#1d4ed8] shadow-xs">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-[#0c3974] text-base sm:text-lg">
                CA Preparation
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                Structured coaching and guidance for your CA journey.
              </p>
            </div>

            {/* Card 2: B.Com Support */}
            <div className="pt-6 md:pt-0 md:px-4 flex flex-col items-start space-y-3">
              <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-[#1d4ed8] shadow-xs">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-[#0c3974] text-base sm:text-lg">
                B.Com Support
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                Academic support for your distance B.Com programme (IGNOU and other universities).
              </p>
            </div>

            {/* Card 3: Integrated Learning */}
            <div className="pt-6 md:pt-0 md:px-4 flex flex-col items-start space-y-3">
              <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-[#1d4ed8] shadow-xs">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-[#0c3974] text-base sm:text-lg">
                Integrated Learning
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                A well-planned pathway to help you manage both and move closer to your goals.
              </p>
            </div>

          </div>
        </section>

        {/* SECTION: HOW IT WORKS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16">
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xs">
            {/* Section Header */}
            <div className="mb-8 sm:mb-10">
              <span className="text-[11px] sm:text-xs font-black uppercase tracking-widest text-[#1d4ed8] block mb-1.5">
                HOW IT WORKS
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-roboto font-black text-[#0c3974] tracking-tight leading-tight mb-2">
                A simple path to your goals.
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Follow a structured process to complete both programmes.
              </p>
            </div>

            {/* Steps Flow Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-10">
              {/* Step 01 */}
              <div className="flex flex-col items-start space-y-4">
                <div className="flex items-center w-full justify-between">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#e8f1fd] text-[#1d4ed8] text-lg sm:text-xl font-black flex items-center justify-center shrink-0 shadow-2xs">
                    01
                  </div>
                  {/* Connector Arrow (Desktop Only) */}
                  <div className="hidden md:flex items-center flex-1 mx-3 lg:mx-5">
                    <div className="h-[1.5px] w-full border-t-2 border-dashed border-blue-200" />
                    <div className="w-8 h-8 rounded-full bg-[#e8f1fd] text-[#1d4ed8] flex items-center justify-center shrink-0 ml-1">
                      <ArrowRight className="w-4 h-4 text-[#1d4ed8]" />
                    </div>
                  </div>
                </div>
                <div className="space-y-1.5 pt-1">
                  <h3 className="font-extrabold text-[#0c3974] text-base sm:text-lg">
                    Enrol for B.Com
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    Pursue your B.Com degree through an eligible open or distance-learning university.
                  </p>
                </div>
              </div>

              {/* Step 02 */}
              <div className="flex flex-col items-start space-y-4">
                <div className="flex items-center w-full justify-between">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#e8f1fd] text-[#1d4ed8] text-lg sm:text-xl font-black flex items-center justify-center shrink-0 shadow-2xs">
                    02
                  </div>
                  {/* Connector Arrow (Desktop Only) */}
                  <div className="hidden md:flex items-center flex-1 mx-3 lg:mx-5">
                    <div className="h-[1.5px] w-full border-t-2 border-dashed border-blue-200" />
                    <div className="w-8 h-8 rounded-full bg-[#e8f1fd] text-[#1d4ed8] flex items-center justify-center shrink-0 ml-1">
                      <ArrowRight className="w-4 h-4 text-[#1d4ed8]" />
                    </div>
                  </div>
                </div>
                <div className="space-y-1.5 pt-1">
                  <h3 className="font-extrabold text-[#0c3974] text-base sm:text-lg">
                    Prepare for CA
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    Receive structured coaching and guidance for your CA examinations.
                  </p>
                </div>
              </div>

              {/* Step 03 */}
              <div className="flex flex-col items-start space-y-4">
                <div className="flex items-center w-full justify-between">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#e8f1fd] text-[#1d4ed8] text-lg sm:text-xl font-black flex items-center justify-center shrink-0 shadow-2xs">
                    03
                  </div>
                </div>
                <div className="space-y-1.5 pt-1">
                  <h3 className="font-extrabold text-[#0c3974] text-base sm:text-lg">
                    Study Both Together
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    Follow a coordinated study plan to manage both programmes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: SUPPORTED UNIVERSITIES */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16 space-y-6">
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-1">
              SUPPORTED UNIVERSITIES
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              We provide coaching support for B.Com programmes from leading open universities.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Card 1: IGNOU */}
            <div
              onClick={() => {
                setSelectedCourseForModal('IGNOU B.Com Support');
                setIsEnquiryOpen(true);
              }}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-blue-300 transition-all flex items-center justify-between cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <IgnouLogo />
                <h4 className="font-extrabold text-[#0c3974] text-base sm:text-lg">IGNOU</h4>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-[#1d4ed8] group-hover:translate-x-1 transition-all" />
            </div>

            {/* Card 2: Other Open Universities */}
            <div
              onClick={() => {
                setSelectedCourseForModal('Open University B.Com Support');
                setIsEnquiryOpen(true);
              }}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-blue-300 transition-all flex items-center justify-between cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <UniversityBuildingIcon className="w-11 h-11 shrink-0" />
                <h4 className="font-extrabold text-[#0c3974] text-base sm:text-lg">Other Open Universities</h4>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-[#1d4ed8] group-hover:translate-x-1 transition-all" />
            </div>

          </div>

          {/* Disclaimer Callout Box */}
          <div className="flex items-start gap-3 text-xs text-slate-500 bg-white p-4 rounded-xl border border-slate-200/70 shadow-2xs">
            <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
            <p>
              <strong>Please note:</strong> The B.Com degree is awarded by the respective university. We provide coaching and academic support only.
            </p>
          </div>
        </section>

        {/* SECTION: CA COURSES */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-20">
          <div className="text-left space-y-2 mb-8">
            <span className="inline-block bg-blue-100/70 text-[#1d4ed8] text-xs font-extrabold uppercase px-3.5 py-1 rounded-full border border-blue-200/80 tracking-wider">
              CA COURSES
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0c3974]">
              Choose Your CA Path
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Explore our structured programmes for CA Foundation, Intermediate and Final.
            </p>
          </div>

          {/* Course Level Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">

            {/* Level 1: CA Foundation */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-md hover:shadow-xl transition-all flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-blue-50 text-[#1d4ed8] text-xs font-extrabold">Level 01</span>
                  <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-md">After 10+2</span>
                </div>
                <h3 className="text-xl font-black text-[#0c3974]">CA Foundation</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Entry-level examination for students aspiring to become Chartered Accountants. Covers accounting concepts, laws, and quantitative aptitude.
                </p>
                <div className="space-y-2 pt-2 border-t border-slate-100 text-xs font-semibold text-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 4 Comprehensive Papers
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Offline & Online Live Batches
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 10+ Mock Test Series Included
                  </div>
                </div>
              </div>
              <button
                onClick={() => {
                  setSelectedCourseForModal('CA Foundation');
                  setIsEnquiryOpen(true);
                }}
                className="w-full bg-[#0c3974] hover:bg-[#003b73] text-white font-extrabold text-xs py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                View Syllabus & Enroll <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Level 2: CA Intermediate */}
            <div className="bg-white rounded-3xl p-6 border-2 border-amber-400 shadow-xl transition-all flex flex-col justify-between space-y-6 relative">
              <div className="absolute -top-3 right-6 bg-[#0c3974] text-white text-[10px] font-black uppercase px-3 py-0.5 rounded-full shadow-xs">
                Most Popular
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-extrabold">Level 02</span>
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">Direct Entry / Post Foundation</span>
                </div>
                <h3 className="text-xl font-black text-[#0c3974]">CA Intermediate</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Second level of the CA course consisting of 6 papers divided into two groups, focusing on advanced auditing, corporate tax, and financial management.
                </p>
                <div className="space-y-2 pt-2 border-t border-slate-100 text-xs font-semibold text-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Both Group 1 & Group 2
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Ranker Mentoring & Guidance
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Articleship Placement Assistance
                  </div>
                </div>
              </div>
              <button
                onClick={() => {
                  setSelectedCourseForModal('CA Intermediate');
                  setIsEnquiryOpen(true);
                }}
                className="w-full bg-[#0c3974] hover:bg-[#08264d] text-white font-extrabold text-xs py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                View Syllabus & Enroll <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Level 3: CA Final */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-md hover:shadow-xl transition-all flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-blue-50 text-[#1d4ed8] text-xs font-extrabold">Level 03</span>
                  <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">Post Articleship</span>
                </div>
                <h3 className="text-xl font-black text-[#0c3974]">CA Final</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  The ultimate benchmark examination. Prepares candidates for high-level decision making, strategic reporting, taxation, and international auditing.
                </p>
                <div className="space-y-2 pt-2 border-t border-slate-100 text-xs font-semibold text-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Advanced Financial Reporting
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Direct & Indirect Tax Laws
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Exclusive Masterclass Series
                  </div>
                </div>
              </div>
              <button
                onClick={() => {
                  setSelectedCourseForModal('CA Final');
                  setIsEnquiryOpen(true);
                }}
                className="w-full bg-[#0c3974] hover:bg-[#003b73] text-white font-extrabold text-xs py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                View Syllabus & Enroll <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <Footer />

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        preselectedCourse={selectedCourseForModal}
      />
    </div>
  );
}
