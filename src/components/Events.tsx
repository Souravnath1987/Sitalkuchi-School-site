import React, { useState } from 'react';
import { Section } from './Section';
import { MapPin, Clock, ChevronDown, ChevronUp } from 'lucide-react';

const events = [
  {
    day: '26',
    month: 'Jul',
    title: 'কার্গিল বিজয় দিবস',
    desc: `২৬শে জুলাই আমরা কার্গিল বিজয় দিবস পালন করি। ১৯৯৯ সালে কার্গিল যুদ্ধে ভারতের সাহসী সেনাবাহিনী অসীম বীরত্ব, ত্যাগ ও দেশপ্রেমের পরিচয় দিয়ে দেশের সার্বভৌমত্ব রক্ষা করেছিলেন। বহু বীর সেনা নিজের জীবন উৎসর্গ করে আমাদের নিরাপদ ভবিষ্যৎ নিশ্চিত করেছেন। তাঁদের এই আত্মত্যাগের জন্য আমরা চিরকাল কৃতজ্ঞ থাকব।

কার্গিল বিজয় দিবস কেবল একটি ঐতিহাসিক বিজয়ের স্মারক নয়; এটি আমাদের শেখায়—দেশপ্রেম, কর্তব্যনিষ্ঠা, সাহস, শৃঙ্খলা এবং ঐক্যের মূল্য কতটা মহান। দেশের প্রতি ভালোবাসা শুধু যুদ্ধক্ষেত্রে নয়, বরং নিজের দায়িত্ব সততা ও নিষ্ঠার সঙ্গে পালন করার মধ্যেও প্রকাশ পায়।

আজকের এই দিনে আমরা সকল বীর শহিদকে গভীর শ্রদ্ধার সঙ্গে স্মরণ করি এবং তাঁদের পরিবারের প্রতিও সম্মান জ্ঞাপন করি। আসুন, আমরা প্রত্যেকে একজন দায়িত্বশীল, সৎ ও দেশপ্রেমিক নাগরিক হিসেবে নিজেকে গড়ে তোলার অঙ্গীকার করি।

জয় হিন্দ।

ধন্যবাদ।`,
    time: '10:30 AM',
    location: 'School Grounds',
  },
  {
    day: '15',
    month: 'Aug',
    title: 'Independence Day Celebration',
    desc: "Flag hoisting ceremony followed by cultural performances by students honoring our nation's heritage.",
    time: '08:00 AM',
    location: 'School Grounds',
  },
];

interface EventItem {
  day: string;
  month: string;
  title: string;
  desc: string;
  time: string;
  location: string;
}

const EventCard: React.FC<{ event: EventItem }> = ({ event }) => {
  const [expanded, setExpanded] = useState(false);
  const isLong = event.desc.length > 150;

  return (
    <article className="bg-white border border-ink-900/10 rounded-xl p-7 sm:p-9 flex flex-col sm:flex-row gap-6 sm:gap-8 shadow-sm hover:shadow-md hover:border-ink-900/30 transition-all duration-200">
      {/* Typographic Date Column */}
      <div className="sm:w-24 shrink-0 sm:border-r sm:border-paper-border sm:pr-6 flex sm:flex-col items-baseline sm:items-start gap-2 sm:gap-0">
        <span className="font-serif text-4xl sm:text-5xl font-semibold text-ink-900 leading-none tabular-nums">
          {event.day}
        </span>
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-600 sm:mt-2">
          {event.month}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        <h3 className="font-serif text-2xl text-ink-900 leading-snug mb-3 font-bengali">
          {event.title}
        </h3>

        <div className="text-sm text-slate-muted leading-relaxed whitespace-pre-wrap font-bengali mb-4">
          {isLong && !expanded ? `${event.desc.slice(0, 185)}…` : event.desc}
        </div>

        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="self-start inline-flex items-center gap-1 text-xs font-semibold text-brass-600 hover:text-ink-900 transition-colors mb-5"
          >
            {expanded ? 'Show less' : 'Read full note'}
            {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        )}

        <div className="mt-auto pt-4 border-t border-paper-border/80 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-muted">
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <Clock className="w-3.5 h-3.5 text-brass-600" />
            {event.time}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-brass-600" />
            {event.location}
          </span>
        </div>
      </div>
    </article>
  );
};

export function Events() {
  return (
    <Section id="events" className="bg-section-sunset border-b border-ink-900/15">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-900 mb-3">
              05 · School Calendar
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink-900 leading-tight">
              Events & annual observances.
            </h2>
          </div>
          <p className="text-sm text-slate-muted max-w-sm leading-relaxed">
            Discover life beyond the classroom through national commemorations, cultural programmes, and gatherings.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {events.map((event) => (
            <EventCard key={event.title} event={event} />
          ))}
        </div>
      </div>
    </Section>
  );
}
