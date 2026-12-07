'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Star, Quote, Award, ChevronLeft, ChevronRight } from 'lucide-react';
import { Testimonial, getStorageUrl } from '@/lib/api';

interface TestimonialsSectionProps {
  testimonials?: Testimonial[];
}

const biswasTestimonials: Partial<Testimonial>[] = [
  {
    id: 1,
    student_name: 'CA SELFIA P S',
    course: 'All Kerala 1st Rank in CPT & Kottayam Centre 1st Rank in INTER',
    quote: 'Looking Back.... I feel I have taken a wonderful decision in my career by joining Biswas for my CA Studies. Biswas is very much committed in providing productive & concept oriented classes in the various professional courses while seeking each student\'s individual satisfaction.',
    year: 'CA Rank Holder',
    image_url: '/images/testimonials/student1.webp',
  },
  {
    id: 2,
    student_name: 'CA BLESSY GEORGE',
    course: 'Chartered Accountant',
    quote: 'Although I am a Science student, I was able to have a strong base in Accounting related subjects only because of being a student of Biswas. Classes are conducted by eminent faculties. They behave not as teachers but our elder brothers and parents.',
    year: 'Chartered Accountant',
    image_url: '/images/testimonials/student.webp',
  },
  {
    id: 3,
    student_name: 'JENSON JOY',
    course: 'CPT Topper with 94% mark & CA INTER Topper',
    quote: 'It really has been a great experience for me here. What attracted me the most is the concept oriented classes and sincerity of the faculties. The most appreciable thing is individual attention and care given to the students.',
    year: 'CA Inter Topper',
    image_url: '/images/testimonials/stud2n.webp',
  },
  {
    id: 4,
    student_name: 'Alex Varghese',
    course: 'CMA Final Student',
    quote: 'Proud to be a Biswasian. Biswas is the best coaching centre for CA/CMA aspirants. The concept oriented teaching style helps the students understand every aspect of each subject and thus makes learning very easy and comfortable.',
    year: 'CMA Final',
    image_url: '/images/testimonials/alexvarghese1.webp',
  },
  {
    id: 5,
    student_name: 'Divya Binu',
    course: 'CMA Final Student',
    quote: 'I am a CMA Final student in Biswas. I\'m totally satisfied with the excellent coaching and top infrastructure provided there. Concept oriented classes, regular exams, and very supportive faculty.',
    year: 'CMA Final',
    image_url: '/images/testimonials/divyabinu1.webp',
  },
  {
    id: 6,
    student_name: 'CA SHEETHU SARA',
    course: 'Chartered Accountant',
    quote: 'The classes are excellent and very comfortable for me to attend. Exhaustive coverage of syllabus in an effective manner with detailed examples given for each and every topic.',
    year: 'Chartered Accountant',
    image_url: '/images/testimonials/student8.webp',
  },
  {
    id: 7,
    student_name: 'CA SHALU JOHN',
    course: 'Chartered Accountant',
    quote: 'I am proud to be known as a student of Biswas. Whole hearted support and commitment of the faculty has helped me fulfill my dreams by passing all levels of CA in the very first attempt.',
    year: 'Chartered Accountant',
    image_url: '/images/testimonials/stud5n.webp',
  },
  {
    id: 8,
    student_name: 'CA BENCY MARIA SEBASTIAN',
    course: 'All India Rank Holder in CA INTER',
    quote: 'Classes were energetic and well understood. Faculties clarify each doubt with patience and passion. Friendly atmosphere attracts me more to this institute.',
    year: 'AIR Holder',
    image_url: '/images/testimonials/student6.webp',
  },
  {
    id: 9,
    student_name: 'Zachariah Mathew',
    course: 'Rtd. Branch Manager – CSB',
    quote: 'Biswas is a super institute imparting excellent coaching. After my retirement I joined for CMA and my experience is fantastic. I invite all aspirants to join and experience the difference.',
    year: 'CMA Student',
    image_url: '/images/testimonials/zachariahmathew.webp',
  },
  {
    id: 10,
    student_name: 'CMA Chinchu S',
    course: 'CMA Inter Topper',
    quote: 'I really appreciate the quality education given in Biswas. A truly great mentor is hard to find; and once found it is difficult to part with. I\'m glad I found many in Biswas.',
    year: 'CMA Inter Topper',
    image_url: '/images/testimonials/chinchus1.webp',
  },
  {
    id: 11,
    student_name: 'Chinnu K B',
    course: 'CS Professional Student',
    quote: 'I am proud to be a part of Biswas. The classes are excellent and arise the professional in you. Really enjoyed each and every moment I spent in Biswas.',
    year: 'CS Student',
    image_url: '/images/testimonials/chinnukb.webp',
  },
  {
    id: 12,
    student_name: 'George Cherian',
    course: 'CMA Inter Student',
    quote: 'BISWAS is a great place for those who want to pursue a career as a Chartered Accountant or Cost Accountant. They get very qualified professionals to train the students.',
    year: 'CMA Inter',
    image_url: '/images/testimonials/Georgecherian.webp',
  },
  {
    id: 13,
    student_name: 'Basil Biju',
    course: 'CA Inter Student',
    quote: 'The classes are conducted by experienced faculties, providing deep knowledge about the subjects. The faculties and staff are so humble and supportive.',
    year: 'CA Inter',
    image_url: '/images/testimonials/basilbiju1.webp',
  },
  {
    id: 14,
    student_name: 'Georgemon Joseph',
    course: 'CA Final',
    quote: 'I could secure good result in CA Foundation and CA Intermediate because of the guidance of professional and expert faculties provided by Biswas.',
    year: 'CA Final',
    image_url: '/images/testimonials/georgemonjoseph1.webp',
  },
  {
    id: 15,
    student_name: 'Anju Shaji',
    course: 'CMA Final Student',
    quote: 'My search for doing CMA led me to Biswas. It was my best decision. I like the teaching method so much. Classes are conducted by experienced faculties in a friendly atmosphere.',
    year: 'CMA Final',
    image_url: '/images/testimonials/anjushaji2.webp',
  },
  {
    id: 16,
    student_name: 'Louvet Elizabeth',
    course: 'CMA Final Student',
    quote: 'I managed to clear CMA Intermediate level in my first attempt itself, with the concept oriented coaching from Biswas Institute, led by experienced faculties.',
    year: 'CMA Final',
    image_url: '/images/testimonials/louvetelizabeth1.webp',
  },
  {
    id: 17,
    student_name: 'Melby Mariam George',
    course: 'CA Inter Student',
    quote: 'I chose BISWAS for my CA dream because it is the best CA training centre available in Kerala. Most of the top CA students from Kerala are from here.',
    year: 'CA Inter',
    image_url: '/images/testimonials/melbymariam.webp',
  },
  {
    id: 18,
    student_name: 'CMA ATHIRA K.S.',
    course: 'Cost & Management Accountant',
    quote: 'I am cent percent satisfied with assistance provided by the faculties. Biswas has friendly and motivating staff. I thank God for giving me an opportunity to study here.',
    year: 'CMA Accountant',
    image_url: '/images/testimonials/stud9n.webp',
  },
  {
    id: 19,
    student_name: 'CS ANEESHA TOM',
    course: 'Company Secretary',
    quote: 'The classes are excellent.... I am 100% satisfied. I am a Company Secretary now. I am grateful to Biswas for this wonderful achievement.',
    year: 'Company Secretary',
    image_url: '/images/testimonials/stud3n.webp',
  },
  {
    id: 20,
    student_name: 'CA MELVIN THOMAS',
    course: 'Kottayam Centre 4th Rank holder',
    quote: 'The best classes that I have ever seen. Classes are handled by expert faculties that helps the students to excel in every subject.',
    year: 'Rank Holder',
    image_url: '/images/testimonials/studd.webp',
  },
];

