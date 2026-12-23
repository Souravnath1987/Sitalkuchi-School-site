import React from 'react';
import { Section } from './Section';
import { ArrowUpRight } from 'lucide-react';

const classGroups = [
  {
    index: '01',
    numeral: 'V – VIII',
    group: 'Middle School',
    subtitle: 'Foundation Years',
    description:
      'Building strong fundamentals across languages, mathematics, and sciences with a steady focus on curiosity, reading habits, and discipline.',
    highlights: ['Core Humanities & Science', 'Co-curricular Foundations'],
  },
  {
    index: '02',
    numeral: 'IX – X',
    group: 'Secondary',
    subtitle: 'Madhyamik (WBBSE)',
    description:
      'Structured preparation for the West Bengal board examinations, emphasizing conceptual clarity, regular assessment, and analytical thinking.',
    highlights: ['Board Examination Readiness', 'Science & Arts Fundamentals'],
  },
  {
    index: '03',
    numeral: 'XI – XII',
    group: 'Higher Secondary',
    subtitle: 'Arts Stream (WBCHSE)',
    description:
      'Specialized humanities and vocational education fostering critical inquiry, Bengali & English literature, history, geography, and social sciences.',
    highlights: ['WBCHSE Affiliated', 'Dedicated Vocational Training'],
  },
];

export function Classes() {
  return (
    <Section id="classes" className="bg-section-cream-green border-b border-ink-900/15">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-900 mb-3">
              02 · Academic Structure
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink-900 leading-tight">
              A complete pathway from foundational learning to higher secondary.
            </h2>
          </div>
          <p className="text-sm text-slate-muted max-w-sm leading-relaxed">
            Carefully paced across eight grades (Class V to Class XII) to support every developmental stage and board milestone.
          </p>
        </div>

        <div className="grid md:grid-cols-3 border border-ink-900/12 rounded-xl overflow-hidden bg-white shadow-md divide-y md:divide-y-0 md:divide-x divide-[#eed9c2]">
          {classGroups.map((cls) => (
            <article
              key={cls.index}
              className="group p-8 sm:p-9 flex flex-col justify-between transition-all duration-200 hover:bg-tricolor-deep"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="text-xs font-medium tracking-[0.14em] text-brass-600 group-hover:text-brass-400 tabular-nums">
                    {cls.index}
                  </span>
                  <span className="text-xs text-slate-muted group-hover:text-paper/70">
                    {cls.subtitle}
                  </span>
                </div>

                <h3 className="font-serif text-3xl text-ink-900 group-hover:text-paper transition-colors mb-2 tabular-nums">
                  Class {cls.numeral}
                </h3>
                <p className="text-sm font-medium text-brass-600 group-hover:text-brass-400 mb-5 transition-colors">
                  {cls.group}
                </p>

                <p className="text-sm text-slate-muted group-hover:text-paper/80 leading-relaxed transition-colors mb-8">
                  {cls.description}
                </p>
              </div>

              <div className="pt-5 border-t border-paper-border group-hover:border-paper/15 flex items-center justify-between gap-2 text-xs text-slate-muted group-hover:text-paper/70 transition-colors">
                <span>{cls.highlights.join(' · ')}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-brass-500 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
