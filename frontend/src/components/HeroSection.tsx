'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  badgeText?: string;
  title?: string;
  subtitle?: string;
  onExploreClick: () => void;
  onEnquireClick: () => void;
}

export default function HeroSection({
  badgeText = "ADMISSIONS OPEN 2026",
  title = "Build A Brighter Tomorrow.",
  subtitle = "Excellent Coaching by Chartered Accountants and Cost Accountants for CA & CMA. Authorised Study Centre of ICMAI, Kottayam Chapter.",
  onExploreClick,
  onEnquireClick,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#edf5ff] min-h-[340px] min-[380px]:min-h-[370px] sm:min-h-[420px] lg:min-h-0 pt-6 sm:pt-10 lg:pt-14 pb-8 sm:pb-14 lg:pb-24 flex items-center">

      {/* Current Campus Hero Image (Visible on ALL devices in single-row layout on right side) */}
      <div className="absolute inset-y-0 right-0 w-[50%] min-[380px]:w-[52%] sm:w-[52%] md:w-[54%] lg:w-[55%] xl:w-[58%] pointer-events-none overflow-hidden">
        <picture>
          <source media="(max-width: 1023px)" srcSet="/images/campus_hero_mobile.webp" type="image/webp" />
          <source srcSet="/images/campus_hero_hd.webp" type="image/webp" />
          <img
            src="/images/campus_hero_mobile.webp"
            alt="Biswas Institute Campus"
            width={720}
            height={480}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-[38%_center] sm:object-[65%_center]"
          />
        </picture>

        {/* Soft edge fade on the left edge to blend seamlessly with background behind text */}
        <div className="absolute inset-y-0 left-0 w-8 sm:w-16 bg-gradient-to-r from-[#edf5ff] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-6 sm:h-12 bg-gradient-to-t from-[#edf5ff] to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 z-10 w-full">
        <div className="w-[58%] min-[360px]:w-[56%] min-[400px]:w-[54%] sm:w-[52%] lg:w-[52%] xl:w-[48%] space-y-2 sm:space-y-4 lg:space-y-6">

          {/* Admissions Badge */}
          <div className="inline-flex items-center px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full border border-blue-200 bg-white/95 backdrop-blur-xs text-blue-700 text-[9px] min-[380px]:text-[10px] sm:text-xs font-bold tracking-wider uppercase shadow-2xs">
            {badgeText}
          </div>

          {/* Main Headline */}
          {/* Mobile View: Strictly 3 rows */}
          <h1 className="block lg:hidden font-roboto text-[26px] min-[360px]:text-[30px] min-[400px]:text-[34px] font-extrabold text-[#0e2a47] tracking-tight leading-[1.08]">
            <span className="whitespace-nowrap">Build</span><br />
            <span className="whitespace-nowrap">A Brighter</span><br />
            <span className="whitespace-nowrap">Tomorrow.</span>
          </h1>

          {/* Desktop View: Standard responsive formatting */}
          <h1 className="hidden lg:block font-roboto text-6xl xl:text-7xl font-extrabold text-[#0e2a47] tracking-tight leading-[1.08] whitespace-pre-line">
            {title ? (
              title.split(/(?:<br\s*\/?>|\n)/gi).map((line, idx, arr) => (
                <React.Fragment key={idx}>
                  {line}
                  {idx < arr.length - 1 && <br />}
                </React.Fragment>
              ))
            ) : (
              <>
                Build <br />
                A Brighter <br />
                Tomorrow.
              </>
            )}
          </h1>

          {/* Subtitle */}
          {/* Mobile View: Strictly 4 rows with 'Centre' guaranteed on the 3rd row */}
          <p className="block lg:hidden font-roboto text-[9px] min-[360px]:text-[10px] min-[400px]:text-[11px] text-slate-700 leading-[1.38] font-normal tracking-tight">
            <span className="whitespace-nowrap">Excellent Coaching by Chartered</span><br />
            <span className="whitespace-nowrap">Accountants and Cost Accountants</span><br />
            <span className="whitespace-nowrap">for CA &amp; CMA. Authorised Study Centre</span><br />
            <span className="whitespace-nowrap">of ICMAI, Kottayam Chapter.</span>
          </p>

          {/* Desktop View: Standard responsive paragraph */}
          <p className="hidden lg:block font-roboto text-sm lg:text-base text-slate-700 max-w-lg font-normal leading-relaxed">
            {subtitle}
          </p>

          {/* Action Buttons in single row on mobile */}
          <div className="flex flex-row items-center gap-1.5 min-[380px]:gap-2 sm:gap-4 pt-1 sm:pt-2">
            <button
              onClick={onExploreClick}
              className="inline-flex items-center justify-center gap-1 sm:gap-2 bg-[#0c3974] hover:bg-[#08264d] text-white font-bold text-[9.5px] min-[360px]:text-[10.5px] sm:text-xs lg:text-sm px-2 min-[360px]:px-3 sm:px-6 lg:px-7 py-2 sm:py-2.5 lg:py-3.5 rounded-full shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer shrink-0"
            >
              Explore Courses <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
            </button>

            <button
              onClick={onEnquireClick}
              className="inline-flex items-center justify-center gap-1 sm:gap-2 bg-white hover:bg-slate-50 text-[#0e2a47] font-bold text-[9.5px] min-[360px]:text-[10.5px] sm:text-xs lg:text-sm px-2 min-[360px]:px-3 sm:px-6 lg:px-7 py-2 sm:py-2.5 lg:py-3.5 rounded-full border border-blue-200 shadow-2xs transition-all active:scale-95 cursor-pointer shrink-0"
            >
              Make an Enquiry <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
            </button>
          </div>

          {/* Sub-tagline slogan (Strictly 1 single row in mobile view) */}
          <div className="pt-1 sm:pt-2 flex flex-nowrap items-center whitespace-nowrap gap-1 min-[360px]:gap-1.5 sm:gap-3 text-[7.5px] min-[360px]:text-[8.5px] min-[400px]:text-[9.5px] sm:text-[10px] lg:text-[11px] font-extrabold tracking-wider sm:tracking-widest text-[#0e2a47]/70 uppercase">
            <span>LEARN</span>
            <span className="text-slate-300 font-normal">|</span>
            <span>GROW</span>
            <span className="text-slate-300 font-normal">|</span>
            <span>ACHIEVE</span>
            <span className="text-slate-300 font-normal">|</span>
            <span>BELONG</span>
          </div>

        </div>
      </div>

    </section>
  );
}
