'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  FileText,
  Landmark,
  BarChart3,
  BookOpen,
  Monitor,
  Info,
  ArrowRight,
  Phone,
  Mail,
  MessageSquare,
  MessageCircle,
} from 'lucide-react';
import { IgnouLogo, UniversityBuildingIcon } from '@/components/UniversityLogos';

interface CaCourseOverviewSectionProps {
  onOpenEnquiry?: (courseName?: string) => void;
}

export default function CaCourseOverviewSection({ onOpenEnquiry }: CaCourseOverviewSectionProps) {
  // Active table view per level: 'eligibility' | 'registration'
  const [foundationView, setFoundationView] = useState<'eligibility' | 'registration'>('eligibility');
  const [interView, setInterView] = useState<'eligibility' | 'registration'>('eligibility');
  const [finalView, setFinalView] = useState<'eligibility' | 'registration'>('eligibility');

  // Active level tab selection for quick navigation/highlighting
  const [activeTab, setActiveTab] = useState<'foundation' | 'intermediate' | 'final'>('foundation');

  const scrollToLevel = (level: 'foundation' | 'intermediate' | 'final') => {
    setActiveTab(level);
    if (level === 'foundation') setFoundationView('eligibility');
    if (level === 'intermediate') setInterView('eligibility');
    if (level === 'final') setFinalView('eligibility');
    const element = document.getElementById(`ca-${level}-card`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section className="py-12 bg-slate-50/50 text-slate-800 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* LEFT COLUMN */}
          <div className="lg:col-span-6 space-y-10">

            {/* 1. About the CA Course */}
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0c3974] tracking-tight">
                About the CA Course
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Chartered Accountancy (CA) is a professional course in finance, tax, accounting, and auditing offered by the Institute of Chartered Accountants of India (ICAI).
              </p>

              {/* 4 Feature Cards (2x2 Grid - Center Aligned) */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs flex flex-col items-center text-center justify-between space-y-3 hover:border-[#1d4ed8]/40 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-[#1d4ed8] shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">3 Levels</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Foundation, Intermediate and Final</p>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs flex flex-col items-center text-center justify-between space-y-3 hover:border-[#1d4ed8]/40 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-[#1d4ed8] shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">16 Papers</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Across all sections</p>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs flex flex-col items-center text-center justify-between space-y-3 hover:border-[#1d4ed8]/40 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-[#1d4ed8] shrink-0">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">ICAI</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Regulated by a premier professional body</p>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs flex flex-col items-center text-center justify-between space-y-3 hover:border-[#1d4ed8]/40 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-[#1d4ed8] shrink-0">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="4" y="14" width="3" height="6" rx="0.5" />
                      <rect x="10" y="10" width="3" height="10" rx="0.5" />
                      <rect x="16" y="6" width="3" height="14" rx="0.5" />
                      <path d="M3 11l16-8" />
                    </svg>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">Bright Career Opportunities</h4>
                    <p className="text-xs text-slate-500 mt-0.5">In finance, tax, audit and more</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. CA + B.Com */}
            <div className="space-y-4 pt-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0c3974] tracking-tight">
                    CA + B.Com
                  </h2>
                  <p className="text-slate-600 text-sm leading-relaxed mt-1">
                    Pursue your CA studies while completing your B.Com degree through distance learning.
                  </p>
                </div>
                <Link
                  href="/ca-bcom"
                  className="inline-flex items-center gap-2 bg-[#1d4ed8] hover:bg-[#0c3974] text-white text-xs font-extrabold px-4 py-2.5 rounded-xl shadow-xs transition-all shrink-0 self-start sm:self-auto cursor-pointer active:scale-95 group"
                >
                  <span>Know More</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Vertical Feature List */}
              <div className="space-y-3">
                <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#1d4ed8] shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm">CA Coaching</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Structured coaching for your CA journey.</p>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#1d4ed8] shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm">B.Com Degree</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Pursue alongside your CA studies through distance learning.</p>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#1d4ed8] shrink-0">
                    <Monitor className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm">Distance Mode</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Through IGNOU and other open universities.</p>
                  </div>
                </div>
              </div>

              {/* Disclaimer Info Callout Box */}
              <div className="bg-[#f0f4f9] border border-slate-200/80 rounded-xl p-3.5 flex items-start gap-3 text-xs text-slate-600">
                <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                <span>
                  We provide coaching and academic support. The B.Com degree is awarded by the respective university.
                </span>
              </div>

              {/* Partner Universities Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between shadow-2xs hover:border-[#1d4ed8]/40 transition-all group cursor-pointer" onClick={() => onOpenEnquiry && onOpenEnquiry('IGNOU B.Com Support')}>
                  <div className="flex items-center gap-4 sm:gap-6">
                    <IgnouLogo />
                    <span className="font-bold text-slate-800 text-xs sm:text-sm">IGNOU</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#1d4ed8] group-hover:translate-x-1 transition-all" />
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between shadow-2xs hover:border-[#1d4ed8]/40 transition-all group cursor-pointer" onClick={() => onOpenEnquiry && onOpenEnquiry('Open University B.Com Support')}>
                  <div className="flex items-center gap-3">
                    <UniversityBuildingIcon className="w-9 h-9 shrink-0" />
                    <span className="font-bold text-slate-800 text-xs sm:text-sm">Other Open Universities</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#1d4ed8] group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </div>

            {/* Have Questions? Card */}
            <div className="bg-slate-100/70 rounded-2xl p-6 border border-slate-200/80 flex items-center justify-between gap-4">
              <div>
                <h4 className="text-xl font-extrabold text-[#0c3974]">Have Questions?</h4>
                <p className="text-xs text-slate-500 mt-1">Our team is here to help you.</p>
                <a
                  href="https://wa.me/919447125370"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 bg-[#0c3974] hover:bg-blue-900 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-xs transition-all cursor-pointer"
                >
                  Talk to Us <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="w-14 h-14 rounded-full bg-white border border-slate-200 text-[#0c3974] flex items-center justify-center shrink-0 shadow-xs">
                <MessageSquare className="w-7 h-7" />
              </div>
            </div>



          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-6 space-y-8">

            {/* CA Courses Header & Tabs */}
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0c3974] tracking-tight">
                CA Courses
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Explore our structured programmes for CA Foundation, Intermediate and Final.
              </p>

              {/* Navigation Tabs - Single Row */}
              <div className="bg-slate-100/80 p-1.5 rounded-xl border border-slate-200/80 flex flex-row items-center space-x-1 text-[11px] sm:text-xs md:text-sm font-bold overflow-x-auto scrollbar-none flex-nowrap">
                <button
                  onClick={() => scrollToLevel('foundation')}
                  className={`flex-1 py-2 sm:py-2.5 px-2 sm:px-3 rounded-lg text-center whitespace-nowrap shrink-0 transition-all ${
                    activeTab === 'foundation'
                      ? 'bg-white text-[#0c3974] shadow-xs font-extrabold border-b-2 border-[#1d4ed8]'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                  }`}
                >
                  CA Foundation
                </button>
                <button
                  onClick={() => scrollToLevel('intermediate')}
                  className={`flex-1 py-2 sm:py-2.5 px-2 sm:px-3 rounded-lg text-center whitespace-nowrap shrink-0 transition-all ${
                    activeTab === 'intermediate'
                      ? 'bg-white text-[#0c3974] shadow-xs font-extrabold border-b-2 border-[#1d4ed8]'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                  }`}
                >
                  CA Intermediate
                </button>
                <button
                  onClick={() => scrollToLevel('final')}
                  className={`flex-1 py-2 sm:py-2.5 px-2 sm:px-3 rounded-lg text-center whitespace-nowrap shrink-0 transition-all ${
                    activeTab === 'final'
                      ? 'bg-white text-[#0c3974] shadow-xs font-extrabold border-b-2 border-[#1d4ed8]'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                  }`}
                >
                  CA Final
                </button>
              </div>
            </div>


            {/* 1. CA Foundation Card */}
            <div id="ca-foundation-card" className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 space-y-5">
              <div>
                <h3 className="text-2xl font-extrabold text-[#0c3974]">CA Foundation</h3>
                <p className="text-xs text-slate-500 mt-1">
                  The first step towards a rewarding career in Chartered Accountancy.
                </p>
              </div>

              {/* Toggles */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setFoundationView('eligibility')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    foundationView === 'eligibility'
                      ? 'bg-[#0c3974] text-white shadow-xs'
                      : 'bg-white text-[#0c3974] border border-[#0c3974]/30 hover:bg-slate-50'
                  }`}
                >
                  Eligibility Criteria
                </button>
                <button
                  onClick={() => setFoundationView('registration')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    foundationView === 'registration'
                      ? 'bg-[#0c3974] text-white shadow-xs'
                      : 'bg-white text-[#0c3974] border border-[#0c3974]/30 hover:bg-slate-50'
                  }`}
                >
                  Registration Details
                </button>
              </div>

              {/* Table */}
              <div className="overflow-hidden rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#0c3974] text-white font-bold text-xs">
                    <tr>
                      <th className="px-4 py-3 w-5/12 border-r border-blue-900/30">
                        {foundationView === 'eligibility' ? 'Criteria' : 'Detail'}
                      </th>
                      <th className="px-4 py-3 w-7/12">
                        {foundationView === 'eligibility' ? 'Features' : 'Information'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700 bg-white">
                    {foundationView === 'eligibility' ? (
                      <>
                        <tr className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-semibold text-slate-800 border-r border-slate-100">
                            Educational qualification
                          </td>
                          <td className="px-4 py-3">Class 12th or equivalent</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-semibold text-slate-800 border-r border-slate-100">
                            Marks required
                          </td>
                          <td className="px-4 py-3">No minimum mark requirement</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-semibold text-slate-800 border-r border-slate-100">
                            Registration deadline
                          </td>
                          <td className="px-4 py-3">Register in ICAI at least 4 months before the exam.</td>
                        </tr>
                      </>
                    ) : (
                      <>
                        <tr className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-semibold text-slate-800 border-r border-slate-100">
                            ICAI Registration Portal
                          </td>
                          <td className="px-4 py-3">Online via ICAI Self Service Portal (SSP)</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-semibold text-slate-800 border-r border-slate-100">
                            ICAI Registration Fee
                          </td>
                          <td className="px-4 py-3">₹9,000 (excluding exam fee)</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-semibold text-slate-800 border-r border-slate-100">
                            Validity of Registration
                          </td>
                          <td className="px-4 py-3">3 Years (Re-validation option available)</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-semibold text-slate-800 border-r border-slate-100">
                            Exam Frequency
                          </td>
                          <td className="px-4 py-3">3 Times a year (May/June, September, January)</td>
                        </tr>
                      </>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 2. CA Intermediate Card */}
            <div id="ca-intermediate-card" className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 space-y-5">
              <div>
                <h3 className="text-2xl font-extrabold text-[#0c3974]">CA Intermediate</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Build on your foundation and develop advanced knowledge across core subjects.
                </p>
              </div>

              {/* Toggles */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setInterView('eligibility')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    interView === 'eligibility'
                      ? 'bg-[#0c3974] text-white shadow-xs'
                      : 'bg-white text-[#0c3974] border border-[#0c3974]/30 hover:bg-slate-50'
                  }`}
                >
                  Eligibility Criteria
                </button>
                <button
                  onClick={() => setInterView('registration')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    interView === 'registration'
                      ? 'bg-[#0c3974] text-white shadow-xs'
                      : 'bg-white text-[#0c3974] border border-[#0c3974]/30 hover:bg-slate-50'
                  }`}
                >
                  Registration Details
                </button>
              </div>

              {/* Table */}
              <div className="overflow-hidden rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#0c3974] text-white font-bold text-xs">
                    <tr>
                      <th className="px-4 py-3 w-5/12 border-r border-blue-900/30">
                        {interView === 'eligibility' ? 'Criteria' : 'Detail'}
                      </th>
                      <th className="px-4 py-3 w-7/12">
                        {interView === 'eligibility' ? 'Features' : 'Information'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700 bg-white">
                    {interView === 'eligibility' ? (
                      <>
                        <tr className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-semibold text-slate-800 border-r border-slate-100">
                            Educational qualification
                          </td>
                          <td className="px-4 py-3">Pass CA Foundation or equivalent</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-semibold text-slate-800 border-r border-slate-100">
                            Marks required
                          </td>
                          <td className="px-4 py-3">No minimum mark requirement</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-semibold text-slate-800 border-r border-slate-100">
                            Registration deadline
                          </td>
                          <td className="px-4 py-3">Register in ICAI as per the applicable dates.</td>
                        </tr>
                      </>
                    ) : (
                      <>
                        <tr className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-semibold text-slate-800 border-r border-slate-100">
                            Direct Entry Route
                          </td>
                          <td className="px-4 py-3">Graduates with 55%+ (Commerce) or 60%+ (Non-Commerce)</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-semibold text-slate-800 border-r border-slate-100">
                            ICAI Registration Fee
                          </td>
                          <td className="px-4 py-3">₹18,000 (Both Groups) / ₹13,000 (Single Group)</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-semibold text-slate-800 border-r border-slate-100">
                            Validity of Registration
                          </td>
                          <td className="px-4 py-3">5 Years</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-semibold text-slate-800 border-r border-slate-100">
                            Study Period
                          </td>
                          <td className="px-4 py-3">8 months mandatory study period before exam</td>
                        </tr>
                      </>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 3. CA Final Card */}
            <div id="ca-final-card" className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 space-y-5">
              <div>
                <h3 className="text-2xl font-extrabold text-[#0c3974]">CA Final</h3>
                <p className="text-xs text-slate-500 mt-1">
                  The final step towards becoming a Chartered Accountant.
                </p>
              </div>

              {/* Toggles */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setFinalView('eligibility')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    finalView === 'eligibility'
                      ? 'bg-[#0c3974] text-white shadow-xs'
                      : 'bg-white text-[#0c3974] border border-[#0c3974]/30 hover:bg-slate-50'
                  }`}
                >
                  Eligibility Criteria
                </button>
                <button
                  onClick={() => setFinalView('registration')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    finalView === 'registration'
                      ? 'bg-[#0c3974] text-white shadow-xs'
                      : 'bg-white text-[#0c3974] border border-[#0c3974]/30 hover:bg-slate-50'
                  }`}
                >
                  Registration Details
                </button>
              </div>

              {/* Table */}
              <div className="overflow-hidden rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#0c3974] text-white font-bold text-xs">
                    <tr>
                      <th className="px-4 py-3 w-5/12 border-r border-blue-900/30">
                        {finalView === 'eligibility' ? 'Criteria' : 'Detail'}
                      </th>
                      <th className="px-4 py-3 w-7/12">
                        {finalView === 'eligibility' ? 'Features' : 'Information'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700 bg-white">
                    {finalView === 'eligibility' ? (
                      <>
                        <tr className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-semibold text-slate-800 border-r border-slate-100">
                            Educational qualification
                          </td>
                          <td className="px-4 py-3">Pass CA Intermediate or equivalent</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-semibold text-slate-800 border-r border-slate-100">
                            Marks required
                          </td>
                          <td className="px-4 py-3">No minimum mark requirement</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-semibold text-slate-800 border-r border-slate-100">
                            Registration deadline
                          </td>
                          <td className="px-4 py-3">Register in ICAI as per the applicable dates.</td>
                        </tr>
                      </>
                    ) : (
                      <>
                        <tr className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-semibold text-slate-800 border-r border-slate-100">
                            Prerequisites
                          </td>
                          <td className="px-4 py-3">Pass Both Groups of CA Intermediate & complete practical training</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-semibold text-slate-800 border-r border-slate-100">
                            ICAI Registration Fee
                          </td>
                          <td className="px-4 py-3">₹22,000 (Both Groups)</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-semibold text-slate-800 border-r border-slate-100">
                            Validity of Registration
                          </td>
                          <td className="px-4 py-3">10 Years</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-semibold text-slate-800 border-r border-slate-100">
                            Mandatory Training
                          </td>
                          <td className="px-4 py-3">Advanced ICITSS (ITT & MCS) before taking exams</td>
                        </tr>
                      </>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Biswas Education Footer Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center space-y-3 shadow-xs">
              <div className="flex items-center justify-center gap-2">
                <div className="w-7 h-7 rounded-full bg-[#0c3974] text-white font-black flex items-center justify-center text-xs">
                  B
                </div>
                <div className="text-left">
                  <span className="font-black text-sm text-[#0c3974] tracking-wider block leading-tight">
                    BISWAS EDUCATION
                  </span>
                  <span className="text-[9px] font-bold text-slate-400 tracking-widest uppercase block">
                    EDUCATION FOR A BRIGHTER TOMORROW
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>


  );
}
