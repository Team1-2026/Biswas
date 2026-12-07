'use client';

import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Testimonial } from '@/lib/api';

interface TestimonialsBannerProps {
  testimonials?: Testimonial[];
  onExploreStories: () => void;
}

export default function TestimonialsBanner({ testimonials, onExploreStories }: TestimonialsBannerProps) {
  const avatars = [
    '/images/testimonials/student.webp',
    '/images/testimonials/student1.webp',
    '/images/testimonials/alexvarghese1.webp',
  ];

  return (
    <section className="py-5 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-50/80 rounded-3xl p-5 sm:p-7 border border-slate-200/80 flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
          
          {/* Left Quote */}
          <div className="flex items-center justify-center md:justify-start gap-3">
            <p className="text-sm sm:text-base lg:text-lg text-[#0e2a47] font-bold tracking-tight text-center md:text-left">
              &ldquo;Guiding students today, for a brighter tomorrow.&rdquo;
            </p>
          </div>

          {/* Center Badge */}
          <div className="flex items-center justify-center gap-2.5 px-6 border-y md:border-y-0 md:border-x border-slate-200 py-3 md:py-0 shrink-0 w-full md:w-auto">
            <img
              src="/images/biswas_icon_only.webp"
              alt="Biswas Institute"
              width={28}
              height={28}
              loading="lazy"
              decoding="async"
              className="h-7 w-auto object-contain"
            />
            <div className="text-left">
              <span className="text-xs font-black tracking-widest text-[#0e2a47] uppercase block leading-none">
                BISWAS INSTITUTE
              </span>
              <span className="text-[10px] font-semibold text-slate-500 block mt-1 leading-none">
                – Since 2004 –
              </span>
            </div>
          </div>

          {/* Right Avatars Stack & Button */}
          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <div className="flex -space-x-3">
              {avatars.map((url, i) => (
                <img
                  key={i}
                  src={url}
                  alt="Student Avatar"
                  width={36}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  className="w-9 h-9 rounded-full border-2 border-white object-cover shadow-2xs"
                />
              ))}
            </div>

            <button
              onClick={onExploreStories}
              className="flex items-center gap-2 group text-left bg-white md:bg-transparent p-2 sm:p-0 rounded-2xl border md:border-none border-slate-100"
            >
              <div className="flex flex-col">
                <span className="text-xs font-bold text-[#0e2a47] leading-tight">
                  Real Students.
                </span>
                <span className="text-[10px] font-semibold text-slate-500 leading-tight">
                  Real Stories. Real Success.
                </span>
              </div>
              <div className="w-7 h-7 rounded-full bg-blue-100/70 text-[#1d4ed8] flex items-center justify-center group-hover:bg-[#1d4ed8] group-hover:text-white transition-colors shrink-0">
                <ChevronRight className="w-4 h-4" />
              </div>
            </button>
          </div>

        </div>
      </div>
    </section>

  );
}
