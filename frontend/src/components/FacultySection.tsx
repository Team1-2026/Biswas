'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { Faculty, getStorageUrl } from '@/lib/api';
import { Sparkles, ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';

interface FacultySectionProps {
  faculties?: Faculty[];
  isLoading?: boolean;
}

const DEFAULT_FACULTIES: Faculty[] = [
  {
    id: 1,
    name: 'CA Ullas Parackal FCA',
    designation: 'Practicing Chartered Accountant',
    qualification: 'FCA, AIR 7 CMA Inter',
    bio: 'He secured All India 7th Rank in CMA Inter. He has been teaching the students of CA, CMA and CS for 14 Years. He is an excellent faculty for Tax, Costing, Financial Management & Accounting. He handles different papers with high level of authority.',
    image_url: '/images/faculties/faculty1.webp',
    order: 1,
  },
  {
    id: 2,
    name: 'Noble C Tresa',
    designation: 'Senior IT & Strategic Management Faculty',
    qualification: 'M.Sc., MCA., M.Phil',
    bio: 'She handles Information Technology & Strategic Management of CA & CMA in a magnificient way. She has around 13 years of teaching experience in the field of CA and CMA.',
    image_url: '/images/faculties/faculty2.webp',
    order: 2,
  },
  {
    id: 3,
    name: 'CA Shemeer FCA',
    designation: 'Practicing Chartered Accountant',
    qualification: 'FCA, AIR 19 ICWA Inter',
    bio: 'He is All India 19th Rank holder for ICWA Inter. He is an excellent faculty for Costing, Tax & Accounting.',
    image_url: '/images/faculties/faculty7.webp',
    order: 3,
  },
  {
    id: 4,
    name: 'CMA Abey M Thomas FCMA',
    designation: 'Practicing Cost Accountant',
    qualification: 'FCMA',
    bio: 'He handles Direct Taxes & Indirect Taxes very effectively. He has around 18 years of teaching experience. His practical experience in the field of Taxation helps the students much in the class.',
    image_url: '/images/faculties/faculty4.webp',
    order: 4,
  },
  {
    id: 5,
    name: 'CA Ajith Sivadas',
    designation: 'Practicing Chartered Accountant',
    qualification: 'CA',
    bio: 'He is an expert faculty for Direct Tax and Indirect Tax and an official trainer for managers in various public sector companies. He is a member of Indirect Taxation and GST Committee in various National Forums.',
    image_url: '/images/faculties/faculty3.webp',
    order: 5,
  },
  {
    id: 6,
    name: 'CMA John M Thomas FCMA',
    designation: 'Practicing Cost Accountant',
    qualification: 'FCMA',
    bio: 'He handles Advanced Cost Management & Strategic Financial Management brilliantly. He has around 18 years of teaching experience.',
    image_url: '/images/faculties/faculty5.webp',
    order: 6,
  },
  {
    id: 7,
    name: 'CA. G.Sreekumar FCA',
    designation: 'Practicing Chartered Accountant',
    qualification: 'FCA',
    bio: 'He handles Auditing in excellence. He has around 10 years of teaching experience.',
    image_url: '/images/faculties/facultyy6.webp',
    order: 7,
  },
  {
    id: 8,
    name: 'CA Shine P Joseph ACA',
    designation: 'Practicing Chartered Accountant',
    qualification: 'ACA',
    bio: 'He is an excellent faculty for Auditing. His practical experience in the field of Auditing helps the students very much in the class.',
    image_url: '/images/faculties/faculty8.webp',
    order: 8,
  },
  {
    id: 9,
    name: 'CA Mayank Jain ACA',
    designation: 'Advisory Board Member & Visiting Faculty (Delhi)',
    qualification: 'ACA',
    bio: 'He is an expert faculty from Delhi and also part of our advisory board. He handles direct tax and indirect tax brilliantly.',
    image_url: '/images/faculties/faculty11.webp',
    order: 9,
  },
  {
    id: 10,
    name: 'CA Divey Mittal ACA',
    designation: 'Advisory Board Member & Visiting Faculty (Delhi)',
    qualification: 'ACA, AIR 38 CA Final',
    bio: 'He secured 38th All India Rank for CA Final. He is an Expert Faculty for Accounting. He is a visiting faculty from Delhi & also a part of our Advisory Board.',
    image_url: '/images/faculties/faculty12.webp',
    order: 10,
  },
  {
    id: 11,
    name: 'Adv. Santhosh T LLB',
    designation: 'Senior Corporate Law Faculty',
    qualification: 'M.Com, MBA, PGDCA, HDC-Eq, LLB',
    bio: 'He is an experienced faculty for Law related papers. He handles Corporate Laws & Mercantile Laws very brilliantly. He has more than 25 years of teaching experience in India and abroad.',
    image_url: '/images/faculties/faculty9.webp',
    order: 11,
  },
  {
    id: 12,
    name: 'CA Shalu John ACA',
    designation: 'Practicing Chartered Accountant',
    qualification: 'ACA',
    bio: 'She is an excellent faculty for Accounting and Auditing. She has been teaching the students of CMA and CA for many years.',
    image_url: '/images/faculties/cashalujohn.webp',
    order: 12,
  },
];

const getFacultyImageUrl = (url?: string) => {
  if (!url) return '/images/faculties/faculty1.webp';
  return getStorageUrl(url.replace(/https:\/\/biswaseducation\.com\/assets\/img\/faculties\/([^.]+)\.(jpg|webp|png)/, '/images/faculties/$1.webp'));
};

export default function FacultySection({ faculties, isLoading = false }: FacultySectionProps) {
  const normalizeName = (name: string) =>
    name
      .toLowerCase()
      .replace(/\b(ca|cma|adv|advocate|dr|mr|mrs|ms)\b\.?/gi, '')
      .replace(/\b(fca|fcma|aca|acma|acs|llb|m\.?com|mba|phd)\b/gi, '')
      .replace(/[^a-z0-9]/g, '');

  const defaultByKey = new Map<string, Faculty>();
  DEFAULT_FACULTIES.forEach((def) => defaultByKey.set(normalizeName(def.name), def));

  let list: Faculty[];
  if (Array.isArray(faculties)) {
    // Strictly show active faculties from server so deleted faculties never appear
    const seen = new Set<string>();
    const activeList: Faculty[] = [];
    for (const f of faculties) {
      const key = normalizeName(f.name);
      if (!seen.has(key)) {
        seen.add(key);
        const defMatch = defaultByKey.get(key);
        activeList.push(defMatch ? { ...defMatch, ...f, image_url: f.image_url || defMatch.image_url, bio: f.bio || defMatch.bio } : f);
      }
    }
    activeList.sort((a, b) => (a.order || 0) - (b.order || 0));
    list = activeList;
  } else if (isLoading) {
    list = [];
  } else {
    // Offline/API error fallback only when server data could not be loaded
    list = [...DEFAULT_FACULTIES].sort((a, b) => (a.order || 0) - (b.order || 0));
  }
  const [activeTab, setActiveTab] = useState<'all' | 'ca' | 'cma' | 'advisory' | 'law'>('all');
  const [selectedFaculty, setSelectedFaculty] = useState<Faculty | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const [isHovered, setIsHovered] = useState(false);

  // Categorization function
  const getCategory = (f: Faculty): 'ca' | 'cma' | 'advisory' | 'law' => {
    const des = (f.designation || '').toLowerCase();
    const qual = (f.qualification || '').toLowerCase();
    const name = f.name.toLowerCase();

    if (des.includes('advisory') || des.includes('visiting') || des.includes('delhi')) return 'advisory';
    if (qual.includes('cma') || qual.includes('fcma') || name.startsWith('cma')) return 'cma';
    if (qual.includes('llb') || des.includes('law') || qual.includes('mca')) return 'law';
    return 'ca';
  };

  const filtered = activeTab === 'all'
    ? list
    : list.filter((f) => getCategory(f) === activeTab);

  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);

  // Adjust items per page based on window size
  useEffect(() => {
    const handleResize = () => {
      let perPage = 3;
      if (window.innerWidth < 640) {
        perPage = 1;
      } else if (window.innerWidth < 1024) {
        perPage = 2;
      } else {
        perPage = 3;
      }
      setItemsPerPage(perPage);
      setCurrentIndex((prev) => Math.min(prev, Math.max(0, filtered.length - perPage)));
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [filtered.length]);

  const maxIndex = Math.max(0, filtered.length - itemsPerPage);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  // Touch swipe support for mobile
  const minSwipeDistance = 45;

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEndX(null);
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStartX || !touchEndX) return;
    const distance = touchStartX - touchEndX;
    if (distance > minSwipeDistance) {
      nextSlide();
    } else if (distance < -minSwipeDistance) {
      prevSlide();
    }
    setTouchStartX(null);
    setTouchEndX(null);
  };

  // Accurate transform accounting for 24px (gap-6) flex gap
  const getTranslateX = () => {
    if (itemsPerPage === 1) {
      return `calc(-${currentIndex * 100}% - ${currentIndex * 24}px)`;
    }
    if (itemsPerPage === 2) {
      return `calc(-${currentIndex * 50}% - ${currentIndex * 12}px)`;
    }
    return `calc(-${(currentIndex * 100) / 3}% - ${currentIndex * 8}px)`;
  };

  // Reset slider index when tab changes
  const handleTabChange = (tab: 'all' | 'ca' | 'cma' | 'advisory' | 'law') => {
    setActiveTab(tab);
    setCurrentIndex(0);
  };

  // Auto slide every 5 seconds unless hovered
  useEffect(() => {
    if (isHovered || maxIndex === 0) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, [nextSlide, isHovered, maxIndex]);

  return (
    <section id="faculties" className="scroll-mt-20 py-12 sm:py-16 bg-slate-50 border-b border-slate-200 relative overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50/70 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6 sm:space-y-8">

        {/* Section Header & Slider Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-100 text-[#0c3974] text-xs font-black uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" /> EXPERT MENTORSHIP
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0c3974] tracking-tight">
              FACULTIES & ADVISORY BOARD
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed">
              Biswas Institute is promoted and guided by practicing Chartered Accountants, Cost Accountants, Advocates, and Delhi Advisory Board members with proven All-India Rank credentials.
            </p>
          </div>

          {/* Top Slider Navigation Controls */}
          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0">
            <span className="text-xs font-bold text-slate-600 sm:hidden">
              {filtered.length > 0 ? `${currentIndex + 1} / ${filtered.length}` : '0 / 0'}
            </span>
            <div className="flex items-center gap-2.5">
              <button
                onClick={prevSlide}
                disabled={maxIndex <= 0}
                aria-label="Previous faculty"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-slate-200 shadow-xs hover:bg-[#0c3974] hover:text-white text-slate-700 flex items-center justify-center transition-all cursor-pointer active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                disabled={maxIndex <= 0}
                aria-label="Next faculty"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0c3974] text-white shadow-md hover:bg-[#08264d] flex items-center justify-center transition-all cursor-pointer active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-start gap-2 sm:gap-2.5 text-xs font-bold pt-1 overflow-x-auto scrollbar-none pb-1.5 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
          {([
            { key: 'all', label: isLoading && !Array.isArray(faculties) ? 'All Faculties' : `All Faculties (${list.length})` },
            { key: 'ca', label: 'Chartered Accountants' },
            { key: 'cma', label: 'Cost Accountants' },
            { key: 'advisory', label: 'Delhi Advisory Board' },
            { key: 'law', label: 'Law & IT Specialists' },
          ] as const).map((tab) => (
            <button
              key={tab.key}
              onClick={() => handleTabChange(tab.key)}
              className={`shrink-0 px-3.5 sm:px-4 py-2 rounded-full transition-all cursor-pointer font-extrabold text-xs whitespace-nowrap ${activeTab === tab.key
                  ? 'bg-[#0c3974] text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-slate-200/80 border border-slate-200'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Carousel Viewport Container (Shows exactly 3 cards in a row on desktop) */}
        {isLoading && !Array.isArray(faculties) ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-2">
            {[1, 2, 3].map((idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4 animate-pulse">
                <div className="w-28 h-28 sm:w-32 sm:h-32 mx-auto rounded-2xl bg-slate-200" />
                <div className="space-y-2">
                  <div className="h-5 bg-slate-200 rounded-md w-2/3 mx-auto" />
                  <div className="h-4 bg-slate-100 rounded-full w-1/3 mx-auto" />
                  <div className="h-3 bg-slate-100 rounded-md w-3/4 mx-auto" />
                </div>
                <div className="h-12 bg-slate-100 rounded-md w-full" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-12 text-center bg-white rounded-2xl border border-slate-200 p-6 text-sm font-semibold text-slate-500">
            No faculty members found in this category.
          </div>
        ) : (
        <div
          className="overflow-hidden py-2 touch-pan-y"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-out gap-6 will-change-transform"
            style={{
              transform: `translateX(${getTranslateX()})`,
            }}
          >
            {filtered.map((faculty) => (
              <div
                key={faculty.id || faculty.name}
                className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] shrink-0 select-none"
              >
                <div
                  onClick={() => setSelectedFaculty(faculty)}
                  className="group h-full bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-4 cursor-pointer relative overflow-hidden"
                >
                  {/* Image & Header */}
                  <div className="space-y-4">
                    <div className="relative aspect-square w-28 h-28 sm:w-32 sm:h-32 mx-auto rounded-2xl overflow-hidden border-2 border-blue-100 bg-slate-100 group-hover:border-[#1d4ed8] transition-colors shadow-inner">
                      <img
                        src={getFacultyImageUrl(faculty.image_url)}
                        alt={faculty.name}
                        width={128}
                        height={128}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/images/faculties/faculty1.webp';
                        }}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>

                    {/* Info */}
                    <div className="text-center space-y-1.5">
                      <h3 className="text-base sm:text-lg font-extrabold text-[#0c3974] group-hover:text-[#1d4ed8] transition-colors line-clamp-1">
                        {faculty.name}
                      </h3>
                      {faculty.qualification && (
                        <span className="inline-block text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200/70 px-3 py-0.5 rounded-full">
                          {faculty.qualification}
                        </span>
                      )}
                      <p className="text-xs text-slate-500 font-medium line-clamp-1 pt-0.5">
                        {faculty.designation}
                      </p>
                    </div>

                    {/* Bio Snippet */}
                    <p className="text-xs text-slate-600 leading-relaxed text-center line-clamp-3 pt-1">
                      {faculty.bio}
                    </p>
                  </div>

                  {/* Card Action */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#1d4ed8]">
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        )}

        {/* Carousel Pagination Indicator Dots */}
        {maxIndex > 0 && (
          <div className="flex items-center justify-center gap-1 pt-2">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className="p-2 min-w-[28px] min-h-[28px] flex items-center justify-center cursor-pointer"
              >
                <span
                  className={`block transition-all rounded-full ${currentIndex === idx
                      ? 'w-6 sm:w-8 h-2 sm:h-2.5 bg-[#0c3974]'
                      : 'w-2 sm:w-2.5 h-2 sm:h-2.5 bg-slate-300 hover:bg-slate-400'
                    }`}
                />
              </button>
            ))}
          </div>
        )}

        {/* Bottom CTA / Link to Full Faculty Page */}
        <div className="text-center pt-2">
          <Link
            href="/faculty"
            className="inline-flex items-center gap-2 bg-[#0c3974] hover:bg-[#08264d] text-white font-extrabold text-xs sm:text-sm px-6 sm:px-7 py-3 sm:py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all"
          >
            Explore Complete Faculty & Advisory Profiles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>

      {/* Detailed Modal Popup */}
      {selectedFaculty && (
        <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200 space-y-5">
            <button
              onClick={() => setSelectedFaculty(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 p-2 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-4">
              <img
                src={getFacultyImageUrl(selectedFaculty.image_url)}
                alt={selectedFaculty.name}
                width={80}
                height={80}
                className="w-20 h-20 rounded-2xl object-cover border-2 border-blue-200 shrink-0"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/faculties/faculty1.webp';
                }}
              />
              <div>
                <h3 className="text-xl font-extrabold text-[#0c3974]">{selectedFaculty.name}</h3>
                {selectedFaculty.qualification && (
                  <p className="text-xs font-bold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full inline-block mt-1">
                    {selectedFaculty.qualification}
                  </p>
                )}
                <p className="text-xs text-slate-500 font-semibold mt-1">{selectedFaculty.designation}</p>
              </div>
            </div>

            <div className="space-y-3 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
              <div>
                <span className="font-extrabold text-[#0c3974] block uppercase tracking-wider text-[10px]">
                  Academic Profile & Teaching Expertise:
                </span>
                <p className="mt-1 leading-relaxed text-sm text-slate-700">{selectedFaculty.bio}</p>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end border-t border-slate-100">
              <button
                onClick={() => setSelectedFaculty(null)}
                className="bg-[#0c3974] hover:bg-[#08264d] text-white font-extrabold text-xs px-6 py-2.5 rounded-xl transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
