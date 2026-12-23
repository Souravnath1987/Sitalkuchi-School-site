import React from 'react';
import { Section } from './Section';

export function About() {
  return (
    <Section id="about" className="bg-section-gerua-gold border-b border-ink-900/15">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heritage Monograph */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-900 mb-3">
              01 · Heritage & Mission
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-ink-900 mb-8">
              Two decades of quiet academic excellence in Cooch Behar.
            </h2>

            <div className="space-y-6 text-[16px] text-slate-muted leading-[1.8] max-w-[64ch]">
              <p className="first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:text-ink-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
                Established in the year 2001, Sitalkuchi High School has stood as a beacon of learning and cultural development in Cooch Behar. Over the past two decades, we have dedicated ourselves to providing accessible, high-quality education to the youth of our community, empowering them to pursue their dreams with confidence and integrity.
              </p>
              <p>
                Our core values are rooted in discipline, creativity, and mutual respect. We believe that education extends far beyond textbooks. Through a balanced approach that nurtures both intellectual curiosity and character building, we strive to shape well-rounded individuals ready to face the challenges of tomorrow.
              </p>
              <p>
                Recognized for our strong academic foundation, we are proud to offer the{' '}
                <strong className="font-semibold text-ink-900">
                  Arts Stream at the Higher Secondary level
                </strong>
                , affiliated with the West Bengal Council of Higher Secondary Education (WBCHSE). Our curriculum fosters critical thinking, cultural appreciation, and an enduring love for the humanities.
              </p>
            </div>

            {/* Subtle school motto pull-line */}
            <div className="mt-10 pt-6 border-t border-ink-900/20 flex flex-wrap items-baseline justify-between gap-4">
              <p className="font-serif italic text-xl text-ink-950 font-semibold">
                “Let your light shine”
              </p>
              <span className="text-xs uppercase tracking-[0.12em] text-charcoal font-medium">
                School Motto · Est. 2001
              </span>
            </div>
          </div>

          {/* Right Column: Head Teacher Monograph Card */}
          <div className="lg:col-span-5">
            <article className="bg-white border border-ink-900/10 rounded-xl overflow-hidden shadow-md">
              <div className="aspect-[4/3] w-full bg-paper-warm overflow-hidden relative">
                <img
                  src="/images/21.jpg"
                  alt="Pabitra Barman, Head Teacher / Teacher-in-Charge"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="p-7 sm:p-8">
                <p className="text-xs uppercase tracking-[0.12em] text-brass-600 font-medium mb-1">
                  Head Teacher · Teacher-in-Charge
                </p>
                <h3 className="font-serif text-2xl text-ink-900 mb-5">
                  Pabitra Barman
                </h3>

                <blockquote className="pt-5 border-t border-paper-border font-serif italic text-[17px] leading-relaxed text-charcoal/85">
                  “Education is the most powerful catalyst for positive change. At Sitalkuchi High School, we do not just teach subjects; we ignite minds and nurture the cultural heritage of our community.”
                </blockquote>
              </div>
            </article>
          </div>
        </div>
      </div>
    </Section>
  );
}
