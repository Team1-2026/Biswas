'use client';

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import StatsBar from '@/components/StatsBar';
import ProgramsSection from '@/components/ProgramsSection';
import WhyBiswasSection from '@/components/WhyBiswasSection';
import SpecialitiesSection from '@/components/SpecialitiesSection';
import FacultySection from '@/components/FacultySection';
import TestimonialsBanner from '@/components/TestimonialsBanner';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactBar from '@/components/ContactBar';
import Footer from '@/components/Footer';
import EnquiryModal from '@/components/EnquiryModal';
import { fetchHomeData, HomeData } from '@/lib/api';

export default function HomePage() {
  const [data, setData] = useState<HomeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<string | undefined>();

  useEffect(() => {
    fetchHomeData()
      .then((res) => {
        if (res) setData(res);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleOpenEnquiry = (courseTitle?: string) => {
    if (courseTitle) setSelectedCourse(courseTitle);
    setEnquiryOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 antialiased selection:bg-blue-100 selection:text-blue-900">
      
      {/* Sticky Header */}
      <Navbar onOpenEnquiry={() => handleOpenEnquiry()} />

      <main className="flex-grow">
        {/* Hero Banner */}
        <HeroSection
          badgeText={data?.settings?.badge_text}
          title={data?.settings?.hero_title}
          subtitle={data?.settings?.hero_subtitle}
          onExploreClick={() => {
            const el = document.getElementById('courses');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          onEnquireClick={() => handleOpenEnquiry()}
        />

        {/* Stats Counter Bar */}
        <StatsBar stats={data?.stats} />

        {/* Programs / Courses Section */}
        <ProgramsSection
          courses={data?.courses}
          onEnquireClick={(title) => handleOpenEnquiry(title)}
        />

        {/* Why Choose Biswas Section */}
        <WhyBiswasSection />

        {/* Our Specialities Section */}
        <SpecialitiesSection />

        {/* Faculties & Advisory Board Section */}
        <FacultySection faculties={data?.faculties} isLoading={loading} />

        {/* Detailed Testimonials Section (Reviews) */}
        <TestimonialsSection testimonials={data?.testimonials} />

        {/* Guiding Students Today Quote Banner */}
        <TestimonialsBanner
          testimonials={data?.testimonials}
          onExploreStories={() => {
            const el = document.getElementById('testimonials');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Contact Bar */}
        <ContactBar
          phoneNumber={data?.settings?.phone_number}
          whatsappNumber={data?.settings?.whatsapp_number}
          settings={data?.settings}
          onEnquireClick={() => handleOpenEnquiry()}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Enquiry Form Modal */}
      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        preselectedCourse={selectedCourse}
      />
    </div>
  );
}
