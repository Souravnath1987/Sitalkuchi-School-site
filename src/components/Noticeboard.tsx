import React, { useState, useEffect } from 'react';
import { Section } from './Section';
import { X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type NoticeCategory = 'Holiday' | 'General';

interface NoticeItem {
  date: string;
  title: string;
  desc: string;
  label: string;
  category: NoticeCategory;
}

const holidayNotices: NoticeItem[] = [
  {
    date: '25 Aug 2026',
    title: 'ফাতেহা-দোয়াজ-দহম ও রাখী পূর্ণিমার ছুটি এবং বিদ্যালয়ে রাখী উৎসব পালন সংক্রান্ত',
    desc: `এতদ্বারা সকল শিক্ষার্থীদের জানানো যাচ্ছে যে আগামীকাল বুধবার ২৬ শে আগস্ট, ২০২৬ ফাতেহা-দোয়াজ-দহম্ উপলক্ষ্যে ও আগামী শুক্রবার ২৮ শে আগস্ট, ২০২৬ রাখী পূর্ণিমা উপলক্ষ্যে স্কুলের পঠন-পাঠন বন্ধ থাকবে।

পাশাপাশি, এটাও জানানো হচ্ছে যে আগামী ২৭শে আগস্ট, ২০২৬ বৃহস্পতিবার আমরা স্কুলে রাখী উৎসব পালন করব। সুতরাং সেদিন সকল ছাত্রছাত্রীদের স্কুলে উপস্থিত থাকতে বলা হচ্ছে। তবে সেদিন ব্যাগ-খাতা-বইপত্র আনবার প্রয়োজন নেই।`,
    label: 'Holiday',
    category: 'Holiday',
  },
  {
    date: '17 Aug 2026',
    title: 'মনসা পূজার ছুটি',
    desc: `সকল ছাত্র-ছাত্রীদের জানানো যাচ্ছে যে মনসা পূজা উপলক্ষে আগামীকাল ১৮ ই আগস্ট ২০২৬ মঙ্গলবার স্কুল বন্ধ থাকবে।`,
    label: 'Holiday',
    category: 'Holiday',
  },
];

const otherNotices: NoticeItem[] = [
  {
    date: '25 Aug 2026',
    title: 'INSPIRE-MANAK 2026-27 প্রতিযোগিতায় অংশগ্রহণ',
    desc: `এতদ্বারা শীতলকুচি হাই স্কুলের ষষ্ঠ (VI) থেকে দ্বাদশ (XII) শ্রেণির সমস্ত ছাত্র-ছাত্রীদের জানানো যাচ্ছে যে, ভারত সরকারের বিজ্ঞান ও প্রযুক্তি বিভাগ (DST) এবং ন্যাশনাল ইনোভেশন ফাউন্ডেশন (NIF)-এর যৌথ উদ্যোগে 'INSPIRE-MANAK 2026-27' প্রতিযোগিতার আয়োজন করা হয়েছে।
এই প্রতিযোগিতার মূল উদ্দেশ্য হলো বিদ্যালয়ের ছাত্র-ছাত্রীদের মধ্যে সৃজনশীলতা, উদ্ভাবনী ক্ষমতা এবং বিজ্ঞানভিত্তিক চিন্তাধারার বিকাশ ঘটানো। সমাজ ও পরিবেশের উপকারে আসতে পারে এমন কোনো নতুন ও মৌলিক বৈজ্ঞানিক ধারণা বা মডেলের (Original ideas and innovations) রূপরেখা এই প্রতিযোগিতার জন্য জমা দেওয়া যাবে।

প্রতিযোগিতার কিছু গুরুত্বপূর্ণ নিয়মাবলি:
১. অংশগ্রহণ: ষষ্ঠ থেকে দ্বাদশ শ্রেণির যেকোনো ছাত্র-ছাত্রী অংশগ্রহণ করতে পারবে।
২. মনোনয়ন: আমাদের স্কুল থেকে সেরা ৫টি প্রজেক্ট/ধারণা পোর্টালে (E-MIAS portal) জমা করা হবে। এর মধ্যে একাদশ ও দ্বাদশ শ্রেণির বিজ্ঞান বিভাগ থেকে সর্বাধিক ২টি ধারণা মনোনীত হতে পারে।
৩. বাছাইয়ের মাপকাঠি: প্রজেক্টের ধারণাটি সম্পূর্ণ নতুন, সমাজের জন্য উপকারী, পরিবেশবান্ধব এবং সহজে ব্যবহারযোগ্য হতে হবে।
৪. সুযোগ: নির্বাচিত ধারণাগুলি জেলা (DLEPC), রাজ্য (SLEPC) এবং জাতীয় স্তরে (NLEPC) প্রদর্শিত হওয়ার সুযোগ পাবে এবং রাজ্য স্তরে মডেল তৈরির জন্য মেন্টরিং সাপোর্ট দেওয়া হবে।

যেসব ছাত্র-ছাত্রী এই প্রতিযোগিতায় অংশগ্রহণ করতে ইচ্ছুক, তাদের আগামী ১০ই সেপ্টেম্বর, ২০২৬-এর মধ্যে বিদ্যালয়ের বিজ্ঞান বিভাগের শিক্ষক/শিক্ষিকাদের কাছে তাদের উদ্ভাবনী ধারণার বিস্তারিত বিবরণ (লিখিত আকারে) ও সেই সাথে মডেল জমা দেওয়ার জন্য নির্দেশ দেওয়া হচ্ছে।
এ বিষয়ে আরও বিস্তারিত জানতে বিদ্যালয়ের বিজ্ঞান শিক্ষকদের সাথে দ্রুত যোগাযোগ করো।`,
    label: 'Competition',
    category: 'General',
  },
  {
    date: '17 Aug 2026',
    title: 'প্রবন্ধ প্রতিযোগিতা - কোচবিহার জেলায় সেরা কে?',
    desc: `এতদ্বারা বিদ্যালয়ের সমস্ত ছাত্র-ছাত্রীদের জানানো যাচ্ছে যে, আগামী ‘শিক্ষক দিবস ২০২৬’ উদযাপন উপলক্ষে পশ্চিমবঙ্গ সরকার এবং জেলা বিদ্যালয় পরিদর্শকের নির্দেশানুসারে বিদ্যালয়ে একটি রচনা প্রতিযোগিতার আয়োজন করা হয়েছে। আগ্রহী ছাত্র-ছাত্রীদের নির্ধারিত বিষয়ে রচনা লিখে নির্দিষ্ট সময়ের মধ্যে জমা দেওয়ার জন্য বলা হচ্ছে।

 ১) রচনার বিষয়:- "কেমন হবে আমার স্কুল"
 ২) শব্দসীমা:- ৫০০ শব্দ
 ৩) জমা দেওয়ার শেষ তারিখ:- ২০শে আগস্ট, ২০২৬
 ৪) যার কাছে জমা দেবে:- (শিক্ষক) সৌরভ দেবনাথ

 বিশেষ দ্রষ্টব্য:
১. খাতার ওপর স্কুলের নাম, নিজের নাম, শ্রেণী, রোল নম্বর ও ফোন নম্বর স্পষ্টভাবে লিখতে হবে।
২. A4 সাইজের পেপারে লিখতে হবে। লিখে স্টেপল করে দেবে। A4 কাগজ ছাড়া অন্য কোনো কাগজে লেখা নেওয়া হবে না।
৩. বিদ্যালয় স্তরে নির্বাচিত সেরা ২টি রচনা জেলা স্তরের প্রতিযোগিতার জন্য পাঠানো হবে এবং বিজয়ী শিক্ষার্থীদের ৫ই সেপ্টেম্বর পুরস্কৃত করা হবে।`,
    label: 'Competition',
    category: 'General',
  },
  {
    date: '14 Aug 2026',
    title: 'আগামী ১৫ই আগস্ট স্বাধীনতা দিবস উদযাপন এবং প্রীতি ফুটবল ম্যাচ অনুষ্ঠান প্রসঙ্গে',
    desc: `এতদ্বারা বিদ্যালয়ের সকল শিক্ষক-শিক্ষিকা, অশিক্ষক কর্মচারী ও ছাত্র-ছাত্রীদের অত্যন্ত আনন্দের সাথে জানানো যাচ্ছে যে, আগামী ১৫ই আগস্ট, ২০২৬ ভারতের স্বাধীনতা দিবস বিদ্যালয় প্রাঙ্গণে জাঁকজমকপূর্ণভাবে পালন করা হবে।
এই বিশেষ উপলক্ষটি উদযাপনের জন্য বিদ্যালয়ে সাংস্কৃতিক পরিবেশনার পাশাপাশি একটি প্রীতি ফুটবল ম্যাচ-এর আয়োজন করা হয়েছে।
উক্ত শুভ অনুষ্ঠানে অংশগ্রহণের জন্য বিদ্যালয়ের সকল শিক্ষক-শিক্ষিকা ও ছাত্র-ছাত্রীদের আগামী ১৫ই আগস্ট সকাল ৮:০০ টার মধ্যে বিদ্যালয় প্রাঙ্গণে উপস্থিত থাকার জন্য বিশেষভাবে অনুরোধ জানানো হচ্ছে।`,
    label: 'Event',
    category: 'General',
  },
  {
    date: '13 Aug 2026',
    title: '২য় সামেটিভ পরীক্ষার খাতা প্রদর্শন – ৩রা সেপ্টেম্বর, ২০২৬',
    desc: `সকল ছাত্রছাত্রী ও অভিভাবকের অবগতির জন্য জানানো যাচ্ছে যে,
২য় সামেটিভ পরীক্ষার খাতা বিদ্যালয়ে ৩রা সেপ্টেম্বর , ২০২৬ তারিখে দেখানো হবে।
অতএব, নির্দিষ্ট দিনে বিদ্যালয়ে উপস্থিত থেকে পরীক্ষার খাতা দেখে নেওয়ার জন্য সকলকে অনুরোধ করা হলো।`,
    label: 'Academic',
    category: 'General',
  },
  {
    date: '20 Jul 2026',
    title: '"অরণ্য সপ্তাহ উদযাপন" উপলক্ষে আয়োজিত বিভিন্ন প্রতিযোগিতার ফলাফল',
    desc: `*"অরণ্য সপ্তাহ উদযাপন"* উপলক্ষে আয়োজিত বিভিন্ন প্রতিযোগিতার ফলাফল :-

*(ক) স্লোগান লিখন প্রতিযোগিতা -*
*১ম :* ভূমিকা বর্মন (VIII - A)
*২য় :* অরণ্য সাহা (VI - B)
*৩য় :* বাসুবী বর্মন (VI -A)

*(খ) অঙ্কন প্রতিযোগিতা -*
_* GROUP - A (পঞ্চম শ্রেণী থেকে সপ্তম শ্রেণী)_ 
*১ম :* অরণ্য সাহা (VI - B)
*২য় :* নিশা বর্মন (VII - A)
*৩য় :* মো. জুম্মান তামিম (VI - B)

_* GROUP - B (অষ্টম শ্রেণী থেকে দশম শ্রেণী)_
*১ম :* ভূমিকা বর্মন (VIII - A) 
*২য় :* শ্রেয়সী অধিকারী (X)
*৩য় :* সুলতানা ইয়াসমিন (IX)

*(গ) অনুচ্ছেদ প্রতিযোগিতা -*
*১ম :* আরাধ্যা সাহা (VI - A)
*২য় :* অরণ্য সাহা (VI - B)
*৩য় :* আরমান খন্দকার (VII - B)

*(ঘ) প্রবন্ধ প্রতিযোগিতা -*
*১ম :* ভূমিকা বর্মন (VIII - A)
*২য় :* শ্রেয়সী অধিকারী (X)
*৩য় :* তিথি বর্মন (VIII - A)

(ঙ) কুইজ প্রতিযোগিতা -
      ১মঃ নাসরিনা খাতুন ও শ্রেয়সী অধিকারী
      ২য়ঃ আলিফা খাতুন ও আসিদা বানু`,
    label: 'Results',
    category: 'General',
  },
  {
    date: '11 Jul 2026',
    title: 'অরণ্য সপ্তাহ (১৪.০৭.২০২৬ থেকে ২০.০৭.২০২৬) উদযাপন প্রসঙ্গে',
    desc: `এতদ্বারা বিদ্যালয়ের সকল ছাত্রছাত্রীকে জানানো যাচ্ছে যে, অরণ্য সপ্তাহ উপলক্ষে আগামী ১৪.০৭.২০২৬ তারিখে প্রাতঃকালীন সমাবেশে বন, পরিবেশ সংরক্ষণ এবং বৃক্ষরোপণের গুরুত্ব সম্পর্কে একটি সংক্ষিপ্ত সচেতনতামূলক অনুষ্ঠান অনুষ্ঠিত হবে। সেই সঙ্গে মাননীয়া মুখ্যমন্ত্রীর শুভেচ্ছা বার্তা পাঠ করে শোনানো হবে।
এই উপলক্ষে বিদ্যালয়ে সপ্তাহব্যাপী বিভিন্ন কর্মসূচি আয়োজন করা হবে, যেমন— রচনা প্রতিযোগিতা, অঙ্কন প্রতিযোগিতা, কুইজ, বিতর্ক, স্লোগান রচনা, বৃক্ষরোপণ কর্মসূচি, র্যালি ইত্যাদি। সকল ছাত্রছাত্রীকে এই কর্মসূচিগুলিতে সক্রিয়ভাবে অংশগ্রহণ করার জন্য নির্দেশ দেওয়া হচ্ছে।
অতএব, সকলকে নির্ধারিত দিনে সময়মতো উপস্থিত থাকার এবং বিদ্যালয়ের নির্দেশ যথাযথভাবে পালন করার অনুরোধ করা হচ্ছে।

আদেশক্রমে
ভারপ্রাপ্ত প্রধান শিক্ষক`,
    label: 'Programme',
    category: 'General',
  },
  {
    date: '05 Jul 2026',
    title: 'আগামী মঙ্গলবার থেকে স্কুল পুনরায় সকাল ১১ টা থেকে',
    desc: 'আগামী ১৪ই জুলাই ২০২৬ থেকে পুনরায় স্কুলে সকাল ১১ টা থেকে নিয়মিতভাবে পঠনপাঠন শুরু হবে।',
    label: 'Notice',
    category: 'General',
  },
];

type TabKey = 'all' | 'holiday' | 'other';

function NoticeList({
  items,
  onSelect,
}: {
  items: NoticeItem[];
  onSelect: (notice: NoticeItem) => void;
}) {
  return (
    <div className="divide-y divide-paper/12 border-t border-b border-paper/12">
      {items.map((notice) => (
        <button
          key={`${notice.date}-${notice.title}`}
          type="button"
          onClick={() => onSelect(notice)}
          className="group w-full text-left py-6 px-2 sm:px-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-paper/[0.04] transition-colors duration-150"
        >
          <div className="md:w-44 shrink-0 text-xs text-paper/65 tabular-nums flex items-center gap-2">
            <span>{notice.date}</span>
            <span aria-hidden="true" className="text-brass-400">·</span>
            <span className="text-brass-300 font-medium">{notice.label}</span>
          </div>

          <div className="flex-1 min-w-0">
            <h4 className="font-bengali text-lg sm:text-[19px] font-semibold text-paper group-hover:text-brass-300 transition-colors leading-snug mb-1">
              {notice.title}
            </h4>
            <p className="font-bengali text-sm text-paper/65 line-clamp-1">
              {notice.desc.replace(/\s+/g, ' ')}
            </p>
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brass-400 shrink-0 whitespace-nowrap group-hover:translate-x-0.5 transition-transform">
            Read Notice
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </button>
      ))}
    </div>
  );
}

export function Noticeboard() {
  const [tab, setTab] = useState<TabKey>('all');
  const [selected, setSelected] = useState<NoticeItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <Section id="noticeboard" className="bg-tricolor-deep text-paper">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-brass-400 mb-3">
              06 · Official Announcements
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-paper leading-tight">
              Official Noticeboard
            </h2>
          </div>

          {/* Interactive Section Filter Tabs */}
          <div className="inline-flex items-center gap-1 p-1 bg-ink-950/60 border border-paper/12 rounded-lg self-start lg:self-auto">
            {[
              { key: 'all' as TabKey, label: `All (${holidayNotices.length + otherNotices.length})` },
              { key: 'holiday' as TabKey, label: `স্কুলের ছুটি সংক্রান্ত (${holidayNotices.length})` },
              { key: 'other' as TabKey, label: `অন্যান্য (${otherNotices.length})` },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap font-bengali ${
                  tab === item.key
                    ? 'bg-brass-400 text-ink-950 font-semibold'
                    : 'text-paper/85 hover:text-paper'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Notice Groups */}
        <div className="space-y-12">
          {(tab === 'all' || tab === 'holiday') && (
            <div>
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="font-bengali text-xl font-semibold text-brass-300">
                  স্কুলের ছুটি সংক্রান্ত
                </h3>
                <span className="text-xs text-paper/55 tabular-nums">
                  {holidayNotices.length} {holidayNotices.length === 1 ? 'notice' : 'notices'}
                </span>
              </div>
              <NoticeList items={holidayNotices} onSelect={setSelected} />
            </div>
          )}

          {(tab === 'all' || tab === 'other') && (
            <div>
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="font-bengali text-xl font-semibold text-brass-300">
                  অন্যান্য
                </h3>
                <span className="text-xs text-paper/55 tabular-nums">
                  {otherNotices.length} notices
                </span>
              </div>
              <NoticeList items={otherNotices} onSelect={setSelected} />
            </div>
          )}
        </div>
      </div>

      {/* Notice Reader Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ink-950/80 backdrop-blur-sm"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="bg-paper text-charcoal rounded-xl max-w-2xl w-full max-h-[82vh] overflow-y-auto p-7 sm:p-10 relative border border-paper-border shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close notice"
                className="absolute top-5 right-5 w-9 h-9 rounded-md text-slate-muted hover:text-ink-900 hover:bg-paper-warm flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <p className="text-xs text-slate-muted mb-3 pr-10 tabular-nums">
                <span>{selected.date}</span>
                <span aria-hidden="true" className="mx-2 text-brass-500">·</span>
                <span className="text-brass-600 font-medium">{selected.label}</span>
              </p>

              <h3 className="font-bengali text-xl sm:text-2xl font-bold text-ink-900 leading-snug mb-6 pr-8 pb-5 border-b border-paper-border">
                {selected.title}
              </h3>

              <div className="font-bengali text-[15px] sm:text-base text-charcoal/90 whitespace-pre-wrap leading-[1.85]">
                {selected.desc}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
