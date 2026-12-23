import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Phone, MapPin } from 'lucide-react';

const showcaseSlides = [
  {
    src: '/images/499.jpeg',
    alt: 'Har Ghar Tiranga celebration at Sitalkuchi High School',
    caption: 'Har Ghar Tiranga Celebration · 2026',
  },
  {
    src: '/images/202323314_4072398836208833_4744540725783205416_n.jpg',
    alt: 'Sitalkuchi High School Campus Grounds',
    caption: 'Main Campus Grounds · Sitalkuchi',
  },
  {
    src: '/images/203.jpg',
    alt: 'Students participating in school activities',
    caption: 'Vibrant Student Life & Community',
  },
  {
    src: '/images/201.jpg',
    alt: 'Cultural gathering at Sitalkuchi High School',
    caption: 'Heritage & Cultural Programmes',
  },
];

const keyMetrics = [
  { value: '25+', label: 'Years of Legacy', sub: 'Since 2001' },
  { value: '2,300+', label: 'Enrolled Students', sub: 'Co-educational' },
  { value: '8', label: 'Academic Grades', sub: 'Classes V to XII' },
  { value: '19', label: 'Dedicated Staff', sub: 'Faculty & Support' },
];

export function Hero() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % showcaseSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handlePrev = () =>
    setCurrent((prev) => (prev - 1 + showcaseSlides.length) % showcaseSlides.length);
  const handleNext = () =>
    setCurrent((prev) => (prev + 1) % showcaseSlides.length);

  return (
    <section id="home" className="bg-tricolor-hero border-b border-paper-border">
      {/* Main Split Editorial Hero */}
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-ink-900 mb-5">
                Est. 2001 · Cooch Behar, West Bengal
              </p>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-[clamp(2.4rem,4.2vw,3.75rem)] leading-[1.08] tracking-tight text-ink-900 mb-6"
              >
                Nurturing Minds,{' '}
                <span className="italic text-tricolor-gradient block mt-1">
                  Shaping the Future.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="text-base sm:text-[17px] text-slate-muted leading-relaxed max-w-[46ch] mb-8"
              >
                A government-sponsored, co-educational Higher Secondary school dedicated to academic clarity, character, and the cultural heritage of Sitalkuchi.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-4 mb-10"
              >
                <button
                  type="button"
                  onClick={() => scrollTo('noticeboard')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-tricolor-btn rounded-md transition-all whitespace-nowrap shadow-sm"
                >
                  Official Noticeboard
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo('gallery')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-ink-950 bg-white/85 border border-ink-900/20 rounded-md hover:bg-white transition-colors whitespace-nowrap"
                >
                  Campus Gallery
                </button>
              </motion.div>
            </div>

            {/* Institutional Accreditation Line */}
            <div className="pt-6 border-t border-ink-900/20 space-y-2.5 text-xs text-charcoal">
              <p className="font-semibold text-ink-950">
                Govt. Sponsored Co-educational Institution · WBBSE & WBCHSE
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums font-medium">
                <span>Index No. 04-042</span>
                <span aria-hidden="true" className="text-ink-900">·</span>
                <span>H.S. Code 110169</span>
                <span aria-hidden="true" className="text-ink-900">·</span>
                <span>Classes V to XII</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 font-medium">
                <a
                  href="tel:7063079183"
                  className="inline-flex items-center gap-1.5 hover:text-ink-900 transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-ink-900" />
                  7063079183
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-ink-900" />
                  Sitalkuchi – 736158
                </span>
              </div>
            </div>
          </div>

          {/* Right Media Showcase Column */}
          <div
            className="lg:col-span-7 relative rounded-xl overflow-hidden bg-ink-900 min-h-[340px] sm:min-h-[440px] lg:min-h-[500px] lg:h-full"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={showcaseSlides[current].src}
                src={showcaseSlides[current].src}
                alt={showcaseSlides[current].alt}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center"
                initial={{ opacity: 0.25, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              />
            </AnimatePresence>

            {/* Measured dark scrim for legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/15 to-transparent pointer-events-none" />

            {/* Showcase Bottom Caption & Controls */}
            <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7 flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-brass-300 font-medium mb-1 tabular-nums">
                  {String(current + 1).padStart(2, '0')} / {String(showcaseSlides.length).padStart(2, '0')}
                </p>
                <p className="font-serif text-lg sm:text-xl text-paper leading-snug">
                  {showcaseSlides[current].caption}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous campus photograph"
                  className="w-10 h-10 rounded-md bg-paper/15 hover:bg-paper/25 backdrop-blur-sm text-paper flex items-center justify-center transition-colors border border-paper/20"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next campus photograph"
                  className="w-10 h-10 rounded-md bg-paper/15 hover:bg-paper/25 backdrop-blur-sm text-paper flex items-center justify-center transition-colors border border-paper/20"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Institutional Ledger */}
      <div className="bg-tricolor-deep text-paper">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-paper/12">
            {keyMetrics.map((metric, idx) => (
              <div
                key={metric.label}
                className={`py-7 sm:py-9 ${
                  idx % 2 === 1 ? 'pl-6 lg:pl-8' : 'pr-4 lg:pr-8'
                } ${idx >= 2 ? 'lg:pl-8' : ''}`}
              >
                <div className="font-serif text-3xl sm:text-4xl font-semibold text-brass-400 tabular-nums tracking-tight mb-1">
                  {metric.value}
                </div>
                <div className="text-sm font-medium text-paper">
                  {metric.label}
                </div>
                <div className="text-xs text-paper/60 mt-0.5">
                  {metric.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
