import React from 'react';
import { Section } from './Section';
import { Award } from 'lucide-react';

const topper = {
  name: 'প্রত্যুষ রায় সিংহ',
  className: 'Class X',
  marks: '674',
  image: '/images/000001.png',
};

export function Toppers() {
  return (
    <Section id="toppers" className="bg-section-sunset border-b border-ink-900/15">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="bg-tricolor-deep text-paper rounded-2xl overflow-hidden grid lg:grid-cols-12 items-stretch shadow-lg">
          {/* Portrait Frame */}
          <div className="lg:col-span-5 relative min-h-[340px] sm:min-h-[400px] bg-ink-950 overflow-hidden">
            <img
              src={topper.image}
              alt={topper.name}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Editorial Honour Roll Copy */}
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-brass-400 font-medium mb-4">
              <Award className="w-4 h-4" />
              <span>Honour Roll · {topper.className}</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-paper mb-3 font-bengali">
              {topper.name}
            </h2>

            <p className="text-paper/70 text-sm sm:text-base max-w-lg leading-relaxed mb-8">
              Celebrating academic excellence and dedicated scholarship at Sitalkuchi High School.
            </p>

            <div className="pt-7 border-t border-paper/15 flex flex-wrap items-end gap-x-10 gap-y-4">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-paper/60 mb-1">
                  Marks Secured
                </p>
                <p className="font-serif text-5xl sm:text-6xl font-bold text-brass-400 tabular-nums leading-none">
                  {topper.marks}
                </p>
              </div>
              <div className="pb-1">
                <p className="text-xs uppercase tracking-[0.14em] text-paper/60 mb-1">
                  Examination
                </p>
                <p className="text-base font-medium text-paper">
                  {topper.className} Topper
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
