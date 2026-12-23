import React, { useState, useMemo } from 'react';
import { Section } from './Section';
import { Search, X } from 'lucide-react';

type StaffCategory = 'All' | 'Faculty' | 'Para Teachers' | 'Vocational' | 'Support Staff';

interface StaffMember {
  name: string;
  subject: string;
  qual: string;
  category: Exclude<StaffCategory, 'All'>;
  image: string;
}

const allStaff: StaffMember[] = [
  { name: 'Pabitra Barman', subject: 'Head Teacher', qual: 'Teacher-in-Charge', category: 'Faculty', image: '/images/21.jpg' },
  { name: 'Kalyan Barman', subject: 'English', qual: 'M.A B.Ed', category: 'Faculty', image: '/images/741402802_4098507980441293_7697794370512552084_n.jpg' },
  { name: 'Tapas Barman', subject: 'Sanskrit', qual: 'M.A B.Ed', category: 'Faculty', image: '/images/13.jpg' },
  { name: 'Prativa Barman', subject: 'Bengali', qual: 'M.A B.Ed', category: 'Faculty', image: '/images/10.jpg' },
  { name: 'Bipul Adhikary', subject: 'Bengali', qual: 'M.A B.Ed', category: 'Faculty', image: '/images/12.png' },
  { name: 'Malay Bhowmik', subject: 'Bengali', qual: 'M.A B.Ed', category: 'Faculty', image: '/images/23.jpg' },
  { name: 'Abdul Kalam Hossain', subject: 'Geography', qual: 'M.A B.Ed', category: 'Faculty', image: '/images/5.jpg' },
  { name: 'Irani Barman', subject: 'Work Education', qual: 'M.A B.Ed', category: 'Faculty', image: '/images/2.jpg' },
  { name: 'Rakesh Barman', subject: 'Pure Science', qual: 'B.Sc B.Ed', category: 'Faculty', image: '/images/211.jpg?v=2' },
  { name: 'Lalit Barman', subject: 'History', qual: 'B.A B.Ed', category: 'Faculty', image: '/images/213.jpg' },
  { name: 'Sourav Debnath', subject: 'English', qual: 'B.A B.Ed', category: 'Faculty', image: '/images/217.jpg?v=2' },
  { name: 'Khalil Hossain', subject: 'English', qual: 'B.A B.Ed', category: 'Faculty', image: '/images/370.jpg' },
  { name: 'Pratap Singha', subject: 'History', qual: 'B.A B.Ed', category: 'Faculty', image: '/images/372.jpg' },
  { name: 'Manoranjan Maity', subject: 'English', qual: 'M.A B.Ed', category: 'Faculty', image: '/images/373.jpg' },
  { name: 'Goutam Budhya Roy', subject: 'Physical Education', qual: 'M.A in Bengali & M.P.Ed', category: 'Faculty', image: '/images/0003.jpeg' },
  { name: 'Krishna Gopal Saha', subject: 'Bengali', qual: 'M.A B.Ed', category: 'Para Teachers', image: '/images/250.jpeg' },
  { name: 'Saikat Das', subject: 'Electronics & Communication Engg.', qual: 'M.Tech', category: 'Vocational', image: '/images/371.jpg' },
  { name: 'Jaladhar Barman', subject: 'Non-Teaching Staff', qual: 'Group C', category: 'Support Staff', image: '/images/002.jpg' },
  { name: 'Gopal Barman', subject: 'Non-Teaching Staff', qual: 'Group D', category: 'Support Staff', image: '/images/0002.jpg' },
];

const categories: StaffCategory[] = ['All', 'Faculty', 'Para Teachers', 'Vocational', 'Support Staff'];

function StaffPortrait({ member }: { member: StaffMember }) {
  const [failed, setFailed] = useState(false);
  const initials = member.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .substring(0, 2);

  if (failed || !member.image) {
    return (
      <div className="w-full h-full bg-ink-800 flex items-center justify-center text-brass-400 font-serif text-3xl font-semibold">
        {initials}
      </div>
    );
  }

  return (
    <img
      src={member.image}
      alt={member.name}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
    />
  );
}

export function Teachers() {
  const [activeCategory, setActiveCategory] = useState<StaffCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allStaff.filter((person) => {
      const matchesCat = activeCategory === 'All' || person.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        person.name.toLowerCase().includes(q) ||
        person.subject.toLowerCase().includes(q) ||
        person.qual.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, query]);

  return (
    <Section id="teachers" className="bg-section-cream-green border-b border-ink-900/15">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-900 mb-3">
              03 · Educators & Staff
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink-900 leading-tight">
              The people guiding our classrooms every day.
            </h2>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or subject..."
              aria-label="Search faculty by name or subject"
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-white border border-paper-border rounded-md text-charcoal placeholder:text-slate-muted/70 focus:border-ink-900 focus:outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-muted hover:text-ink-900"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto pb-2 mb-10 border-b border-ink-900/20">
          {categories.map((cat) => {
            const count =
              cat === 'All'
                ? allStaff.length
                : allStaff.filter((s) => s.category === cat).length;
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative px-4 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active ? 'text-ink-950' : 'text-charcoal/75 hover:text-ink-950'
                }`}
              >
                {cat}{' '}
                <span className="text-xs text-charcoal/70 tabular-nums ml-1">
                  ({count})
                </span>
                {active && (
                  <span className="absolute left-4 right-4 bottom-0 h-[2.5px] bg-ink-900" />
                )}
              </button>
            );
          })}
        </div>

        {/* Directory Grid */}
        {filtered.length === 0 ? (
          <div className="py-16 text-center bg-white border border-paper-border rounded-xl">
            <p className="font-serif text-xl text-ink-900 mb-2">No matching staff found</p>
            <p className="text-sm text-slate-muted mb-5">
              Try a different name, subject, or clear your filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('All');
              }}
              className="px-4 py-2 text-sm font-medium text-paper bg-ink-900 rounded-md hover:bg-ink-800 transition-colors"
            >
              Show All Staff
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((member) => (
              <article
                key={member.name}
                className="group bg-white border border-ink-900/10 rounded-xl overflow-hidden flex flex-col shadow-sm hover:shadow-md hover:border-ink-900/35 transition-all duration-200"
              >
                <div className="aspect-[4/4] w-full bg-paper-warm overflow-hidden relative">
                  <StaffPortrait member={member} />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <p className="text-xs font-medium text-brass-600 mb-1">
                    {member.subject}
                  </p>
                  <h3 className="font-serif text-lg font-semibold text-ink-900 leading-snug mb-3">
                    {member.name}
                  </h3>
                  <div className="mt-auto pt-3 border-t border-paper-border/80 flex items-center justify-between gap-2 text-xs text-slate-muted">
                    <span className="truncate">{member.qual}</span>
                    {member.category !== 'Faculty' && (
                      <span className="shrink-0 text-[11px] uppercase tracking-wider text-slate-muted/80">
                        {member.category === 'Support Staff' ? 'Staff' : member.category}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
