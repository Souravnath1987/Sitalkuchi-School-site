import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-footer-shaded text-paper pb-10">
      <div className="h-[3px] w-full bg-tricolor-bar mb-16" aria-hidden="true" />
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-paper/12">
          {/* School Identity */}
          <div className="lg:col-span-5">
            <p className="font-serif text-2xl font-semibold text-paper tracking-tight mb-2">
              Sitalkuchi High School
            </p>
            <p className="text-xs text-brass-400 tracking-wide mb-5 tabular-nums">
              Est. 2001 · Index No. 04-042 · H.S. Code 110169
            </p>
            <p className="text-sm text-paper/65 leading-relaxed max-w-sm">
              A government-sponsored, co-educational Higher Secondary school committed to academic clarity, character, and cultural heritage in Cooch Behar, West Bengal.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-brass-400 mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-paper/70">
              <li><a href="#about" className="hover:text-paper transition-colors">About Us</a></li>
              <li><a href="#classes" className="hover:text-paper transition-colors">Academics</a></li>
              <li><a href="#teachers" className="hover:text-paper transition-colors">Faculty</a></li>
              <li><a href="#merit-list" className="hover:text-paper transition-colors">Top 10 Merit List</a></li>
            </ul>
          </div>

          {/* Campus */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-brass-400 mb-4">
              Campus
            </h3>
            <ul className="space-y-2.5 text-sm text-paper/70">
              <li><a href="#gallery" className="hover:text-paper transition-colors">Gallery</a></li>
              <li><a href="#events" className="hover:text-paper transition-colors">Events</a></li>
              <li><a href="#noticeboard" className="hover:text-paper transition-colors">Noticeboard</a></li>
              <li><a href="#location" className="hover:text-paper transition-colors">Visit & Map</a></li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-brass-400 mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-paper/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brass-400 shrink-0 mt-0.5" />
                <span>Sitalkuchi, Cooch Behar, WB – 736158</span>
              </li>
              <li>
                <a
                  href="tel:7063079183"
                  className="flex items-center gap-2.5 hover:text-paper transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-brass-400 shrink-0" />
                  <span>7063079183</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:sitalkuchihighschoolcoob@gmail.com"
                  className="flex items-center gap-2.5 hover:text-paper transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-brass-400 shrink-0" />
                  <span>sitalkuchihighschoolcoob@gmail.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-paper/50">
          <p>&copy; {new Date().getFullYear()} Sitalkuchi High School. All rights reserved.</p>
          <p className="text-paper/65">Affiliated to WBBSE & WBCHSE</p>
        </div>
      </div>
    </footer>
  );
}
