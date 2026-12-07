'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import EnquiryModal from '@/components/EnquiryModal';
import {
  GALLERY_CATEGORIES,
  DEFAULT_GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem as StaticGalleryItem
} from '@/lib/galleryData';
import { fetchGalleryApi, getStorageUrl } from '@/lib/api';
import {
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  FolderOpen,
  Play,
  Pause,
  Maximize2,
  Minimize2,
  ImageIcon
} from 'lucide-react';

export default function CategoryGalleryPage() {
  const params = useParams();
  const rawCategory = (params?.category as string) || 'all';
  const decodedCategory = decodeURIComponent(rawCategory).trim().toLowerCase();

  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const sliderRef = useRef<HTMLDivElement>(null);
  const thumbnailsRef = useRef<HTMLDivElement>(null);

  const isAll = decodedCategory === 'all';

  // Initial default items for instant first paint
  const initialCategoryPhotos = useMemo(() => {
    if (isAll) return DEFAULT_GALLERY_ITEMS;
    const targetKey = decodedCategory.toLowerCase();
    return DEFAULT_GALLERY_ITEMS.filter((item) => {
      const itemCat = (item.category || '').toLowerCase();
      return (
        itemCat === targetKey ||
        itemCat.replace(/\s+/g, '-') === targetKey.replace(/\s+/g, '-') ||
        (targetKey === 'onam' && itemCat.includes('onam')) ||
        (targetKey === 'xmas' && (itemCat.includes('xmas') || itemCat.includes('christmas'))) ||
        (targetKey === 'awards' && (itemCat.includes('award') || itemCat.includes('felicitation') || itemCat.includes('rank'))) ||
        (targetKey === 'anniversary' && itemCat.includes('anniversary')) ||
        (targetKey === 'inauguration' && itemCat.includes('inaugurat')) ||
        (targetKey === 'classes' && (itemCat.includes('class') || itemCat.includes('campus'))) ||
        (targetKey === 'results' && itemCat.includes('result'))
      );
    });
  }, [decodedCategory, isAll]);

  const [photos, setPhotos] = useState<StaticGalleryItem[]>(initialCategoryPhotos);
  const [dynamicCategoryMeta, setDynamicCategoryMeta] = useState<{
    title?: string;
    description?: string;
    badge?: string;
    thumbnail?: string;
  } | null>(null);

  // Synchronize when route category changes
  useEffect(() => {
    setPhotos(initialCategoryPhotos);
    setDynamicCategoryMeta(null);
  }, [initialCategoryPhotos]);

  // Load from API to include any newly added images from admin
  useEffect(() => {
    fetchGalleryApi(isAll ? undefined : decodedCategory)
      .then((serverItems) => {
        if (!serverItems || serverItems.length === 0) return;

        const mappedServer: StaticGalleryItem[] = serverItems.map((item) => ({
          id: item.id,
          title: item.title,
          category: item.category,
          categoryLabel: item.category_label || item.category,
          image: getStorageUrl(item.image_url),
          description: item.description || '',
          year: item.year || '',
          badge: item.badge || '',
          order: item.order || 0,
        }));

        if (isAll) {
          const seen = new Set<string>();
          const uniqueServer = mappedServer.filter((item) => {
            if (!item.image || seen.has(item.image)) return false;
            seen.add(item.image);
            return true;
          });
          const uniqueDefaults = DEFAULT_GALLERY_ITEMS.filter((d) => !seen.has(d.image));
          setPhotos([...uniqueServer, ...uniqueDefaults]);
          return;
        }

        const targetKey = decodedCategory.toLowerCase();
        const matchingServer = mappedServer.filter((item) => {
          const itemCat = (item.category || '').toLowerCase();
          return (
            itemCat === targetKey ||
            itemCat.replace(/\s+/g, '-') === targetKey.replace(/\s+/g, '-') ||
            (targetKey === 'onam' && itemCat.includes('onam')) ||
            (targetKey === 'xmas' && (itemCat.includes('xmas') || itemCat.includes('christmas'))) ||
            (targetKey === 'awards' && (itemCat.includes('award') || itemCat.includes('felicitation') || itemCat.includes('rank'))) ||
            (targetKey === 'anniversary' && itemCat.includes('anniversary')) ||
            (targetKey === 'inauguration' && itemCat.includes('inaugurat')) ||
            (targetKey === 'classes' && (itemCat.includes('class') || itemCat.includes('campus'))) ||
            (targetKey === 'results' && itemCat.includes('result'))
          );
        });

        if (matchingServer.length > 0) {
          const first = matchingServer[0];
          setDynamicCategoryMeta({
            title: first.categoryLabel,
            description: first.description,
            badge: first.badge,
            thumbnail: first.image,
          });

          const seen = new Set<string>();
          const uniqueServer = matchingServer.filter((item) => {
            if (!item.image || seen.has(item.image)) return false;
            seen.add(item.image);
            return true;
          });
          const nonDuplicateDefaults = initialCategoryPhotos.filter((d) => !seen.has(d.image));
          setPhotos([...uniqueServer, ...nonDuplicateDefaults]);
        }
      })
      .catch((err) => {
        console.error('Failed to load category photos:', err);
      });
  }, [decodedCategory, isAll, initialCategoryPhotos]);

  // Determine active category object
  const activeCategoryObj: GalleryCategory = useMemo(() => {
    if (isAll) {
      return {
        key: 'all',
        title: 'All Event Photos & Moments',
        shortTitle: 'All Photos',
        categoryLabel: 'Complete Photo Archive',
        thumbnail: photos[0]?.image || '/images/campus_hero_hd.webp',
        description: 'Explore our complete photo archive of student celebrations, academic milestones, convocations, and campus memories at Biswas Institute.',
        badge: 'Full Archive',
        count: photos.length,
      };
    }

    const found = GALLERY_CATEGORIES.find(
      (c) =>
        c.key.toLowerCase() === decodedCategory ||
        c.key.toLowerCase().replace(/\s+/g, '-') === decodedCategory.replace(/\s+/g, '-') ||
        c.shortTitle.toLowerCase() === decodedCategory ||
        c.title.toLowerCase() === decodedCategory
    );

    if (found) {
      return {
        ...found,
        thumbnail: dynamicCategoryMeta?.thumbnail || found.thumbnail,
        count: photos.length,
      };
    }

    const formattedTitle = dynamicCategoryMeta?.title || decodedCategory
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase());

    return {
      key: decodedCategory,
      title: formattedTitle,
      shortTitle: formattedTitle,
      categoryLabel: formattedTitle,
      thumbnail: dynamicCategoryMeta?.thumbnail || photos[0]?.image || '/images/campus_hero_hd.webp',
      description: dynamicCategoryMeta?.description || `Special highlights, moments, and campus event memories from ${formattedTitle}.`,
      badge: dynamicCategoryMeta?.badge || 'Campus Album',
      count: photos.length,
    };
  }, [decodedCategory, isAll, dynamicCategoryMeta, photos]);

  const containedPhotos = photos;

  const totalSlides = containedPhotos.length;

  // Reset slide index when category changes
  useEffect(() => {
    setCurrentIndex(0);
    setIsPlaying(false);
  }, [decodedCategory]);

  const nextSlide = useCallback(() => {
    if (totalSlides === 0) return;
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    if (totalSlides === 0) return;
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Autoplay slideshow
  useEffect(() => {
    if (!isPlaying || totalSlides <= 1) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(interval);
  }, [isPlaying, totalSlides, nextSlide]);

  // Auto-scroll active thumbnail into view
  useEffect(() => {
    if (thumbnailsRef.current && thumbnailsRef.current.children[currentIndex]) {
      (thumbnailsRef.current.children[currentIndex] as HTMLElement).scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [currentIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide, isFullscreen]);

  // Touch gesture handlers for mobile swipe
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    const deltaX = touchStartX.current - touchEndX;
    const deltaY = Math.abs((touchStartY.current || 0) - touchEndY);

    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > deltaY) {
      if (deltaX > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  // Fullscreen support
  const toggleFullscreen = () => {
    if (!sliderRef.current) return;
    if (!document.fullscreenElement) {
      sliderRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const activePhoto = containedPhotos[currentIndex] || containedPhotos[0];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-roboto selection:bg-[#0c3974] selection:text-white">
      {/* Navigation Header */}
      <Navbar onOpenEnquiry={() => setIsEnquiryOpen(true)} />

      {/* Album Header & Breadcrumb */}
      <section className="relative bg-gradient-to-b from-[#eaf3fd] via-[#f1f7fe] to-white text-slate-800 pt-6 sm:pt-8 pb-6 sm:pb-10 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
          {/* Top Bar with Breadcrumbs & Back Link */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500">
              <Link href="/" className="hover:text-[#1d4ed8] transition-colors">Home</Link>
              <span>&gt;</span>
              <Link href="/gallery" className="hover:text-[#1d4ed8] transition-colors">Event Gallery</Link>
              <span>&gt;</span>
              <span className="text-[#0c3974] font-bold">{activeCategoryObj.title}</span>
            </div>

            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0c3974] hover:text-white bg-white hover:bg-[#0c3974] border border-slate-200 px-4 py-2 rounded-full shadow-2xs transition-all w-fit cursor-pointer active:scale-95"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to All Albums
            </Link>
          </div>

          {/* Category Title & Summary */}
          <div className="max-w-4xl space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-[#0c3974] text-[10px] sm:text-xs font-black uppercase tracking-wider">
              <FolderOpen className="w-3.5 h-3.5 text-blue-600" /> {activeCategoryObj.badge || 'EVENT ALBUM'}
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight text-[#0c3974]">
              {activeCategoryObj.title}
            </h1>

            <p className="text-slate-600 text-xs sm:text-base leading-relaxed max-w-3xl">
              {activeCategoryObj.description}
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Category Image Slider Section */}
      <section className="py-6 sm:py-10 bg-slate-900/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
          {totalSlides === 0 ? (
            /* Empty State */
            <div className="text-center py-16 px-4 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="w-16 h-16 rounded-full bg-blue-50 text-[#0c3974] flex items-center justify-center mx-auto shadow-xs">
                <ImageIcon className="w-8 h-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold text-[#0c3974]">No Photos in this Album Yet</h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
                Photos for this category will be uploaded shortly. Please explore our other event albums.
              </p>
              <div className="pt-2">
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 bg-[#0c3974] hover:bg-[#08264d] text-white text-xs font-bold px-6 py-2.5 rounded-full transition-all"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Albums
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Main Slider Frame */}
              <div
                ref={sliderRef}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className={`relative w-full rounded-2xl sm:rounded-3xl bg-slate-950 overflow-hidden shadow-2xl border border-slate-800 select-none ${
                  isFullscreen ? 'fixed inset-0 z-[150] rounded-none border-none' : ''
                }`}
              >
                {/* Main Slide Viewport */}
                <div className={`relative w-full flex items-center justify-center overflow-hidden ${
                  isFullscreen ? 'h-screen' : 'h-[360px] sm:h-[480px] md:h-[560px] lg:h-[620px]'
                }`}>
                  {/* Cinematic Background Blur */}
                  {activePhoto && (
                    <div
                      className="absolute inset-0 bg-cover bg-center filter blur-2xl opacity-25 scale-110 pointer-events-none transition-all duration-700"
                      style={{ backgroundImage: `url(${activePhoto.image})` }}
                    />
                  )}

                  {/* Foreground Slide Image */}
                  {activePhoto && (
                    <img
                      key={activePhoto.id || currentIndex}
                      src={activePhoto.image}
                      alt={activePhoto.title}
                      className="relative z-10 max-h-full max-w-full object-contain transition-opacity duration-300 ease-out"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = activeCategoryObj.thumbnail || '/images/campus_hero_hd.webp';
                      }}
                    />
                  )}

                  {/* Top Bar Inside Slider: Slide Counter & Actions */}
                  <div className="absolute top-3 inset-x-3 sm:top-5 sm:inset-x-5 z-30 flex items-center justify-between text-white pointer-events-none">
                    <div className="flex items-center gap-2 pointer-events-auto">
                      <span className="text-xs font-extrabold bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 shadow-md">
                        {currentIndex + 1} / {totalSlides}
                      </span>
                      {activePhoto?.badge && (
                        <span className="hidden sm:inline-block text-[10px] font-black uppercase tracking-wider bg-amber-500/90 text-white px-3 py-1 rounded-full shadow-md">
                          {activePhoto.badge}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 pointer-events-auto">
                      {/* Autoplay Slideshow Button */}
                      <button
                        onClick={() => setIsPlaying((p) => !p)}
                        className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 sm:px-3.5 py-1.5 rounded-full border backdrop-blur-md shadow-md transition-all cursor-pointer active:scale-95 ${
                          isPlaying
                            ? 'bg-amber-500 text-white border-amber-400'
                            : 'bg-black/60 hover:bg-black/80 text-white border-white/20'
                        }`}
                        title={isPlaying ? 'Pause Autoplay' : 'Start Autoplay Slideshow'}
                      >
                        {isPlaying ? (
                          <>
                            <Pause className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Playing</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Autoplay</span>
                          </>
                        )}
                      </button>

                      {/* Fullscreen Button */}
                      <button
                        onClick={toggleFullscreen}
                        className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/60 hover:bg-black/80 active:scale-95 text-white flex items-center justify-center border border-white/20 backdrop-blur-md transition-all cursor-pointer shadow-md"
                        title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
                      >
                        {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Previous Slide Arrow */}
                  <button
                    onClick={prevSlide}
                    aria-label="Previous Photo"
                    className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md border border-white/25 flex items-center justify-center shadow-2xl transition-all duration-200 hover:scale-105 active:scale-90 cursor-pointer"
                  >
                    <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
                  </button>

                  {/* Next Slide Arrow */}
                  <button
                    onClick={nextSlide}
                    aria-label="Next Photo"
                    className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md border border-white/25 flex items-center justify-center shadow-2xl transition-all duration-200 hover:scale-105 active:scale-90 cursor-pointer"
                  >
                    <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
                  </button>

                  {/* Bottom Caption Overlay */}
                  {activePhoto && (
                    <div className="absolute bottom-0 inset-x-0 z-20 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent p-4 sm:p-6 text-white space-y-1 pt-12">
                      <div className="max-w-3xl">
                        <h3 className="text-sm sm:text-lg md:text-xl font-bold tracking-tight text-white drop-shadow-sm">
                          {activePhoto.title}
                        </h3>
                        {activePhoto.description && (
                          <p className="text-xs sm:text-sm text-slate-300 line-clamp-2 leading-relaxed">
                            {activePhoto.description}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Slider Thumbnail Strip (Jump directly to any slide) */}
              <div className="bg-white rounded-2xl p-3 sm:p-4 border border-slate-200 shadow-xs space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-600 px-1">
                  <span>Photo Thumbnails</span>
                  <span className="text-[11px] text-slate-400 font-medium">
                    Click any thumbnail or use arrow keys
                  </span>
                </div>

                <div
                  ref={thumbnailsRef}
                  className="flex items-center gap-2 sm:gap-3 overflow-x-auto py-1 scroll-smooth no-scrollbar"
                >
                  {containedPhotos.map((item, idx) => {
                    const isActive = idx === currentIndex;
                    return (
                      <button
                        key={item.id || idx}
                        onClick={() => goToSlide(idx)}
                        aria-label={`Jump to photo ${idx + 1}`}
                        className={`relative shrink-0 w-16 sm:w-24 aspect-[4/3] rounded-xl overflow-hidden cursor-pointer transition-all duration-200 ${
                          isActive
                            ? 'ring-3 ring-[#0c3974] ring-offset-2 ring-offset-white scale-105 opacity-100 shadow-md'
                            : 'opacity-60 hover:opacity-100 hover:scale-102 border border-slate-200'
                        }`}
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = activeCategoryObj.thumbnail || '/images/campus_hero_hd.webp';
                          }}
                        />
                        {isActive && (
                          <div className="absolute inset-0 bg-[#0c3974]/20 pointer-events-none" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Explore Other Albums Section */}
      <section className="py-10 sm:py-14 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1d4ed8]">
                EXPLORE MORE MEMORIES
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0c3974] mt-0.5">
                Other Event Albums
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1d4ed8] hover:text-[#0c3974] transition-colors"
            >
              View All Albums <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {GALLERY_CATEGORIES
              .filter((cat) => isAll || cat.key.toLowerCase() !== activeCategoryObj.key.toLowerCase())
              .slice(0, 4)
              .map((cat) => (
                <Link
                  key={cat.key}
                  href={`/gallery/${encodeURIComponent(cat.key)}`}
                  className="group bg-slate-50 hover:bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs hover:shadow-md hover:border-blue-200 transition-all flex items-center gap-3"
                >
                  <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                    <img
                      src={cat.thumbnail}
                      alt={cat.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = activeCategoryObj.thumbnail || '/images/campus_hero_hd.webp';
                      }}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full inline-block mb-1">
                      {cat.badge}
                    </span>
                    <h4 className="text-xs font-bold text-[#0c3974] group-hover:text-[#1d4ed8] truncate transition-colors">
                      {cat.title}
                    </h4>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#1d4ed8] group-hover:translate-x-0.5 transition-all shrink-0" />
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
