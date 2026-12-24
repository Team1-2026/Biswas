'use client';

import React, { createContext, useContext, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import EnquiryModal from '@/components/EnquiryModal';

const EnquiryContext = createContext<() => void>(() => {});

/** Navbar, footer and enquiry popup around the server-rendered blog pages. */
export default function BlogShell({ children }: { children: React.ReactNode }) {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const openEnquiry = () => setEnquiryOpen(true);

  return (
    <EnquiryContext.Provider value={openEnquiry}>
      <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-[#0c3974] selection:text-white">
        <Navbar onOpenEnquiry={openEnquiry} />
        {children}
        <Footer />
        <EnquiryModal isOpen={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
      </div>
    </EnquiryContext.Provider>
  );
}

export function EnquiryButton({ className, children }: { className?: string; children: React.ReactNode }) {
  const openEnquiry = useContext(EnquiryContext);
  return (
    <button type="button" onClick={openEnquiry} className={className}>
      {children}
    </button>
  );
}
