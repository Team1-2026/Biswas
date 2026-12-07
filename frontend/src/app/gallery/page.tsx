'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import EnquiryModal from '@/components/EnquiryModal';
import {
  GALLERY_CATEGORIES,
  GalleryCategory
} from '@/lib/galleryData';
import { fetchGalleryApi, getStorageUrl } from '@/lib/api';
import {
  Sparkles,
  ArrowRight,
  FolderOpen,
  Layers,
  Award,
  Clock,
  HeartHandshake,
  PartyPopper
} from 'lucide-react';

export default function GalleryPage() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [categories, setCategories] = useState<GalleryCategory[]>(GALLERY_CATEGORIES);

  useEffect(() => {
    fetchGalleryApi()
      .then((items) => {
        if (!items || items.length === 0) return;

        // Group active items by category
        const catMap = new Map<string, typeof items>();
        items.forEach((item) => {
          if (!item.category) return;
          const k = item.category.trim().toLowerCase();
          if (!catMap.has(k)) catMap.set(k, []);
          catMap.get(k)!.push(item);
        });

        // Start with default categories
        const merged: GalleryCategory[] = GALLERY_CATEGORIES.map((def) => {
          const k = def.key.toLowerCase();
          const serverItems = catMap.get(k);
          if (serverItems && serverItems.length > 0) {
            catMap.delete(k);
            const firstImg = serverItems.find((i) => i.image_url);
            return {
              ...def,
              thumbnail: firstImg?.image_url ? getStorageUrl(firstImg.image_url) : def.thumbnail,
              count: serverItems.length,
            };
          }
          return def;
        });

        // Append any new categories created via admin
        catMap.forEach((catItems, catKey) => {
          if (catItems.length === 0) return;
          const first = catItems[0];
          const formattedTitle = first.category_label || catKey.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
          const thumb = first.image_url ? getStorageUrl(first.image_url) : '/images/campus_hero_hd.webp';
          merged.push({
            key: catKey,
            title: formattedTitle,
            shortTitle: formattedTitle,
            categoryLabel: first.category_label || formattedTitle,
            thumbnail: thumb,
            description: first.description || `Special highlights and campus event memories from ${formattedTitle} at Biswas Institute.`,
            badge: first.badge || 'Campus Event',
            count: catItems.length,
          });
        });

        setCategories(merged);
      })
      .catch((err) => {
        console.error('Failed to load gallery categories:', err);
      });
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-roboto font-sans selection:bg-[#0c3974] selection:text-white">
      {/* Navigation Bar */}
      <Navbar onOpenEnquiry={() => setIsEnquiryOpen(true)} />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-[#eaf3fd] via-[#f1f7fe] to-white text-slate-800 pt-6 sm:pt-10 pb-10 sm:pb-14 overflow-hidden border-b border-slate-200">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(29,78,216,0.08),transparent_50%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4 sm:space-y-6">
          {/* Breadcrumb Navigation */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Link href="/" className="hover:text-[#1d4ed8] transition-colors">Home</Link>
            <span>&gt;</span>
            <span className="text-slate-800 font-bold">Event Gallery</span>
          </div>

          {/* Heading & Subtitle */}
          <div className="max-w-3xl space-y-2 sm:space-y-3 pt-1">
            <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-900 text-[10px] sm:text-xs font-black uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" /> EVENT GALLERY &amp; CAMPUS MOMENTS
            </div>
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight text-[#0c3974] pt-0.5">
              Life at Biswas Institute
            </h1>
            <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
              Explore celebrations, annual awards, campus inaugurations, vibrant Onam and Christmas festivities, interactive classroom sessions, and exam rank holders from Biswas Institute. Click on any album to view all photos in an interactive slider.
            </p>
          </div>

          {/* Highlight Cards (Zero image counts or category counts displayed) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 pt-2 max-w-4xl">
            <div className="bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-blue-100 shadow-2xs text-center flex flex-col items-center justify-center">
              <PartyPopper className="w-5 h-5 text-amber-600 mb-1" />
              <span className="block text-sm sm:text-base font-black text-[#0c3974]">Celebrations</span>
              <span className="text-[10px] sm:text-[11px] text-slate-500 font-bold uppercase">Annual Traditions</span>
            </div>
            <div className="bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-blue-100 shadow-2xs text-center flex flex-col items-center justify-center">
              <HeartHandshake className="w-5 h-5 text-blue-600 mb-1" />
              <span className="block text-sm sm:text-base font-black text-blue-700">Campus Life</span>
              <span className="text-[10px] sm:text-[11px] text-slate-500 font-bold uppercase">Vibrant Community</span>
            </div>
            <div className="bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-blue-100 shadow-2xs text-center flex flex-col items-center justify-center">
              <Award className="w-5 h-5 text-emerald-600 mb-1" />
              <span className="block text-sm sm:text-base font-black text-emerald-600">AIR Ranks</span>
              <span className="text-[10px] sm:text-[11px] text-slate-500 font-bold uppercase">Honors &amp; Awards</span>
            </div>
            <div className="bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-blue-100 shadow-2xs text-center flex flex-col items-center justify-center">
              <Clock className="w-5 h-5 text-[#1d4ed8] mb-1" />
              <span className="block text-sm sm:text-base font-black text-[#1d4ed8]">19+ Yrs</span>
              <span className="text-[10px] sm:text-[11px] text-slate-500 font-bold uppercase">Of Excellence</span>
            </div>
          </div>
        </div>
      </section>

      {/* Event Category Album Cards Grid (Clicking navigates to dedicated category slider page) */}
      <section className="py-8 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1d4ed8] mb-1">
                <FolderOpen className="w-3.5 h-3.5" /> Event Categories &amp; Albums
              </div>
              <h2 className="text-xl sm:text-3xl font-extrabold text-[#0c3974]">
                Choose an Album to Explore
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Click on any event album card to open its dedicated page with an interactive slider.
              </p>
            </div>

            <Link
              href="/gallery/all"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-[#0c3974] hover:bg-[#1d4ed8] px-4 py-2.5 rounded-full transition-all cursor-pointer w-fit shadow-xs active:scale-95 shrink-0"
            >
              <Layers className="w-3.5 h-3.5" /> View All Photos Slider
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.key}
                href={`/gallery/${encodeURIComponent(cat.key)}`}
                className="group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200 bg-white hover:border-[#0c3974] hover:shadow-xl hover:-translate-y-0.5 sm:hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between active:scale-[0.98]"
              >
                {/* Category Thumbnail */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <img
                    src={cat.thumbnail}
                    alt={cat.title}
                    width={600}
                    height={450}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                    loading="lazy"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/campus_hero_hd.webp';
                    }}
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                  {/* Top Badge */}
                  <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3">
                    <span className="bg-[#0c3974]/90 backdrop-blur-xs text-white text-[9px] sm:text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-xs">
                      {cat.badge}
                    </span>
                  </div>
                </div>

                {/* Category Card Body */}
                <div className="p-4 sm:p-5 space-y-2 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-extrabold text-[#0c3974] text-sm sm:text-base group-hover:text-[#1d4ed8] transition-colors leading-snug">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 mt-1 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
                    <span className="text-[#0c3974] group-hover:text-[#1d4ed8] transition-colors">
                      Explore Album
                    </span>
                    <span className="text-[#0c3974] group-hover:text-[#1d4ed8] transition-colors flex items-center gap-1.5">
                      <span>View</span>
                      <span className="w-7 h-7 rounded-full bg-blue-50 text-[#0c3974] group-hover:bg-[#0c3974] group-hover:text-white flex items-center justify-center transition-all">
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
      />
    </div>
  );
}
