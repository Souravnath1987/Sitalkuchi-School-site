import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Section } from './Section';
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react';

const galleryImages = [
  {
    src: '/images/1002.png',
    alt: '৮০ তম স্বাধীনতা দিবস উদযাপন',
    caption: '৮০ তম স্বাধীনতা দিবস উদযাপন',
    year: '2026',
  },
  {
    src: '/images/1001.png',
    alt: '৮০ তম স্বাধীনতা দিবস উপলক্ষে সাংস্কৃতিক অনুষ্ঠান',
    caption: '৮০ তম স্বাধীনতা দিবস উপলক্ষে সাংস্কৃতিক অনুষ্ঠান',
    year: '2026',
  },
  {
    src: '/images/1000.jpeg',
    alt: '৮০ তম স্বাধীনতা দিবস উপলক্ষে শিক্ষক ও দ্বাদশ শ্রেণীর ছাত্রছাত্রীদের মধ্যে ফুটবল ম্যাচ',
    caption: '৮০ তম স্বাধীনতা দিবস উপলক্ষে শিক্ষক ও দ্বাদশ শ্রেণীর ছাত্রছাত্রীদের মধ্যে ফুটবল ম্যাচ',
    year: '2026',
  },
  {
    src: '/images/200.jpg',
    alt: 'ডঃ শ্যামাপ্রসাদ মুখার্জির জন্মজয়ন্তী উপলক্ষে সাংস্কৃতিক অনুষ্ঠান',
    caption: 'ডঃ শ্যামাপ্রসাদ মুখার্জির জন্মজয়ন্তী উপলক্ষে সাংস্কৃতিক অনুষ্ঠান',
    year: '2026',
  },
  {
    src: '/images/202.jpg',
    alt: 'আন্তর্জাতিক যোগা দিবস',
    caption: 'আন্তর্জাতিক যোগা দিবস',
    year: '2026',
  },
  {
    src: '/images/001.jpg',
    alt: 'অরণ্য সপ্তাহ উদযাপন',
    caption: 'অরণ্য সপ্তাহ উদযাপন',
    year: '2026',
  },
  {
    src: '/images/499.jpeg',
    alt: 'HAR GHAR TIRANGA - উদযাপন',
    caption: 'HAR GHAR TIRANGA - উদযাপন',
    year: '2026',
  },
  {
    src: '/images/321.png',
    alt: 'HAR GHAR TIRANGA Rally',
    caption: 'HAR GHAR TIRANGA Rally',
    year: '2026',
  },
];

export function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight')
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % galleryImages.length));
      if (e.key === 'ArrowLeft')
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + galleryImages.length) % galleryImages.length
        );
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex]);

  return (
    <Section id="gallery" className="bg-section-gerua-gold border-b border-ink-900/15">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-900 mb-3">
              04 · Campus Chronicle
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink-900 leading-tight">
              Moments from campus life & celebrations.
            </h2>
          </div>
          <p className="text-sm text-slate-muted max-w-xs leading-relaxed">
            Select any photograph to open the full exhibition viewer.
          </p>
        </div>

        {/* Curatorial Exhibition Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((img, idx) => (
            <figure
              key={img.src}
              onClick={() => setSelectedIndex(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedIndex(idx);
                }
              }}
              className={`group cursor-pointer flex flex-col bg-white border border-ink-900/10 rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:border-ink-900/35 transition-all duration-200 ${
                idx === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div
                className={`relative overflow-hidden bg-paper-warm w-full ${
                  idx === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-ink-950/0 group-hover:bg-ink-950/25 transition-colors duration-200 flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-10 h-10 rounded-md bg-paper/90 text-ink-900 flex items-center justify-center">
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
              </div>

              <figcaption className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3">
                <p className="text-sm font-semibold text-ink-900 leading-snug font-bengali">
                  {img.caption}
                </p>
                <div className="flex items-center justify-between text-xs text-slate-muted pt-2 border-t border-paper-border/70 tabular-nums">
                  <span>Fig. {String(idx + 1).padStart(2, '0')}</span>
                  <span className="text-brass-600 font-medium">{img.year}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Exhibition Viewer */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-ink-950/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={galleryImages[selectedIndex].caption}
          >
            <div
              className="relative max-w-5xl w-full flex flex-col gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between text-paper/80 text-xs tabular-nums">
                <span>
                  {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                  {String(galleryImages.length).padStart(2, '0')} ·{' '}
                  {galleryImages[selectedIndex].year}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close lightbox"
                  className="w-10 h-10 rounded-md bg-paper/10 hover:bg-paper/20 text-paper flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative bg-ink-900 rounded-xl overflow-hidden max-h-[72vh] flex items-center justify-center">
                <img
                  src={galleryImages[selectedIndex].src}
                  alt={galleryImages[selectedIndex].alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[72vh] w-auto max-w-full object-contain"
                />

                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + galleryImages.length) % galleryImages.length
                    )
                  }
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-md bg-ink-950/70 hover:bg-ink-950/90 text-paper flex items-center justify-center transition-colors border border-paper/15"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % galleryImages.length)
                  }
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-md bg-ink-950/70 hover:bg-ink-950/90 text-paper flex items-center justify-center transition-colors border border-paper/15"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <p className="text-center text-paper text-sm sm:text-base font-medium font-bengali">
                {galleryImages[selectedIndex].caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
