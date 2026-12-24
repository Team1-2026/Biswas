'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, ChevronDown, Menu, X, BookOpen, GraduationCap, ChevronRight } from 'lucide-react';

interface NavbarProps {
  onOpenEnquiry: () => void;
}

export default function Navbar({ onOpenEnquiry }: NavbarProps) {
  const pathname = usePathname() || '';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [coursesDropdown, setCoursesDropdown] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [integratedSubmenuOpen, setIntegratedSubmenuOpen] = useState(false);
  const [mobileIntegratedOpen, setMobileIntegratedOpen] = useState(false);

  // Active navigation matching
  const isHome = pathname === '/';
  const isCa = pathname.startsWith('/ca-courses') || pathname.startsWith('/ca-coaching');
  const isCma = pathname.startsWith('/cma-courses') || pathname.startsWith('/cma-course');
  const isCaBcom = pathname === '/ca-bcom' || pathname === '/ca-bcom-coaching';
  const isCmaBcom = pathname === '/cma-bcom' || pathname === '/cma-bcom-coaching';
  const isIntegrated = isCaBcom || isCmaBcom;
  const isCourses = isCa || isCma || isIntegrated;
  const isFaculty = pathname.startsWith('/faculty');
  const isGallery = pathname.startsWith('/gallery') || pathname.startsWith('/event-gallery');
  const isAbout = pathname.startsWith('/about-us') || pathname.startsWith('/about-biswas');
  const isContact = pathname.startsWith('/contact-us') || pathname.startsWith('/contact');
  const isBlog = pathname.startsWith('/blog');
  const isDemoClasses = pathname.startsWith('/demo-classes');
  const isAdmin = pathname.startsWith('/admin');

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0 py-1">
            <img
              src="/images/biswas_icon_only.webp"
              alt="Biswas Institute"
              width={40}
              height={40}
              decoding="async"
              className="h-8 sm:h-10 w-auto object-contain"
            />
            <div className="flex flex-col justify-center">
              <span className="text-xs sm:text-base font-black tracking-wider text-[#0c3974] leading-none uppercase font-sans">
                BISWAS INSTITUTE
              </span>
              <span className="text-[7.5px] sm:text-[9px] font-extrabold tracking-widest text-slate-500 uppercase leading-none mt-1">
                EDUCATION FOR A BRIGHTER TOMORROW
              </span>
            </div>
          </Link>




          {/* Center Navigation Links (Desktop/Laptop) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-5 text-[11px] xl:text-xs font-semibold text-slate-700">
            <Link
              href="/"
              className={`py-6 px-1.5 xl:px-2 transition-colors cursor-pointer ${
                isHome
                  ? 'active-nav-link text-[#1d4ed8] font-bold'
                  : 'text-slate-700 hover:text-[#1d4ed8]'
              }`}
            >
              Home
            </Link>
            
            <div
              className={`relative py-6 px-1.5 xl:px-2 ${isCourses ? 'active-nav-link' : ''}`}
              onMouseEnter={() => { setCoursesDropdown(true); setIntegratedSubmenuOpen(true); }}
              onMouseLeave={() => { setCoursesDropdown(false); setIntegratedSubmenuOpen(false); }}
            >
              <button
                className={`flex items-center gap-1 transition-colors cursor-pointer font-semibold ${
                  isCourses ? 'text-[#1d4ed8] font-bold' : 'text-slate-700 hover:text-[#1d4ed8]'
                }`}
              >
                Courses <ChevronDown className={`w-3.5 h-3.5 ${isCourses ? 'text-[#1d4ed8]' : 'text-slate-400'}`} />
              </button>
              
              {coursesDropdown && (
                <div className="absolute top-full left-0 w-64 bg-white rounded-3xl p-3 shadow-2xl border border-slate-100 z-50 animate-in fade-in zoom-in-95 duration-150 space-y-1">
                  <Link
                    href="/ca-courses"
                    className={`block px-4 py-2.5 text-xs font-bold rounded-2xl transition-colors ${
                      isCa ? 'bg-blue-50 text-[#1d4ed8]' : 'text-slate-800 hover:bg-blue-50/50 hover:text-[#1d4ed8]'
                    }`}
                  >
                    CA
                  </Link>
                  <Link
                    href="/cma-courses"
                    className={`block px-4 py-2.5 text-xs font-bold rounded-2xl transition-colors ${
                      isCma ? 'bg-blue-50 text-[#1d4ed8]' : 'text-slate-800 hover:bg-blue-50/50 hover:text-[#1d4ed8]'
                    }`}
                  >
                    CMA
                  </Link>

                  <div className="pt-0.5">
                    <button
                      onClick={() => setIntegratedSubmenuOpen(!integratedSubmenuOpen)}
                      className={`w-full flex items-center justify-between px-4 py-2.5 text-xs font-bold rounded-2xl transition-all cursor-pointer text-left ${
                        isIntegrated || integratedSubmenuOpen
                          ? 'bg-blue-50/80 text-[#1d4ed8]'
                          : 'text-slate-800 hover:bg-blue-50/50 hover:text-[#1d4ed8]'
                      }`}
                    >
                      <span>Integrated Programmes</span>
                      <ChevronRight className={`w-3.5 h-3.5 transition-transform duration-200 ${integratedSubmenuOpen ? 'rotate-90 text-[#1d4ed8]' : 'text-slate-400'}`} />
                    </button>

                    {integratedSubmenuOpen && (
                      <div className="pl-6 pt-2 pb-1 space-y-2 border-l-2 border-slate-100 ml-6 my-1">
                        <Link
                          href="/ca-bcom-coaching"
                          className={`block text-xs font-bold transition-colors ${
                            isCaBcom ? 'text-[#1d4ed8]' : 'text-slate-700 hover:text-[#1d4ed8]'
                          }`}
                        >
                          CA + B.Com
                        </Link>
                        <Link
                          href="/cma-bcom-coaching"
                          className={`block text-xs font-bold transition-colors ${
                            isCmaBcom ? 'text-[#1d4ed8]' : 'text-slate-700 hover:text-[#1d4ed8]'
                          }`}
                        >
                          CMA + B.Com
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/demo-classes"
              className={`py-6 px-1.5 xl:px-2 transition-colors cursor-pointer ${
                isDemoClasses
                  ? 'active-nav-link text-[#1d4ed8] font-bold'
                  : 'text-slate-700 hover:text-[#1d4ed8]'
              }`}
            >
              Demo Classes
            </Link>

            <Link
              href="/faculty"
              className={`py-6 px-1.5 xl:px-2 transition-colors cursor-pointer ${
                isFaculty
                  ? 'active-nav-link text-[#1d4ed8] font-bold'
                  : 'text-slate-700 hover:text-[#1d4ed8]'
              }`}
            >
              Faculty
            </Link>
            <Link
              href="/gallery"
              className={`py-6 px-1.5 xl:px-2 transition-colors cursor-pointer ${
                isGallery
                  ? 'active-nav-link text-[#1d4ed8] font-bold'
                  : 'text-slate-700 hover:text-[#1d4ed8]'
              }`}
            >
              Gallery
            </Link>
            <Link
              href="/blog"
              className={`py-6 px-1.5 xl:px-2 transition-colors cursor-pointer ${
                isBlog
                  ? 'active-nav-link text-[#1d4ed8] font-bold'
                  : 'text-slate-700 hover:text-[#1d4ed8]'
              }`}
            >
              Blog
            </Link>
            <Link
              href="/about-us"
              className={`py-6 px-1.5 xl:px-2 transition-colors cursor-pointer ${
                isAbout
                  ? 'active-nav-link text-[#1d4ed8] font-bold'
                  : 'text-slate-700 hover:text-[#1d4ed8]'
              }`}
            >
              About Us
            </Link>
            <Link
              href="/contact-us"
              className={`py-6 px-1.5 xl:px-2 transition-colors cursor-pointer ${
                isContact
                  ? 'active-nav-link text-[#1d4ed8] font-bold'
                  : 'text-slate-700 hover:text-[#1d4ed8]'
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* Right Action Pill Button (Desktop) */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={onOpenEnquiry}
              className="inline-flex items-center gap-2 bg-[#0c3974] hover:bg-[#08264d] text-white font-bold text-xs px-5 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all active:scale-95 cursor-pointer"
            >
              Enquire Now <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Actions & Menu Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            {!mobileMenuOpen && (
              <button
                onClick={onOpenEnquiry}
                className="text-xs font-bold bg-[#0c3974] hover:bg-[#08264d] text-white px-3.5 py-1.5 rounded-full shadow-xs transition-all active:scale-95 cursor-pointer"
              >
                Enquire
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 sm:top-[72px] bg-white border-b border-slate-200 shadow-2xl max-h-[85vh] overflow-y-auto px-5 py-5 space-y-4 animate-in slide-in-from-top-2 duration-200">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2 text-sm border-b border-slate-100 transition-colors ${
              isHome ? 'text-[#1d4ed8] font-bold' : 'text-slate-700 font-semibold hover:text-[#1d4ed8]'
            }`}
          >
            Home
          </Link>

          {/* Collapsible Mobile Courses Section */}
          <div className="border-b border-slate-100 pb-2">
            <button
              onClick={() => setMobileCoursesOpen(!mobileCoursesOpen)}
              className={`w-full py-2 flex items-center justify-between text-sm font-bold transition-colors ${
                isCourses ? 'text-[#1d4ed8]' : 'text-slate-800'
              }`}
            >
              <span>Courses & Programmes</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileCoursesOpen ? 'rotate-180' : ''} ${isCourses ? 'text-[#1d4ed8]' : 'text-slate-400'}`} />
            </button>

            {mobileCoursesOpen && (
              <div className="mt-1 space-y-1 pl-3 bg-blue-50/50 p-3 rounded-xl border border-blue-100">
                <Link
                  href="/ca-courses"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-2 text-xs font-bold transition-colors ${
                    isCa ? 'text-[#1d4ed8]' : 'text-slate-800 hover:text-[#1d4ed8]'
                  }`}
                >
                  CA
                </Link>
                <Link
                  href="/cma-courses"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-2 text-xs font-bold transition-colors ${
                    isCma ? 'text-[#1d4ed8]' : 'text-slate-800 hover:text-[#1d4ed8]'
                  }`}
                >
                  CMA
                </Link>

                <div className="pt-1">
                  <button
                    onClick={() => setMobileIntegratedOpen(!mobileIntegratedOpen)}
                    className={`w-full py-2 flex items-center justify-between text-xs font-bold transition-colors ${
                      isIntegrated ? 'text-[#1d4ed8]' : 'text-slate-800 hover:text-[#1d4ed8]'
                    }`}
                  >
                    <span>Integrated Programmes</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${mobileIntegratedOpen ? 'rotate-180' : ''} ${isIntegrated ? 'text-[#1d4ed8]' : 'text-slate-400'}`} />
                  </button>

                  {mobileIntegratedOpen && (
                    <div className="pl-3 mt-1 space-y-1 border-l-2 border-blue-200">
                      <Link
                        href="/ca-bcom-coaching"
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block py-1.5 text-xs font-bold transition-colors ${
                          isCaBcom ? 'text-[#1d4ed8]' : 'text-slate-700 hover:text-[#1d4ed8]'
                        }`}
                      >
                        CA + B.Com
                      </Link>
                      <Link
                        href="/cma-bcom-coaching"
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block py-1.5 text-xs font-bold transition-colors ${
                          isCmaBcom ? 'text-[#1d4ed8]' : 'text-slate-700 hover:text-[#1d4ed8]'
                        }`}
                      >
                        CMA + B.Com
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/demo-classes"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2 text-sm border-b border-slate-100 transition-colors ${
              isDemoClasses ? 'text-[#1d4ed8] font-bold' : 'text-slate-700 font-semibold hover:text-[#1d4ed8]'
            }`}
          >
            Demo Classes
          </Link>

          <Link
            href="/faculty"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2 text-sm border-b border-slate-100 transition-colors ${
              isFaculty ? 'text-[#1d4ed8] font-bold' : 'text-slate-700 font-semibold hover:text-[#1d4ed8]'
            }`}
          >
            Faculty
          </Link>

          <Link
            href="/gallery"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2 text-sm border-b border-slate-100 transition-colors ${
              isGallery ? 'text-[#1d4ed8] font-bold' : 'text-slate-700 font-semibold hover:text-[#1d4ed8]'
            }`}
          >
            Gallery
          </Link>

          <Link
            href="/blog"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2 text-sm border-b border-slate-100 transition-colors ${
              isBlog ? 'text-[#1d4ed8] font-bold' : 'text-slate-700 font-semibold hover:text-[#1d4ed8]'
            }`}
          >
            Blog
          </Link>

          <Link
            href="/about-us"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2 text-sm border-b border-slate-100 transition-colors ${
              isAbout ? 'text-[#1d4ed8] font-bold' : 'text-slate-700 font-semibold hover:text-[#1d4ed8]'
            }`}
          >
            About Us
          </Link>

          <Link
            href="/contact-us"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2 text-sm border-b border-slate-100 transition-colors ${
              isContact ? 'text-[#1d4ed8] font-bold' : 'text-slate-700 font-semibold hover:text-[#1d4ed8]'
            }`}
          >
            Contact Us
          </Link>

          <Link
            href="/admin"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2 text-sm border-b border-slate-100 transition-colors ${
              isAdmin ? 'text-[#1d4ed8] font-bold' : 'text-slate-700 font-semibold hover:text-[#1d4ed8]'
            }`}
          >
            Admin Portal
          </Link>

          <div className="pt-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenEnquiry(); }}
              className="w-full flex items-center justify-center gap-2 bg-[#0c3974] hover:bg-[#08264d] text-white font-bold py-3.5 rounded-full shadow-md active:scale-98 cursor-pointer"
            >
              Enquire Now <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

