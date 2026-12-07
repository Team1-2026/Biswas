'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import EnquiryModal from '@/components/EnquiryModal';
import {
  Sparkles,
  Award,
  Target,
  Compass,
  CheckCircle2,
  Building2,
  BookOpen,
  Users,
  GraduationCap,
  ArrowRight,
  ShieldCheck,
  Quote
} from 'lucide-react';

export default function AboutUsPage() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-[#0c3974] selection:text-white">
      {/* Navigation Header */}
      <Navbar onOpenEnquiry={() => setIsEnquiryOpen(true)} />

      {/* Hero Banner Section */}
      <section className="relative bg-gradient-to-b from-[#eaf3fd] via-[#f1f7fe] to-white text-slate-800 pt-8 pb-16 overflow-hidden border-b border-slate-200">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(29,78,216,0.08),transparent_50%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link href="/" className="hover:text-[#1d4ed8] transition-colors">Home</Link>
            <span>&gt;</span>
            <span className="text-slate-800 font-bold">About Us</span>
          </div>

          {/* Heading */}
          <div className="max-w-3xl space-y-3 pt-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 text-[#0c3974] text-xs font-black uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" /> ABOUT BISWAS INSTITUTE
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0c3974] tracking-tight leading-tight">
              Pioneering Quality Professional Education Since 2004
            </h1>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Biswas Institute of Management Studies is synonymous with quality professional education across Kerala and India, producing All India Ranks and the highest pass percentages in CA & CMA exams.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 max-w-4xl">
            <div className="bg-white p-4 rounded-2xl border border-blue-100 shadow-2xs text-center">
              <span className="block text-xl sm:text-2xl font-black text-[#0c3974]">19+ Years</span>
              <span className="text-[11px] text-slate-500 font-bold uppercase">Educational Excellence</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-blue-100 shadow-2xs text-center">
              <span className="block text-xl sm:text-2xl font-black text-amber-600">3000+</span>
              <span className="text-[11px] text-slate-500 font-bold uppercase">Students Trained</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-blue-100 shadow-2xs text-center">
              <span className="block text-xl sm:text-2xl font-black text-emerald-600">AIR Ranks</span>
              <span className="text-[11px] text-slate-500 font-bold uppercase">CA & CMA Rankers</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-blue-100 shadow-2xs text-center">
              <span className="block text-xl sm:text-2xl font-black text-[#1d4ed8]">ICMAI</span>
              <span className="text-[11px] text-slate-500 font-bold uppercase">Authorised Centre</span>
            </div>
          </div>

        </div>
      </section>

      {/* Main Content & Story Section */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

            {/* Left Image Column with Highlights Box */}
            <div className="lg:col-span-5 space-y-6">
              <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-slate-100 group">
                <img
                  src="/images/about_office.webp"
                  alt="Biswas Institute Campus Office"
                  className="w-full h-[320px] sm:h-[380px] object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/images/about_office.jpg';
                  }}
                />

                {/* Floating Badge */}
                <div className="absolute bottom-4 right-4 left-4 sm:left-auto bg-[#0c3974]/95 backdrop-blur-md text-white p-4 rounded-2xl shadow-xl border border-white/20">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400 block mb-0.5">
                    TOP CA & CMA INSTITUTE
                  </span>
                  <p className="text-xs font-semibold leading-snug text-slate-200">
                    Producing Highest Pass Percentages & AIR Ranks in Kerala.
                  </p>
                </div>
              </div>

              {/* Quick Key Highlights under Image */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 text-center space-y-1">
                  <Award className="w-5 h-5 text-[#1d4ed8] mx-auto" />
                  <span className="text-xs font-extrabold text-[#0c3974] block">AIR Ranks</span>
                  <span className="text-[10px] text-slate-500 font-medium block leading-tight">CA & CMA Toppers</span>
                </div>
                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 text-center space-y-1">
                  <GraduationCap className="w-5 h-5 text-amber-600 mx-auto" />
                  <span className="text-xs font-extrabold text-[#0c3974] block">Expert Faculty</span>
                  <span className="text-[10px] text-slate-500 font-medium block leading-tight">Practicing CAs & CMAs</span>
                </div>
                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 text-center space-y-1">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mx-auto" />
                  <span className="text-xs font-extrabold text-[#0c3974] block">ICMAI Centre</span>
                  <span className="text-[10px] text-slate-500 font-medium block leading-tight">Authorised Kottayam</span>
                </div>
              </div>
            </div>

            {/* Right Content Text Column */}
            <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-slate-600 leading-relaxed">
              <div className="space-y-1.5">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#1d4ed8]">
                  OUR JOURNEY & CREDENTIALS
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0c3974] tracking-tight">
                  Empowering Future Financial Leaders
                </h2>
              </div>

              <p>
                <strong>Biswas Institute of Management Studies</strong> is synonymous with Quality Professional Education across Kerala. It provides top professional courses like CA & CMA with detailed, concept-oriented training. That is why Biswas produces the highest passing percentage in Kerala including All India Ranks.
              </p>

              <p>
                Built on the hard work and dedication of experienced practicing Chartered Accountants and Cost Accountants, Biswas combines rigorous academic preparation with real-world financial insights. Through teamwork and continuous performance evaluation, our students excel in every attempt.
              </p>

              <p>
                Our modern campus features air-conditioned classrooms, advanced computer labs, library resources, and dedicated hostel accommodations. Today, a large number of our alumni hold key financial roles in top corporate firms and multinational companies worldwide.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Message From Managing Director Section */}
      <section id="message-from-md" className="py-16 bg-gradient-to-b from-[#f8fafc] via-slate-50 to-[#edf4fc] border-b border-slate-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-900 text-xs font-black uppercase tracking-wider">
              <Quote className="w-3.5 h-3.5 text-amber-600" /> LEADERSHIP DESK
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0c3974] tracking-tight">
              Message From Managing Director
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Guiding principles, academic vision, and the pursuit of excellence at Biswas Institute.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-lg p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

              {/* MD Photo Column */}
              <div className="lg:col-span-4 flex flex-col items-center text-center space-y-4">
                <div className="relative w-full max-w-[300px] aspect-[4/3] rounded-3xl overflow-hidden border-4 border-slate-100 shadow-xl bg-slate-50 group">
                  <img
                    src="/images/md_message.webp"
                    alt="Noble C Tresa - Managing Director"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/md_message.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c3974]/80 via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-3 left-3 right-3 text-white text-center">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                      Leadership
                    </span>
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="text-lg font-black text-[#0c3974]">Noble C Tresa</h3>
                  <p className="text-xs font-bold text-amber-700">M.Sc., MCA, M.Phil</p>
                  <p className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Managing Director</p>
                  <p className="text-[11px] text-slate-400 font-medium">Biswas Institute of Management Studies</p>
                </div>
              </div>

              {/* MD Message Body */}
              <div className="lg:col-span-8 space-y-5 text-slate-700 leading-relaxed text-sm sm:text-base">

                {/* Quote Callout */}
                <div className="relative pl-6 border-l-4 border-amber-500 bg-amber-50/70 rounded-r-2xl p-4 italic font-bold text-[#0c3974] text-base sm:text-lg">
                  <Quote className="w-6 h-6 text-amber-500/30 absolute -top-1 left-2 rotate-180" />
                  &ldquo;Education is the key to unlocking the world, a passport to freedom.&rdquo;
                </div>

                <div className="space-y-4 text-justify">
                  <p className="font-bold text-[#0c3974] text-base">
                    Dear Friends,
                  </p>

                  <p>
                    I would like to welcome you to this unique and adaptable institute where visions have been nurtured and pursued into fulfilled dreams. The management of Biswas had the vision of unfolding scenario in the field of education which was transformed into reality by establishing an institute which offers professional courses like CA, CMA &amp; CS. We are driven by our guiding principle of providing good quality education with concept oriented training. As a result, the Institute has achieved magnificent results including All India Ranks since its inception in 2008. We have a well designed and equipped system to provide flexible education that allows students to personalize their professional education journey. We are delighted that you are considering Biswas as a suitable institution to start or further your professional and academic higher education.
                  </p>
                </div>
              </div>

              {/* Full Width Message Continuation (Starting from under MD profile and paragraph 1) */}
              <div className="lg:col-span-12 pt-1 lg:pt-0 space-y-4 text-slate-700 leading-relaxed text-sm sm:text-base text-justify">
                <p>
                  With a team of dedicated and experienced administrative and academic staffs, Biswas continues to ensure that our goal of enhancing the educational value of our diverse students is achieved. Our Faculties and staffs are always on hand to ensure that the welfare and academic aspirations of our students are adequately addressed.
                </p>

                <p>
                  And for all the change our world has experienced in recent years, I’m incredibly proud of the many ways that Biswas has not only embraced it, but captured that momentum to emerge stronger than ever before.
                </p>

                <p className="font-semibold text-[#0c3974]">
                  We welcome all aspiring students to experience the thrill of learning and explore their potentials for excellence in life.
                </p>

                {/* Sign-off badge */}
                <div className="pt-5 border-t border-slate-100 flex items-center justify-between">
                  <div className="space-y-0.5 text-left">
                    <p className="text-sm font-extrabold text-[#0c3974]">Noble C Tresa <span className="text-xs font-semibold text-slate-500">M.Sc., MCA, M.Phil</span></p>
                    <p className="text-xs font-bold text-amber-600">Managing Director</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-blue-50 text-[#0c3974] flex items-center justify-center font-black">
                    <Sparkles className="w-5 h-5 text-amber-500" />
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Vision & Mission Cards Grid */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-black uppercase tracking-widest text-[#1d4ed8] bg-blue-50 px-3.5 py-1 rounded-full border border-blue-100">
              GUIDING PRINCIPLES
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0c3974] tracking-tight">
              Our Vision &amp; Mission
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">

            {/* Our Vision Card */}
            <div className="bg-gradient-to-br from-blue-50/80 via-white to-blue-50/40 p-8 rounded-3xl border border-blue-200/80 shadow-md space-y-4 relative overflow-hidden">
              <div className="w-12 h-12 rounded-2xl bg-[#0c3974] text-white flex items-center justify-center shadow-md">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-[#0c3974]">Our Vision</h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                To be the pioneer in providing CA & CMA courses with a value-based and concept-oriented training system, creating visionary professionals and entrepreneurs enriched with innovation and leadership through the integration of teaching, learning, and advancement of knowledge.
              </p>
            </div>

            {/* Our Mission Card */}
            <div className="bg-gradient-to-br from-amber-50/80 via-white to-amber-50/40 p-8 rounded-3xl border border-amber-200/80 shadow-md space-y-4 relative overflow-hidden">
              <div className="w-12 h-12 rounded-2xl bg-[#0c3974] text-white flex items-center justify-center shadow-md">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-[#0c3974]">Our Mission</h3>
              <div className="p-4 rounded-2xl bg-white border border-amber-200 shadow-2xs">
                <p className="text-sm sm:text-base font-extrabold text-amber-900 text-center italic">
                  &ldquo;Building Independent & Strong Way to Achieve Success&rdquo;
                </p>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Providing disciplined academic rigor, personal faculty attention, regular mock evaluations, and complete professional guidance to turn every student&apos;s potential into rank-holding success.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Core Advantages Banner */}
      <section className="py-16 bg-[#0c3974] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-400/20 px-3.5 py-1 rounded-full border border-amber-400/30">
              Why Students Choose Biswas
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              State-of-the-Art Learning Environment
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 space-y-3">
              <Building2 className="w-8 h-8 text-amber-400" />
              <h3 className="text-base font-bold text-white">AC Classrooms</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Air-conditioned classrooms equipped with modern amenities and comfortable furniture for a distraction-free environment.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 space-y-3">
              <Users className="w-8 h-8 text-blue-400" />
              <h3 className="text-base font-bold text-white">Practicing CA Faculty</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Learn directly from active Chartered Accountants and Cost Accountants bringing real audit insights to class.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 space-y-3">
              <BookOpen className="w-8 h-8 text-emerald-400" />
              <h3 className="text-base font-bold text-white">Library & Tech Lab</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Extensive repository of accounting reference books, video lectures, and hands-on Tally/GST software training.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 space-y-3">
              <ShieldCheck className="w-8 h-8 text-purple-400" />
              <h3 className="text-base font-bold text-white">Boys & Girls Hostels</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Secure, disciplined hostel accommodation with high security and nutritious food for outstation students.
              </p>
            </div>
          </div>

          <div className="text-center pt-4">
            <button
              onClick={() => setIsEnquiryOpen(true)}
              className="bg-[#0c3974] hover:bg-[#08264d] text-white font-extrabold text-xs sm:text-sm px-8 py-4 rounded-2xl shadow-xl transition-all inline-flex items-center gap-2 cursor-pointer"
            >
              Enquire Admission & Academic Counselling <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* Enquiry Form Modal */}
      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        preselectedCourse="About Biswas - General Admission"
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
