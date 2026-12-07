'use client';

import React from 'react';
import { StatItem } from '@/lib/api';

interface StatsBarProps {
  stats?: StatItem[];
}

const STATIC_STATS = [
  { id: 1, key: 'years', value: '19+', label: 'Years of Excellence', icon: 'Award' },
  { id: 2, key: 'students', value: '3000+', label: 'Students Trained', icon: 'Users' },
  { id: 3, key: 'success', value: '95%', label: 'Success Rate', icon: 'Target' },
  { id: 4, key: 'courses', value: '10+', label: 'Courses & Programs', icon: 'BookOpen' },
];

export default function StatsBar({ stats }: StatsBarProps) {
  const displayStats = STATIC_STATS;

  const getIcon = (iconName?: string) => {
    switch (iconName) {
      case 'Award':
        return (
          <svg className="w-4 h-4 min-[360px]:w-5 min-[360px]:h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-[#0b4ea2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8" r="6" />
            <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
          </svg>
        );
      case 'Users':
        return (
          <svg className="w-4 h-4 min-[360px]:w-5 min-[360px]:h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-[#0b4ea2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        );
      case 'Target':
        return (
          <svg className="w-4 h-4 min-[360px]:w-5 min-[360px]:h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-[#0b4ea2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="6" />
            <circle cx="12" cy="12" r="2" />
          </svg>
        );
      case 'BookOpen':
        return (
          <svg className="w-4 h-4 min-[360px]:w-5 min-[360px]:h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-[#0b4ea2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
          </svg>
        );
      default:
        return (
          <svg className="w-4 h-4 min-[360px]:w-5 min-[360px]:h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-[#0b4ea2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8" r="6" />
            <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
          </svg>
        );
    }
  };

  const renderLabel = (label: string) => {
    if (!label) return '';
    const lower = label.toLowerCase();
    if (lower.includes('years') && lower.includes('excellence')) {
      return (
        <>
          <span className="block sm:inline">Years of </span>
          <span className="block sm:inline">Excellence</span>
        </>
      );
    }
    if (lower.includes('students') && lower.includes('trained')) {
      return (
        <>
          <span className="block sm:inline">Students </span>
          <span className="block sm:inline">Trained</span>
        </>
      );
    }
    if (lower.includes('success') && lower.includes('rate')) {
      return (
        <>
          <span className="block sm:inline">Success </span>
          <span className="block sm:inline">Rate</span>
        </>
      );
    }
    if (lower.includes('courses') && lower.includes('program')) {
      return (
        <>
          <span className="block sm:inline">Courses &amp; </span>
          <span className="block sm:inline">Programs</span>
        </>
      );
    }

    const words = label.split(' ');
    if (words.length === 2) {
      return (
        <>
          <span className="block sm:inline">{words[0]} </span>
          <span className="block sm:inline">{words[1]}</span>
        </>
      );
    }
    if (words.length === 3) {
      return (
        <>
          <span className="block sm:inline">{words[0]} {words[1]} </span>
          <span className="block sm:inline">{words[2]}</span>
        </>
      );
    }
    return label;
  };

  return (
    <section id="stats" className="relative -mt-5 sm:-mt-8 lg:-mt-10 z-20 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8" aria-label="Key Statistics">
      <h2 className="sr-only">Our Achievements & Key Statistics</h2>
      <div className="bg-white rounded-2xl sm:rounded-3xl py-3.5 px-1.5 sm:py-6 sm:px-6 md:px-8 shadow-xl shadow-slate-200/50 sm:shadow-2xl sm:shadow-slate-200/60 border border-slate-100">
        <div className="grid grid-cols-4 items-center">
          {displayStats.map((stat, idx) => (
            <div
              key={stat.id || idx}
              className="flex flex-col items-center text-center px-0.5 min-[360px]:px-1 sm:px-3 min-w-0"
            >
              {/* Icon Badge Container */}
              <div className="w-8 h-8 min-[360px]:w-9 min-[360px]:h-9 min-[400px]:w-10 min-[400px]:h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-xl sm:rounded-2xl bg-blue-50/80 border border-blue-100/60 flex items-center justify-center mb-1.5 sm:mb-2.5 shrink-0">
                {getIcon(stat.icon)}
              </div>

              {/* Counter Value */}
              <p className="text-base min-[360px]:text-lg min-[400px]:text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#0e2a47] tracking-tight whitespace-nowrap">
                {stat.value}
              </p>

              {/* Label */}
              <p className="text-[8.5px] min-[360px]:text-[9.5px] min-[400px]:text-[10.5px] sm:text-xs md:text-sm font-semibold text-slate-500 mt-0.5 sm:mt-1 leading-[1.18] sm:leading-tight text-center">
                {renderLabel(stat.label)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
