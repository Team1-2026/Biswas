'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface WhyBiswasSectionProps {
  onStoryClick?: () => void;
}

export default function WhyBiswasSection({ onStoryClick }: WhyBiswasSectionProps) {
  const features = [
    {
      title: 'Experienced Faculty',
      icon: (
        <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      title: 'Personalised Attention',
      icon: (
        <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
    },
    {
      title: 'Proven Results',
      icon: (
        <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      ),
    },
    {
      title: 'Student Focused',
      icon: (
        <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      ),
    },
  ];

  return (
    <section id="why-biswas" className="py-8 sm:py-12 lg:py-16 bg-blue-50/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-row items-center justify-between gap-3 sm:gap-8 lg:gap-12">
          
          {/* Column 1: Left Text & Header */}
          <div className="w-[44%] sm:w-[42%] lg:w-[40%] shrink-0 space-y-2 sm:space-y-4 lg:space-y-6">
            <div>
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#1d4ed8]">
                WHY CHOOSE BISWAS?
              </span>
              <h2 className="font-roboto text-lg sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#0e2a47] tracking-tight mt-1 sm:mt-2 leading-[1.15]">
                Experience <br />
                the difference.
              </h2>
              <p className="text-slate-600 text-[10px] sm:text-xs md:text-sm mt-1.5 sm:mt-4 leading-relaxed max-w-sm line-clamp-3 sm:line-clamp-none">
                A supportive learning environment, expert faculty and a clear path to your goals.
              </p>

              <Link
                href="/about-us"
                className="inline-flex items-center gap-1.5 sm:gap-2 bg-[#0e2a47] hover:bg-[#081a2e] text-white font-bold text-[10px] sm:text-xs px-3 py-1.5 sm:px-6 sm:py-3 rounded-full shadow-md mt-2.5 sm:mt-6 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                Our Story <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
              </Link>
            </div>
          </div>

          {/* Column 2: 2x2 Feature Boxes (2 rows) */}
          <div className="w-[56%] sm:w-[58%] lg:w-[60%] grid grid-cols-2 gap-2 sm:gap-4 lg:gap-5">
            {features.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl sm:rounded-2xl p-2.5 sm:p-5 lg:p-6 border border-slate-100 shadow-xs hover:shadow-md transition-all flex flex-col items-center justify-center text-center gap-1.5 sm:gap-3 min-h-[85px] sm:min-h-[130px] lg:min-h-[150px] group"
              >
                <div className="w-7 h-7 sm:w-11 sm:h-11 lg:w-13 lg:h-13 rounded-lg sm:rounded-2xl bg-blue-50/80 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <div className="w-3.5 h-3.5 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-[#1d4ed8] flex items-center justify-center">
                    {item.icon}
                  </div>
                </div>
                <span className="text-[10px] sm:text-xs md:text-sm font-bold text-[#0e2a47] leading-tight">
                  {item.title}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