const getTestimonialImageUrl = (url?: string) => {
  if (!url) return '/images/testimonials/student1.webp';
  return getStorageUrl(url.replace(/https:\/\/biswaseducation\.com\/assets\/img\/testimonials\/([^.]+)\.(jpg|webp|png)/, '/images/testimonials/$1.webp'));
};

export default function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const displayItems = testimonials && testimonials.length > 0 ? testimonials : (biswasTestimonials as Testimonial[]);
  const [rawIndex, setRawIndex] = useState(0);
  const currentIndex = displayItems.length > 0 ? rawIndex % displayItems.length : 0;

  const nextSlide = useCallback(() => {
    if (displayItems.length === 0) return;
    setRawIndex((prevIndex) => (prevIndex + 1) % displayItems.length);
  }, [displayItems.length]);

  const prevSlide = () => {
    if (displayItems.length === 0) return;
    setRawIndex((prevIndex) => (prevIndex - 1 + displayItems.length) % displayItems.length);
  };

  // Autoplay slider every 6 seconds
  useEffect(() => {
    if (displayItems.length === 0) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, [nextSlide, displayItems.length]);

  return (
    <section id="testimonials" className="py-14 sm:py-20 bg-gradient-to-b from-slate-50 to-blue-50/40 scroll-mt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Navigation Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 text-[#1d4ed8] text-xs font-extrabold uppercase tracking-widest mb-3">
              <Award className="w-4 h-4" />
              <span>Words From Our Students</span>
            </div>

            <h2 className="font-roboto text-3xl sm:text-5xl font-extrabold text-[#0e2a47] tracking-tight leading-tight">
              Real Students. <br />
              Real Success Stories.
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-2 transition-all duration-300">
              Showing {displayItems.length} authentic student reviews from Biswas Institute
            </p>
          </div>

          {/* Slider Arrow Buttons & Counter */}
          <div className="flex items-center gap-3 mt-6 md:mt-0">
            <span className="text-xs font-bold text-slate-500 mr-2 min-w-[45px] text-right font-mono">
              {displayItems.length > 0 ? `${currentIndex + 1} / ${displayItems.length}` : '0 / 0'}
            </span>
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-white border border-slate-200 text-[#0e2a47] hover:bg-[#0e2a47] hover:text-white transition-all flex items-center justify-center shadow-xs cursor-pointer active:scale-95"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-[#1d4ed8] text-white hover:bg-[#0e2a47] transition-all flex items-center justify-center shadow-md cursor-pointer active:scale-95"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Testimonials Slider Body (Desktop 2-card view, Mobile 1-card view) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {[0, 1].map((offset) => {
            const itemIndex = (currentIndex + offset) % displayItems.length;
            const item = displayItems[itemIndex];

            if (!item) return null;

            return (
              <div
                key={`${item.id || itemIndex}-${itemIndex}`}
                className={`bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-lg hover:shadow-xl transition-all flex flex-col justify-between relative overflow-hidden group ${
                  offset === 1 ? 'hidden md:flex' : 'flex'
                }`}
              >
                <div>
                  {/* Top Header: 5-Star Rating and Quote Icon */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <Quote className="w-8 h-8 sm:w-10 sm:h-10 text-blue-100 group-hover:text-blue-200/80 transition-colors shrink-0" />
                  </div>

                  {/* Quote Text */}
                  <p className="text-slate-700 text-xs sm:text-sm md:text-base leading-relaxed mb-6 font-normal min-h-[100px] sm:min-h-[110px]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                {/* Student Bio Info Footer */}
                <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                  <img
                    src={getTestimonialImageUrl(item.image_url)}
                    alt={item.student_name}
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded-full object-cover border-2 border-blue-200 shrink-0 shadow-xs"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/testimonials/student1.webp';
                    }}
                    loading="lazy"
                    decoding="async"
                  />

                  <div className="flex flex-col">
                    <h3 className="text-base font-extrabold text-[#0e2a47]">
                      {item.student_name}
                    </h3>
                    <span className="text-xs font-bold text-[#1d4ed8] line-clamp-1">
                      {item.course}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Slide Indicator Dots */}
        <div className="flex items-center justify-center gap-1 mt-8 flex-wrap">
          {displayItems.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setRawIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className="p-2 min-w-[28px] min-h-[28px] flex items-center justify-center cursor-pointer"
            >
              <span
                className={`block h-2.5 rounded-full transition-all ${
                  currentIndex === idx ? 'w-6 bg-[#1d4ed8]' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
