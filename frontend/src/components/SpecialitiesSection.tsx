'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  MonitorPlay,
  Users,
  BookOpen,
  Laptop,
  Home,
  Calendar,
  HeartHandshake,
  Sparkles,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle2
} from 'lucide-react';

export interface SpecialityItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ElementType;
  badgeText: string;
  gradient: string;
  iconBg: string;
  iconColor: string;
}

const SPECIALITIES: SpecialityItem[] = [
  {
    id: 'classrooms',
    title: 'CLASS ROOMS',
    subtitle: 'Air-Conditioned & Modern Classrooms',
    description: 'Biswas strives to offer its students a modern learning environment, with apt class sizes to ensure that faculty and students can engage with one another without any distractions. It allows students to connect new learning experiences to prior learning experiences. Each classroom is equipped with Air conditioning, comfortable ergonomic furniture, and modern audio-visual amenities.',
    icon: MonitorPlay,
    badgeText: 'AC Classrooms',
    gradient: 'from-blue-50 to-indigo-50/50',
    iconBg: 'bg-blue-100/80',
    iconColor: 'text-[#0c3974]',
  },
  {
    id: 'faculty-pool',
    title: 'FACULTY POOL',
    subtitle: 'Practicing CAs & Rank Holder Mentors',
    description: 'The college has an excellent teaching faculty with highly qualified and well-experienced professionals. All teachers are fully dedicated and students are given special attention in their studies. The concept-oriented teaching method helps students learn subjects thoroughly and overcome deficiencies through regular evaluation exams.',
    icon: Users,
    badgeText: 'Expert Educators',
    gradient: 'from-[#0c3974]/5 to-blue-50/40',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-900',
  },
  {
    id: 'library',
    title: 'LIBRARY',
    subtitle: 'Rich Commerce & Tax Repository',
    description: 'Access to information is a vital key in developing individual potential. Biswas Institute maintains a comprehensive library with an extensive collection of reference books and standard publications on all relevant subjects including Accounting, Taxation, Financial Management, Auditing, and Corporate Laws.',
    icon: BookOpen,
    badgeText: 'Extensive Library',
    gradient: 'from-amber-50/70 to-orange-50/30',
    iconBg: 'bg-amber-100/80',
    iconColor: 'text-amber-800',
  },
  {
    id: 'computer-labs',
    title: 'COMPUTER LABS',
    subtitle: 'High-Tech Digital Learning Hub',
    description: 'Essential digital skills are integrated into professional learning. Biswas provides state-of-the-art computer lab facilities to all students and staff. Students can access video lectures online, practice Tally & GST software, and refer to multimedia study resources seamlessly.',
    icon: Laptop,
    badgeText: 'Modern Tech Lab',
    gradient: 'from-cyan-50/70 to-blue-50/30',
    iconBg: 'bg-cyan-100/80',
    iconColor: 'text-cyan-800',
  },
  {
    id: 'hostel-facility',
    title: 'HOSTEL FACILITY',
    subtitle: 'Secure Boys & Girls Hostels',
    description: 'Hostel facilities are available for male and female students joining from distant locations. Providing a very secure, disciplined, and home-like environment. Separate hostel buildings are provided with 24/7 security, nutritious food, and comfortable living amenities.',
    icon: Home,
    badgeText: 'Boys & Girls Hostels',
    gradient: 'from-emerald-50/70 to-teal-50/30',
    iconBg: 'bg-emerald-100/80',
    iconColor: 'text-emerald-800',
  },
  {
    id: 'college-events',
    title: 'COLLEGE EVENTS',
    subtitle: 'Study Tours & Youth Celebrations',
    description: 'Our campus events and programmes are designed to foster camaraderie, introduce students to industry leaders, and build leadership skills. Study tours, cultural celebrations, academic contests, and mentorship programmes encourage holistic personal growth.',
    icon: Calendar,
    badgeText: 'Campus Culture',
    gradient: 'from-purple-50/70 to-pink-50/30',
    iconBg: 'bg-purple-100/80',
    iconColor: 'text-purple-800',
  },
  {
    id: 'counseling-service',
    title: 'COUNSELING SERVICE',
    subtitle: 'Personalized Academic Guidance',
    description: 'Personalized academic and career counseling service is provided to help students navigate exam preparation stress, career path choices, and time management. Our mentors provide dedicated support to build student confidence and resilience.',
    icon: HeartHandshake,
    badgeText: '1-on-1 Mentorship',
    gradient: 'from-rose-50/70 to-orange-50/30',
    iconBg: 'bg-rose-100/80',
    iconColor: 'text-rose-800',
  },
  {
    id: 'special-attention',
    title: 'SPECIAL ATTENTION & TRAINING',
    subtitle: 'Custom Mentoring for Every Student',
    description: 'Each professor provides individual attention based on specific learning needs. Non-commerce/science background students or slow learners receive dedicated remedial classes, regular doubt-clearing sessions, and specialized mentoring to ensure high pass results.',
    icon: Sparkles,
    badgeText: 'Tailored Guidance',
    gradient: 'from-yellow-50/80 to-amber-50/40',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-900',
  },
];

