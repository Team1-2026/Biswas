'use client';

import React from 'react';

interface ContactBarProps {
  phoneNumber?: string;
  whatsappNumber?: string;
  settings?: Record<string, string>;
  onEnquireClick: () => void;
}

export default function ContactBar({
  phoneNumber = "+91 99479 15836",
  whatsappNumber = "+91 94471 25370",
  settings,
  onEnquireClick,
}: ContactBarProps) {
  const instagramUrl = settings?.instagram_url || "https://www.instagram.com/biswas_education?utm_source=ig_web_button_share_sheet&rpxt=ZDNlZDc0MzIxNw==";
  const facebookUrl = settings?.facebook_url || "https://www.facebook.com/share/19zjmRu1AB/";
  const linkedinUrl = settings?.linkedin_url || "https://www.linkedin.com/company/biswas-education/";
  const youtubeUrl = settings?.youtube_url || "https://youtube.com/@ca_cma_biswas?si=T3WX-4hC57CEulPD";

  // Clean WhatsApp number: remove all non-digits, ensure country code 91 is included without duplicating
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

  return (
    <section id="contact" className="bg-[#0b2545] text-white py-3 sm:py-5 lg:py-6 border-t border-blue-900">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 items-center">
          
          {/* 1. Call Us (Row 1 Col 1 on Mobile, Col 1 on Desktop) */}
          <a
            href={`tel:${phoneNumber.replace(/[\s-]/g, '')}`}
            className="flex items-center gap-2 min-[360px]:gap-2.5 sm:gap-3.5 p-1.5 sm:p-3 hover:bg-white/5 rounded-xl sm:rounded-2xl transition-colors group border-r border-b lg:border-b-0 border-blue-800/60 pr-2 min-[360px]:pr-3 sm:pr-4 lg:pr-6 pb-3 lg:pb-0 min-w-0"
          >
            <div className="w-8 h-8 min-[360px]:w-9 min-[360px]:h-9 sm:w-11 sm:h-11 rounded-full border border-blue-400/30 flex items-center justify-center text-blue-300 group-hover:scale-105 transition-transform shrink-0">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <div className="min-w-0">
              <span className="text-[10px] min-[360px]:text-[11px] sm:text-xs font-semibold text-slate-300 block">
                Call Us
              </span>
              <span className="text-xs min-[360px]:text-[13px] sm:text-base lg:text-lg font-extrabold tracking-tight text-white block mt-0.5 truncate">
                {phoneNumber}
              </span>
            </div>
          </a>

          {/* 2. WhatsApp (Row 1 Col 2 on Mobile, Col 2 on Desktop) */}
          <a
            href={`https://wa.me/${cleanWhatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 min-[360px]:gap-2.5 sm:gap-3.5 p-1.5 sm:p-3 hover:bg-white/5 rounded-xl sm:rounded-2xl transition-colors group border-b lg:border-b-0 lg:border-r border-blue-800/60 pl-2 min-[360px]:pl-3 sm:pl-4 lg:px-6 pb-3 lg:pb-0 min-w-0"
          >
            <div className="w-8 h-8 min-[360px]:w-9 min-[360px]:h-9 sm:w-11 sm:h-11 rounded-full border border-blue-400/30 flex items-center justify-center text-blue-300 group-hover:scale-105 transition-transform shrink-0">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </div>
            <div className="min-w-0">
              <span className="text-[10px] min-[360px]:text-[11px] sm:text-xs font-semibold text-slate-300 block">
                WhatsApp
              </span>
              <span className="text-xs min-[360px]:text-[13px] sm:text-base lg:text-lg font-extrabold tracking-tight text-white block mt-0.5 truncate">
                {displayWhatsapp}
              </span>
            </div>
          </a>

          {/* 3. Enquire Now (Row 2 Col 1 on Mobile, Col 3 on Desktop) */}
          <button
            onClick={onEnquireClick}
            className="flex items-center gap-2 min-[360px]:gap-2.5 sm:gap-3.5 p-1.5 sm:p-3 hover:bg-white/5 rounded-xl sm:rounded-2xl transition-colors text-left group w-full cursor-pointer border-r border-blue-800/60 pr-2 min-[360px]:pr-3 sm:pr-4 lg:px-6 pt-3 lg:pt-0 min-w-0"
          >
            <div className="w-8 h-8 min-[360px]:w-9 min-[360px]:h-9 sm:w-11 sm:h-11 rounded-full border border-blue-400/30 flex items-center justify-center text-blue-300 group-hover:scale-105 transition-transform shrink-0">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </div>
            <div className="min-w-0">
              <span className="text-[10px] min-[360px]:text-[11px] sm:text-xs font-semibold text-slate-300 block">
                Enquire Now
              </span>
              <span className="text-[9px] min-[360px]:text-[10px] sm:text-xs font-medium text-slate-300 block mt-0.5 leading-tight truncate">
                We will get back to you
              </span>
            </div>
          </button>

          {/* 4. Social Media Icons (Row 2 Col 2 on Mobile, Col 4 on Desktop) */}
          <div className="flex flex-col justify-center p-1.5 sm:p-3 pl-1.5 min-[360px]:pl-2.5 sm:pl-4 lg:pl-6 pt-3 lg:pt-0 min-w-0">
            <span className="text-[10px] min-[360px]:text-[11px] sm:text-xs font-semibold text-slate-300 block mb-1 sm:mb-1.5">
              Follow Us
            </span>
            <div className="flex items-center gap-1.5 min-[360px]:gap-2 sm:gap-2.5 flex-nowrap">
              {/* Instagram */}
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 min-[380px]:w-7.5 min-[380px]:h-7.5 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-white text-slate-700 hover:text-[#E1306C] hover:border-pink-300 hover:bg-pink-50 flex items-center justify-center transition-all shadow-2xs hover:scale-110 cursor-pointer shrink-0"
                title="Instagram"
                aria-label="Instagram"
              >
                <svg className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>

              {/* Facebook */}
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 min-[380px]:w-7.5 min-[380px]:h-7.5 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-white text-slate-700 hover:text-[#1877F2] hover:border-blue-300 hover:bg-blue-50 flex items-center justify-center transition-all shadow-2xs hover:scale-110 cursor-pointer shrink-0"
                title="Facebook"
                aria-label="Facebook"
              >
                <svg className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 min-[380px]:w-7.5 min-[380px]:h-7.5 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-white text-slate-700 hover:text-[#0A66C2] hover:border-sky-300 hover:bg-sky-50 flex items-center justify-center transition-all shadow-2xs hover:scale-110 cursor-pointer shrink-0"
                title="LinkedIn"
                aria-label="LinkedIn"
              >
                <svg className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                </svg>
              </a>

              {/* YouTube */}
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 min-[380px]:w-7.5 min-[380px]:h-7.5 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-white text-slate-700 hover:text-[#FF0000] hover:border-red-300 hover:bg-red-50 flex items-center justify-center transition-all shadow-2xs hover:scale-110 cursor-pointer shrink-0"
                title="YouTube"
                aria-label="YouTube"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"
                  />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#FFFFFF" />
                </svg>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
