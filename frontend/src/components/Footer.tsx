'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white py-6 sm:py-8 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          
          {/* Logo & Tagline */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <img
              src="/images/biswas_icon_only.webp"
              alt="Biswas Institute"
              width={36}
              height={36}
              loading="lazy"
              decoding="async"
              className="h-8 sm:h-9 w-auto object-contain"
            />

            <div className="flex flex-col text-left">
              <span className="text-xs sm:text-sm font-black tracking-wider text-[#0c3974] leading-none uppercase font-sans">
                BISWAS INSTITUTE
              </span>
              <span className="text-[7.5px] sm:text-[8.5px] font-extrabold tracking-widest text-slate-500 uppercase leading-none mt-0.5 sm:mt-1">
                EDUCATION FOR A BRIGHTER TOMORROW
              </span>
            </div>
          </Link>

          {/* Slogan */}
          <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-2.5 text-[9px] sm:text-[10px] font-extrabold tracking-widest text-slate-500 uppercase">
            <span>LEARN</span>
            <span className="text-slate-400">|</span>
            <span>GROW</span>
            <span className="text-slate-400">|</span>
            <span>ACHIEVE</span>
            <span className="text-slate-400">|</span>
            <span>BELONG</span>
          </div>
        </div>


        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-center text-xs text-slate-500 font-medium text-center">
          <p>© {new Date().getFullYear()} Biswas Institute. All rights reserved.</p>
        </div>
      </div>
    </footer>

  );
}
