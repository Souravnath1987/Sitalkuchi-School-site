import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Academics', href: '#classes' },
  { name: 'Faculty', href: '#teachers' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Notices', href: '#noticeboard' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const targetId = href.substring(1);
    const el = document.getElementById(targetId);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 border-b ${
        isScrolled
          ? 'bg-nav-shaded backdrop-blur-md border-ink-900/20 shadow-[0_2px_16px_rgba(26,18,11,0.12)]'
          : 'bg-nav-shaded border-ink-900/15'
      }`}
    >
      <div className="h-[3px] w-full bg-tricolor-bar" aria-hidden="true" />
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-ink-900 whitespace-nowrap shrink-0 hover:text-ink-700 transition-colors"
        >
          Sitalkuchi High School
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="group relative py-1 text-sm font-semibold text-charcoal/85 hover:text-ink-900 transition-colors whitespace-nowrap shrink-0"
            >
              {link.name}
              <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-ink-900 scale-x-0 origin-left transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#location"
            onClick={(e) => handleNavClick(e, '#location')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-tricolor-btn rounded-md transition-all whitespace-nowrap shrink-0 shadow-sm"
          >
            Contact Office
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-ink-900 hover:bg-paper-warm transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle reading progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="h-[2.5px] bg-tricolor-bar origin-left w-full"
        aria-hidden="true"
      />

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden absolute top-full left-0 right-0 bg-nav-shaded backdrop-blur-md border-b border-ink-900/20 shadow-lg px-5 py-4"
          >
            <div className="flex flex-col divide-y divide-paper-border/70">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="py-3 text-base font-medium text-ink-900 hover:text-brass-600 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#events"
                onClick={(e) => handleNavClick(e, '#events')}
                className="py-3 text-base font-medium text-ink-900 hover:text-brass-600 transition-colors"
              >
                Events
              </a>
              <a
                href="#merit-list"
                onClick={(e) => handleNavClick(e, '#merit-list')}
                className="py-3 text-base font-medium text-ink-900 hover:text-brass-600 transition-colors"
              >
                Top 10 Merit List (2026)
              </a>
              <a
                href="#location"
                onClick={(e) => handleNavClick(e, '#location')}
                className="py-3 text-base font-medium text-brass-600 hover:text-ink-900 transition-colors"
              >
                Contact Office
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
