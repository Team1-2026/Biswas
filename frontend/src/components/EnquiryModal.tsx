'use client';

import React, { useState } from 'react';
import { X, Send, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import { submitEnquiryApi } from '@/lib/api';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedCourse?: string;
}

const BASE_COURSE_OPTIONS: { value: string; label: string }[] = [
  { value: 'CA (Chartered Accountancy)', label: 'CA (Chartered Accountancy)' },
  { value: 'CMA (Cost & Management Accounting)', label: 'CMA (Cost & Management Accounting)' },
  { value: 'Integrated Programmes (CA/CMA + B.Com)', label: 'Integrated Programmes (CA/CMA + B.Com)' },
  { value: 'CA Foundation', label: 'CA Foundation' },
  { value: 'CA Intermediate', label: 'CA Intermediate' },
  { value: 'CA Final', label: 'CA Final' },
  { value: 'CMA Foundation', label: 'CMA Foundation' },
  { value: 'CMA CAT', label: 'CMA CAT' },
  { value: 'CMA Intermediate', label: 'CMA Intermediate' },
  { value: 'CMA Final', label: 'CMA Final' },
  { value: 'General Admission Query', label: 'General Admission Query' },
];

export default function EnquiryModal({ isOpen, onClose, preselectedCourse }: EnquiryModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState(preselectedCourse || 'CA (Chartered Accountancy)');
  const [prevPreselected, setPrevPreselected] = useState(preselectedCourse);
  const [message, setMessage] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Dynamically configure options based on the active/preselected course
  const courseOptions = React.useMemo(() => {
    // When clicking IGNOU, show IGNOU B.Com Support at the top and exclude Open University
    if (course === 'IGNOU B.Com Support') {
      return [
        { value: 'IGNOU B.Com Support', label: 'IGNOU B.Com Support' },
        ...BASE_COURSE_OPTIONS,
      ];
    }

    // When clicking Open University, show Open University B.Com Support at the top and exclude IGNOU
    if (course === 'Open University B.Com Support') {
      return [
        { value: 'Open University B.Com Support', label: 'Open University B.Com Support' },
        ...BASE_COURSE_OPTIONS,
      ];
    }

    // For any other preselected course (e.g. CA Foundation), prioritize it at top of base options
    const selectedOpt = BASE_COURSE_OPTIONS.find((o) => o.value === course);
    const otherOpts = BASE_COURSE_OPTIONS.filter((o) => o.value !== course);
    if (selectedOpt) {
      return [selectedOpt, ...otherOpts];
    }
    if (course) {
      return [{ value: course, label: course }, ...otherOpts];
    }
    return BASE_COURSE_OPTIONS;
  }, [course]);

  if (preselectedCourse !== prevPreselected) {
    setPrevPreselected(preselectedCourse);
    if (preselectedCourse) {
      setCourse(preselectedCourse);
    }
  }

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const res = await submitEnquiryApi({
        name,
        phone,
        email,
        course_interested: course,
        message,
      });

      if (res.success) {
        setSuccessMessage(res.message || 'Enquiry submitted successfully!');
        setName('');
        setPhone('');
        setEmail('');
        setMessage('');
      } else {
        setErrorMessage(res.errors ? Object.values(res.errors).flat().join(' ') : 'Failed to submit enquiry.');
      }
    } catch (err) {
      setErrorMessage('Something went wrong. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-5 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200 border border-slate-100">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 sm:top-6 right-4 sm:right-6 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>


        {/* Modal Header */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-[#f59e0b] text-xs font-bold uppercase tracking-wider mb-2 border border-amber-200">
            <Sparkles className="w-3.5 h-3.5" /> Admissions Open
          </div>
          <h3 className="text-2xl font-extrabold text-[#0e2a47]">
            Make an Enquiry
          </h3>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Fill in your details and our academic counselors will reach out to you shortly.
          </p>
        </div>

        {/* Success Alert */}
        {successMessage ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-3">
            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-emerald-900">Enquiry Received!</h4>
            <p className="text-xs text-emerald-700 font-medium leading-relaxed">
              {successMessage}
            </p>
            <button
              onClick={() => { setSuccessMessage(null); onClose(); }}
              className="mt-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-6 py-2.5 rounded-full transition-colors"
            >
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {errorMessage && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold rounded-xl">
                {errorMessage}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                Course Interested
              </label>
              <select
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] bg-white text-slate-800 cursor-pointer"
              >
                {course && !courseOptions.some((o) => o.value === course) && (
                  <option value={course}>{course}</option>
                )}
                {courseOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                Message or Query
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask us about batch timings, fee structures, or syllabus..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#0c3974] hover:bg-[#08264d] text-white font-semibold py-3.5 rounded-xl shadow-md transition-all disabled:opacity-50 mt-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" /> Submitting...
                </>
              ) : (
                <>
                  Submit Enquiry <Send className="w-4 h-4" />
                </>
              )}
            </button>

          </form>
        )}

      </div>
    </div>
  );
}
