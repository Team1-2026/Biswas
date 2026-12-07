import React from 'react';

export function IgnouLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 bg-[#f0f7fc] border border-[#bde0f2] px-3 py-1.5 rounded-xl shrink-0 ${className}`}>
      {/* IGNOU Shield Emblem */}
      <svg className="w-6 h-6 shrink-0 text-[#0099cd]" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Outer U-shaped vessel */}
        <path
          d="M 12 10 V 36 C 12 48, 48 48, 48 36 V 10"
          stroke="#0099cd"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
        {/* Inner Circle */}
        <circle cx="30" cy="28" r="13" stroke="#0099cd" strokeWidth="2.5" fill="none" />
        {/* Vertical Center Line in Circle */}
        <line x1="30" y1="15" x2="30" y2="41" stroke="#0099cd" strokeWidth="2" />
        {/* Inner Curves / Loops */}
        <path
          d="M 30 20 C 24 20, 24 28, 30 28 C 36 28, 36 36, 30 36"
          stroke="#0099cd"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="30" cy="24" r="1.5" fill="#0099cd" />
        <circle cx="30" cy="32" r="1.5" fill="#0099cd" />
      </svg>

      {/* Thin Vertical Line Separator */}
      <div className="w-[1px] h-6 bg-[#bde0f2] shrink-0 mx-0.5" />

      {/* IGNOU Text Stack */}
      <div className="flex flex-col justify-center leading-none font-sans">
        <span className="text-[#0099cd] font-black italic text-[13px] tracking-tight">ignou</span>
        <span className="text-slate-800 font-extrabold text-[6px] tracking-tight uppercase mt-0.5">THE PEOPLES</span>
        <span className="text-slate-800 font-extrabold text-[6px] tracking-tight uppercase leading-none">UNIVERSITY</span>
      </div>
    </div>
  );
}

export function UniversityBuildingIcon({ className = "w-5 h-5 text-[#1d4ed8]" }: { className?: string }) {
  return (
    <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-200/80 flex items-center justify-center text-[#1d4ed8] shrink-0">
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* Roof Pediment */}
        <polygon points="12 2 2 7 22 7 12 2" fill="currentColor" fillOpacity="0.15" />
        <line x1="2" y1="9" x2="22" y2="9" />
        {/* 4 Pillars */}
        <line x1="5" y1="12" x2="5" y2="18" />
        <line x1="10" y1="12" x2="10" y2="18" />
        <line x1="15" y1="12" x2="15" y2="18" />
        <line x1="20" y1="12" x2="20" y2="18" />
        {/* Base Steps */}
        <line x1="3" y1="18" x2="21" y2="18" />
        <line x1="2" y1="21" x2="22" y2="21" />
      </svg>
    </div>
  );
}