export default function SpecialitiesSection() {
  const [selectedSpeciality, setSelectedSpeciality] = useState<SpecialityItem | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const [isHovered, setIsHovered] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);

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
      setCurrentIndex((prev) => Math.min(prev, Math.max(0, SPECIALITIES.length - perPage)));
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, SPECIALITIES.length - itemsPerPage);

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

  useEffect(() => {
    if (isHovered || maxIndex === 0) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, [nextSlide, isHovered, maxIndex]);

  return (
    <section id="specialities" className="scroll-mt-20 py-12 sm:py-16 bg-white border-b border-slate-200 relative overflow-hidden">
      {/* Subtle Grid Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6 sm:space-y-8">
        
        {/* Section Header & Slider Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0c3974] text-xs font-black uppercase tracking-wider shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" /> WORLD-CLASS INFRASTRUCTURE
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0c3974] tracking-tight">
              OUR SPECIALITIES
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed">
              Biswas Institute provides students with state-of-the-art facilities, dedicated individual attention, and a supportive campus ecosystem crafted for supreme academic success.
            </p>
          </div>

          {/* Slider Navigation Controls */}
          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0">
            <span className="text-xs font-bold text-slate-600 sm:hidden">
              {currentIndex + 1} / {SPECIALITIES.length}
            </span>
            <div className="flex items-center gap-2.5">
              <button
                onClick={prevSlide}
                disabled={maxIndex <= 0}
                aria-label="Previous speciality"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-slate-200 shadow-xs hover:bg-[#0c3974] hover:text-white text-slate-700 flex items-center justify-center transition-all cursor-pointer active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                disabled={maxIndex <= 0}
                aria-label="Next speciality"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0c3974] text-white shadow-md hover:bg-[#08264d] flex items-center justify-center transition-all cursor-pointer active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Carousel Viewport Container */}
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
            {SPECIALITIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] shrink-0 select-none"
                >
                  <div
                    onClick={() => setSelectedSpeciality(item)}
                    className={`group h-full bg-gradient-to-b ${item.gradient} rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between space-y-4 sm:space-y-5 cursor-pointer relative overflow-hidden`}
                  >
                    <div className="space-y-4">
                      {/* Top Header & Icon Box */}
                      <div className="flex items-start sm:items-center justify-between gap-3">
                        <div className={`w-12 h-12 rounded-2xl ${item.iconBg} ${item.iconColor} flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform duration-300 shrink-0`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-full border border-slate-200 shadow-2xs text-right shrink-0">
                          {item.badgeText}
                        </span>
                      </div>

                      {/* Title & Subtitle */}
                      <div className="space-y-1">
                        <h3 className="text-base sm:text-lg font-black text-[#0c3974] group-hover:text-[#1d4ed8] transition-colors leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs font-bold text-slate-500">
                          {item.subtitle}
                        </p>
                      </div>

                      {/* Description Snippet */}
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-4">
                        {item.description}
                      </p>
                    </div>

                    {/* Card Action Link */}
                    <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-[#1d4ed8]">
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pagination Indicator Dots */}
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
                  className={`block transition-all rounded-full ${
                    currentIndex === idx
                      ? 'w-6 sm:w-8 h-2 sm:h-2.5 bg-[#0c3974]'
                      : 'w-2 sm:w-2.5 h-2 sm:h-2.5 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              </button>
            ))}
          </div>
        )}

      </div>

      {/* Detailed Modal View */}
      {selectedSpeciality && (
        <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200 space-y-5">
            <button
              onClick={() => setSelectedSpeciality(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 p-2 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-4 pr-8">
              <div className={`w-12 sm:w-14 h-12 sm:h-14 rounded-2xl ${selectedSpeciality.iconBg} ${selectedSpeciality.iconColor} flex items-center justify-center shrink-0`}>
                <selectedSpeciality.icon className="w-6 sm:w-7 h-6 sm:h-7" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                  {selectedSpeciality.badgeText}
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#0c3974] mt-1">{selectedSpeciality.title}</h3>
                <p className="text-xs font-bold text-slate-500">{selectedSpeciality.subtitle}</p>
              </div>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
              <p>{selectedSpeciality.description}</p>
              <div className="bg-blue-50/60 rounded-2xl p-4 border border-blue-100 space-y-2 mt-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0c3974]">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" /> Dedicated Biswas Student Guarantee
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  We are committed to providing every student with an engaging environment, expert mentoring, and full academic assistance throughout their CA & CMA journey.
                </p>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end border-t border-slate-100">
              <button
                onClick={() => setSelectedSpeciality(null)}
                className="bg-[#0c3974] hover:bg-[#08264d] text-white font-extrabold text-xs px-6 py-2.5 rounded-xl transition-all cursor-pointer"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
