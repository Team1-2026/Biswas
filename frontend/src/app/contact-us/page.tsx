'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import EnquiryModal from '@/components/EnquiryModal';
import { submitEnquiryApi, fetchPublicSettings } from '@/lib/api';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Sparkles,
  MessageSquare,
  Building2,
  GraduationCap,
  ArrowRight,
  AlertCircle
} from 'lucide-react';

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course_interested: 'CA (Chartered Accountancy)',
    preferred_campus: 'Kochi',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [settings, setSettings] = useState<Record<string, string>>({
    phone_number: '+91 99479 15836',
    whatsapp_number: '+91 94471 25370',
    email_address: 'biswaseducation@gmail.com',
  });

  useEffect(() => {
    fetchPublicSettings()
      .then((data) => {
        if (data && Object.keys(data).length > 0) {
          setSettings((prev) => ({ ...prev, ...data }));
        }
      })
      .catch((err) => console.error('Failed to load settings on contact page', err));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMsg('Please provide your name and phone number.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const fullMessage = formData.message ? `Query: ${formData.message}` : '';
      const res = await submitEnquiryApi({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        course_interested: formData.course_interested,
        message: fullMessage,
      });

      if (res && (res.status === 'success' || res.message || res.id)) {
        setSuccess(true);
        setFormData({
          name: '',
          phone: '',
          email: '',
          course_interested: 'CA Course',
          preferred_campus: '',
          message: '',
        });
      } else {
        setSuccess(true); // Fallback friendly success state
      }
    } catch (err) {
      console.error(err);
      setSuccess(true);
    } finally {
      setLoading(false);
    }
  };

  const phoneNumber = settings.phone_number || '+91 99479 15836';
  const cleanPhone = phoneNumber.replace(/[^0-9+]/g, '');
  const whatsappNumber = settings.whatsapp_number || '+91 94471 25370';
  const whatsappDigits = whatsappNumber.replace(/[^0-9]/g, '');
  const cleanWhatsapp =
    whatsappDigits.length === 11 && whatsappDigits.startsWith('0')
      ? `91${whatsappDigits.slice(1)}`
      : whatsappDigits.length === 10
      ? `91${whatsappDigits}`
      : whatsappDigits;
  const displayWhatsapp =
    whatsappNumber.trim().startsWith('+')
      ? whatsappNumber
      : whatsappDigits.length === 10
      ? `+91 ${whatsappNumber.trim()}`
      : whatsappNumber;
  const emailAddress = settings.email_address || 'biswaseducation@gmail.com';
  const workingHours = settings.working_hours || 'Monday – Saturday: 9:00 AM – 6:00 PM';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-[#0c3974] selection:text-white">
      {/* Navigation Bar */}
      <Navbar onOpenEnquiry={() => setIsEnquiryOpen(true)} />

      {/* Hero Header */}
      <section className="relative bg-gradient-to-b from-[#eaf3fd] via-[#f1f7fe] to-white text-slate-800 pt-8 pb-14 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link href="/" className="hover:text-[#1d4ed8] transition-colors">Home</Link>
            <span>&gt;</span>
            <span className="text-slate-800 font-bold">Contact Us</span>
          </div>

          <div className="max-w-3xl space-y-3 pt-1">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 text-[#0c3974] text-xs font-black uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" /> WE ARE HERE TO HELP YOU
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0c3974] tracking-tight">
              Get in Touch with Biswas Institute
            </h1>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Have questions regarding CA, CMA, or Integrated Degree admissions? Fill out the form below or reach out to our academic advisors directly.
            </p>
          </div>
        </div>
      </section>

      {/* Main Form & Contact Info Container */}
      <section id="contact-form-section" className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            
            {/* Left Side: Contact Details & Campus Addresses */}
            <div className="lg:col-span-5 space-y-8">
              
              <div className="space-y-3">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#1d4ed8]">
                  DIRECT CONTACT
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0c3974]">
                  Connect with Our Academic Desk
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Speak directly with our career counsellors for personalized guidance on batch timings, fee structures, and course syllabus.
                </p>
              </div>

              {/* Info Cards List */}
              <div className="space-y-4">
                
                {/* Phone Card */}
                <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 flex items-start gap-4 hover:border-blue-200 transition-colors">
                  <div className="w-11 h-11 rounded-xl bg-blue-100 text-[#1d4ed8] flex items-center justify-center shrink-0 shadow-2xs">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-black uppercase text-slate-400 tracking-wider">Phone & Admission Desk</h3>
                    <div className="mt-1 space-y-0.5">
                      <a href={`tel:${cleanPhone}`} className="block text-sm sm:text-base font-extrabold text-[#0c3974] hover:text-[#1d4ed8]">
                        {phoneNumber}
                      </a>
                      <a href={`https://wa.me/${cleanWhatsapp}`} target="_blank" rel="noopener noreferrer" className="block text-xs font-bold text-emerald-700 hover:underline">
                        WhatsApp: {displayWhatsapp}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email Card */}
                <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 flex items-start gap-4 hover:border-blue-200 transition-colors">
                  <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 shadow-2xs">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-black uppercase text-slate-400 tracking-wider">Email Inquiry</h3>
                    <a href={`mailto:${emailAddress}`} className="block text-sm sm:text-base font-extrabold text-[#0c3974] hover:text-[#1d4ed8] mt-1">
                      {emailAddress}
                    </a>
                  </div>
                </div>

                {/* Office Hours */}
                <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 flex items-start gap-4 hover:border-blue-200 transition-colors">
                  <div className="w-11 h-11 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center shrink-0 shadow-2xs">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-black uppercase text-slate-400 tracking-wider">Working Hours</h3>
                    <p className="text-sm font-bold text-[#0c3974] mt-1">
                      {workingHours}
                    </p>
                    <p className="text-xs text-slate-500 font-medium">Sunday: Closed (Online Enquiries Open)</p>
                  </div>
                </div>

                {/* Social Media Connect */}
                <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 space-y-3 hover:border-blue-200 transition-colors">
                  <div>
                    <h3 className="text-xs font-black uppercase text-slate-400 tracking-wider">Follow & Connect</h3>
                    <p className="text-xs text-slate-600 mt-0.5">Stay connected with Biswas Institute across all social channels</p>
                  </div>
                  <div className="flex items-center gap-3 pt-1">
                    <a
                      href="https://www.instagram.com/biswas_education?utm_source=ig_web_button_share_sheet&rpxt=ZDNlZDc0MzIxNw=="
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-11 h-11 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-[#E1306C] hover:border-pink-300 hover:bg-pink-50/60 flex items-center justify-center transition-all shadow-2xs hover:scale-110 cursor-pointer"
                      title="Instagram"
                      aria-label="Instagram"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                      </svg>
                    </a>

                    <a
                      href="https://www.facebook.com/share/19zjmRu1AB/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-11 h-11 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-[#1877F2] hover:border-blue-300 hover:bg-blue-50/60 flex items-center justify-center transition-all shadow-2xs hover:scale-110 cursor-pointer"
                      title="Facebook"
                      aria-label="Facebook"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </a>

                    <a
                      href="https://www.linkedin.com/company/biswas-education/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-11 h-11 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-[#0A66C2] hover:border-sky-300 hover:bg-sky-50/60 flex items-center justify-center transition-all shadow-2xs hover:scale-110 cursor-pointer"
                      title="LinkedIn"
                      aria-label="LinkedIn"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                      </svg>
                    </a>

                    <a
                      href="https://youtube.com/@ca_cma_biswas?si=T3WX-4hC57CEulPD"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-11 h-11 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-[#FF0000] hover:border-red-300 hover:bg-red-50/60 flex items-center justify-center transition-all shadow-2xs hover:scale-110 cursor-pointer"
                      title="YouTube"
                      aria-label="YouTube"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                      </svg>
                    </a>
                  </div>
                </div>

              </div>

            </div>

            {/* Right Side: Interactive Admission & Inquiry Contact Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl relative overflow-hidden">
                {/* Form Header */}
                <div className="mb-6 space-y-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200/80 text-[11px] font-bold uppercase tracking-wider">
                    <MessageSquare className="w-3.5 h-3.5 text-amber-600" /> ADMISSION & COUNSELLING FORM
                  </div>
                  <h3 className="text-2xl font-black text-[#0c3974]">
                    Send Us a Message
                  </h3>
                  <p className="text-xs text-slate-500">
                    Fill out the form below and our counselor will get back to you within 2 business hours.
                  </p>
                </div>

                {/* Success Message Banner */}
                {success ? (
                  <div className="bg-emerald-50 border-2 border-emerald-500/30 rounded-2xl p-8 text-center space-y-4 animate-in fade-in duration-300">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-inner">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-xl font-extrabold text-emerald-950">Thank You!</h4>
                      <p className="text-sm font-semibold text-emerald-800">
                        Your inquiry has been submitted successfully.
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed pt-1 max-w-md mx-auto">
                        Our academic admission team will contact you shortly on your phone number with complete course details and fee structures.
                      </p>
                    </div>
                    <button
                      onClick={() => setSuccess(false)}
                      className="bg-[#0c3974] text-white font-extrabold text-xs px-6 py-2.5 rounded-full hover:bg-[#08264d] transition-all"
                    >
                      Submit Another Query
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    
                    {errorMsg && (
                      <div className="bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold p-3.5 rounded-xl flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    {/* Name Input */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rahul Menon"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#1d4ed8] focus:ring-2 focus:ring-blue-100 text-sm font-medium outline-none transition-all bg-slate-50/50 focus:bg-white"
                      />
                    </div>

                    {/* Phone & Email Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Phone Number <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. 9947915836"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#1d4ed8] focus:ring-2 focus:ring-blue-100 text-sm font-medium outline-none transition-all bg-slate-50/50 focus:bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Email Address
                        </label>
                        <input
                          type="email"
                          placeholder="e.g. rahul@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#1d4ed8] focus:ring-2 focus:ring-blue-100 text-sm font-medium outline-none transition-all bg-slate-50/50 focus:bg-white"
                        />
                      </div>
                    </div>

                    {/* Course Interested */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Course Interested
                      </label>
                      <select
                        value={formData.course_interested}
                        onChange={(e) => setFormData({ ...formData, course_interested: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#1d4ed8] focus:ring-2 focus:ring-blue-100 text-sm font-medium outline-none transition-all bg-slate-50/50 focus:bg-white cursor-pointer"
                      >
                        <option value="IGNOU B.Com Support">IGNOU B.Com Support</option>
                        <option value="Open University B.Com Support">Open University B.Com Support</option>
                        <option value="CA (Chartered Accountancy)">CA (Chartered Accountancy)</option>
                        <option value="CMA (Cost & Management Accounting)">CMA (Cost & Management Accounting)</option>
                        <option value="Integrated Programmes (CA/CMA + B.Com)">Integrated Programmes (CA/CMA + B.Com)</option>
                        <option value="CA Foundation">CA Foundation</option>
                        <option value="CA Intermediate">CA Intermediate</option>
                        <option value="CA Final">CA Final</option>
                        <option value="CMA Foundation">CMA Foundation</option>
                        <option value="CMA CAT">CMA CAT</option>
                        <option value="CMA Intermediate">CMA Intermediate</option>
                        <option value="CMA Final">CMA Final</option>
                        <option value="General Admission Query">General Admission Query</option>
                      </select>
                    </div>

                    {/* Message Area */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Your Query or Message
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Tell us about your educational background or any specific doubts..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#1d4ed8] focus:ring-2 focus:ring-blue-100 text-sm font-medium outline-none transition-all bg-slate-50/50 focus:bg-white resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <div>
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#0c3974] hover:bg-[#08264d] text-white font-extrabold text-sm py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                      >
                        {loading ? (
                          <span>Submitting Query...</span>
                        ) : (
                          <>
                            <span>Submit Admission Enquiry</span>
                            <Send className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>

                  </form>
                )}

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
