import React, { useState } from 'react';
import { Section } from './Section';
import { Pin, X, Calendar, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type NoticeType = {
  date: string;
  title: string;
  desc: string;
  type: string;
};

const holidayNotices: NoticeType[] = [
  {
    date: "25 Aug 2026",
    title: "ফাতেহা-দোয়াজ-দহম ও রাখী পূর্ণিমার ছুটি এবং বিদ্যালয়ে রাখী উৎসব পালন সংক্রান্ত",
    desc: `এতদ্বারা সকল শিক্ষার্থীদের জানানো যাচ্ছে যে আগামীকাল বুধবার ২৬ শে আগস্ট, ২০২৬ ফাতেহা-দোয়াজ-দহম্ উপলক্ষ্যে ও আগামী শুক্রবার ২৮ শে আগস্ট, ২০২৬ রাখী পূর্ণিমা উপলক্ষ্যে স্কুলের পঠন-পাঠন বন্ধ থাকবে।

পাশাপাশি, এটাও জানানো হচ্ছে যে আগামী ২৭শে আগস্ট, ২০২৬ বৃহস্পতিবার আমরা স্কুলে রাখী উৎসব পালন করব। সুতরাং সেদিন সকল ছাত্রছাত্রীদের স্কুলে উপস্থিত থাকতে বলা হচ্ছে। তবে সেদিন ব্যাগ-খাতা-বইপত্র আনবার প্রয়োজন নেই।`,
    type: "Holiday"
  },
  {
    date: "17 Aug 2026",
    title: "মনসা পূজার ছুটি",
    desc: `সকল ছাত্র-ছাত্রীদের জানানো যাচ্ছে যে মনসা পূজা উপলক্ষে আগামীকাল ১৮ ই আগস্ট ২০২৬ মঙ্গলবার স্কুল বন্ধ থাকবে।`,
    type: "Holiday"
  }
];

const otherNotices: NoticeType[] = [
  {
    date: "25 Aug 2026",
    title: "INSPIRE-MANAK 2026-27 প্রতিযোগিতায় অংশগ্রহণ",
    desc: `এতদ্বারা শীতলকুচি হাই স্কুলের ষষ্ঠ (VI) থেকে দ্বাদশ (XII) শ্রেণির সমস্ত ছাত্র-ছাত্রীদের জানানো যাচ্ছে যে, ভারত সরকারের বিজ্ঞান ও প্রযুক্তি বিভাগ (DST) এবং ন্যাশনাল ইনোভেশন ফাউন্ডেশন (NIF)-এর যৌথ উদ্যোগে 'INSPIRE-MANAK 2026-27' প্রতিযোগিতার আয়োজন করা হয়েছে।
এই প্রতিযোগিতার মূল উদ্দেশ্য হলো বিদ্যালয়ের ছাত্র-ছাত্রীদের মধ্যে সৃজনশীলতা, উদ্ভাবনী ক্ষমতা এবং বিজ্ঞানভিত্তিক চিন্তাধারার বিকাশ ঘটানো। সমাজ ও পরিবেশের উপকারে আসতে পারে এমন কোনো নতুন ও মৌলিক বৈজ্ঞানিক ধারণা বা মডেলের (Original ideas and innovations) রূপরেখা এই প্রতিযোগিতার জন্য জমা দেওয়া যাবে।

প্রতিযোগিতার কিছু গুরুত্বপূর্ণ নিয়মাবলি:
১. অংশগ্রহণ: ষষ্ঠ থেকে দ্বাদশ শ্রেণির যেকোনো ছাত্র-ছাত্রী অংশগ্রহণ করতে পারবে।
২. মনোনয়ন: আমাদের স্কুল থেকে সেরা ৫টি প্রজেক্ট/ধারণা পোর্টালে (E-MIAS portal) জমা করা হবে। এর মধ্যে একাদশ ও দ্বাদশ শ্রেণির বিজ্ঞান বিভাগ থেকে সর্বাধিক ২টি ধারণা মনোনীত হতে পারে।
৩. বাছাইয়ের মাপকাঠি: প্রজেক্টের ধারণাটি সম্পূর্ণ নতুন, সমাজের জন্য উপকারী, পরিবেশবান্ধব এবং সহজে ব্যবহারযোগ্য হতে হবে।
৪. সুযোগ: নির্বাচিত ধারণাগুলি জেলা (DLEPC), রাজ্য (SLEPC) এবং জাতীয় স্তরে (NLEPC) প্রদর্শিত হওয়ার সুযোগ পাবে এবং রাজ্য স্তরে মডেল তৈরির জন্য মেন্টরিং সাপোর্ট দেওয়া হবে।

যেসব ছাত্র-ছাত্রী এই প্রতিযোগিতায় অংশগ্রহণ করতে ইচ্ছুক, তাদের আগামী ১০ই সেপ্টেম্বর, ২০২৬-এর মধ্যে বিদ্যালয়ের বিজ্ঞান বিভাগের শিক্ষক/শিক্ষিকাদের কাছে তাদের উদ্ভাবনী ধারণার বিস্তারিত বিবরণ (লিখিত আকারে) ও সেই সাথে মডেল জমা দেওয়ার জন্য নির্দেশ দেওয়া হচ্ছে।
এ বিষয়ে আরও বিস্তারিত জানতে বিদ্যালয়ের বিজ্ঞান শিক্ষকদের সাথে দ্রুত যোগাযোগ করো।`,
    type: "New"
  },
  {
    date: "17 Aug 2026",
    title: "প্রবন্ধ প্রতিযোগিতা - কোচবিহার জেলায় সেরা কে?",
    desc: `এতদ্বারা বিদ্যালয়ের সমস্ত ছাত্র-ছাত্রীদের জানানো যাচ্ছে যে, আগামী ‘শিক্ষক দিবস ২০২৬’ উদযাপন উপলক্ষে পশ্চিমবঙ্গ সরকার এবং জেলা বিদ্যালয় পরিদর্শকের নির্দেশানুসারে বিদ্যালয়ে একটি রচনা প্রতিযোগিতার আয়োজন করা হয়েছে। আগ্রহী ছাত্র-ছাত্রীদের নির্ধারিত বিষয়ে রচনা লিখে নির্দিষ্ট সময়ের মধ্যে জমা দেওয়ার জন্য বলা হচ্ছে।

 ১) রচনার বিষয়:- "কেমন হবে আমার স্কুল"
 ২) শব্দসীমা:- ৫০০ শব্দ
 ৩) জমা দেওয়ার শেষ তারিখ:- ২০শে আগস্ট, ২০২৬
 ৪) যার কাছে জমা দেবে:- (শিক্ষক) সৌরভ দেবনাথ

 বিশেষ দ্রষ্টব্য:
১. খাতার ওপর স্কুলের নাম, নিজের নাম, শ্রেণী, রোল নম্বর ও ফোন নম্বর স্পষ্টভাবে লিখতে হবে।
২. A4 সাইজের পেপারে লিখতে হবে। লিখে স্টেপল করে দেবে। A4 কাগজ ছাড়া অন্য কোনো কাগজে লেখা নেওয়া হবে না।
৩. বিদ্যালয় স্তরে নির্বাচিত সেরা ২টি রচনা জেলা স্তরের প্রতিযোগিতার জন্য পাঠানো হবে এবং বিজয়ী শিক্ষার্থীদের ৫ই সেপ্টেম্বর পুরস্কৃত করা হবে।`,
    type: "New"
  },
  {
    date: "14 Aug 2026",
    title: "আগামী ১৫ই আগস্ট স্বাধীনতা দিবস উদযাপন এবং প্রীতি ফুটবল ম্যাচ অনুষ্ঠান প্রসঙ্গে",
    desc: `এতদ্বারা বিদ্যালয়ের সকল শিক্ষক-শিক্ষিকা, অশিক্ষক কর্মচারী ও ছাত্র-ছাত্রীদের অত্যন্ত আনন্দের সাথে জানানো যাচ্ছে যে, আগামী ১৫ই আগস্ট, ২০২৬ ভারতের স্বাধীনতা দিবস বিদ্যালয় প্রাঙ্গণে জাঁকজমকপূর্ণভাবে পালন করা হবে।
এই বিশেষ উপলক্ষটি উদযাপনের জন্য বিদ্যালয়ে সাংস্কৃতিক পরিবেশনার পাশাপাশি একটি প্রীতি ফুটবল ম্যাচ-এর আয়োজন করা হয়েছে।
উক্ত শুভ অনুষ্ঠানে অংশগ্রহণের জন্য বিদ্যালয়ের সকল শিক্ষক-শিক্ষিকা ও ছাত্র-ছাত্রীদের আগামী ১৫ই আগস্ট সকাল ৮:০০ টার মধ্যে বিদ্যালয় প্রাঙ্গণে উপস্থিত থাকার জন্য বিশেষভাবে অনুরোধ জানানো হচ্ছে।`,
    type: "New"
  },
  {
    date: "13 Aug 2026",
    title: "২য় সামেটিভ পরীক্ষার খাতা প্রদর্শন – ৩রা সেপ্টেম্বর, ২০২৬",
    desc: `সকল ছাত্রছাত্রী ও অভিভাবকের অবগতির জন্য জানানো যাচ্ছে যে,
২য় সামেটিভ পরীক্ষার খাতা বিদ্যালয়ে ৩রা সেপ্টেম্বর , ২০২৬ তারিখে দেখানো হবে।
অতএব, নির্দিষ্ট দিনে বিদ্যালয়ে উপস্থিত থেকে পরীক্ষার খাতা দেখে নেওয়ার জন্য সকলকে অনুরোধ করা হলো।`,
    type: "New"
  },
  { 
    date: "20 Jul 2026", 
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
    type: "New" 
  },
  { 
    date: "11 Jul 2026", 
    title: "অরণ্য সপ্তাহ (১৪.০৭.২০২৬ থেকে ২০.০৭.২০২৬) উদযাপন প্রসঙ্গে", 
    desc: `এতদ্বারা বিদ্যালয়ের সকল ছাত্রছাত্রীকে জানানো যাচ্ছে যে, অরণ্য সপ্তাহ উপলক্ষে আগামী ১৪.০৭.২০২৬ তারিখে প্রাতঃকালীন সমাবেশে বন, পরিবেশ সংরক্ষণ এবং বৃক্ষরোপণের গুরুত্ব সম্পর্কে একটি সংক্ষিপ্ত সচেতনতামূলক অনুষ্ঠান অনুষ্ঠিত হবে। সেই সঙ্গে মাননীয়া মুখ্যমন্ত্রীর শুভেচ্ছা বার্তা পাঠ করে শোনানো হবে।
এই উপলক্ষে বিদ্যালয়ে সপ্তাহব্যাপী বিভিন্ন কর্মসূচি আয়োজন করা হবে, যেমন— রচনা প্রতিযোগিতা, অঙ্কন প্রতিযোগিতা, কুইজ, বিতর্ক, স্লোগান রচনা, বৃক্ষরোপণ কর্মসূচি, র্যালি ইত্যাদি। সকল ছাত্রছাত্রীকে এই কর্মসূচিগুলিতে সক্রিয়ভাবে অংশগ্রহণ করার জন্য নির্দেশ দেওয়া হচ্ছে।
অতএব, সকলকে নির্ধারিত দিনে সময়মতো উপস্থিত থাকার এবং বিদ্যালয়ের নির্দেশ যথাযথভাবে পালন করার অনুরোধ করা হচ্ছে।

আদেশক্রমে
ভারপ্রাপ্ত প্রধান শিক্ষক`, 
    type: "New" 
  },
  {
    date: "05 Jul 2026",
    title: "আগামী মঙ্গলবার থেকে স্কুল পুনরায় সকাল ১১ টা থেকে",
    desc: "আগামী ১৪ই জুলাই ২০২৬ থেকে পুনরায় স্কুলে সকাল ১১ টা থেকে নিয়মিতভাবে পঠনপাঠন শুরু হবে।",
    type: "Notice"
  }
];

export function Noticeboard() {
  const [selectedNotice, setSelectedNotice] = useState<NoticeType | null>(null);

  const getBadgeColor = (type: string) => {
    switch(type) {
      case 'New': return 'bg-brand-gold text-brand-green-900';
      case 'Holiday': return 'bg-rose-100 text-rose-800';
      case 'Exam': return 'bg-rose-100 text-rose-800';
      case 'Admission': return 'bg-amber-100 text-amber-800';
      default: return 'bg-brand-cream/20 text-brand-cream';
    }
  };

  const getShortDesc = (desc: string) => {
    const words = desc.split(' ');
    if (words.length > 20) {
      return words.slice(0, 20).join(' ') + '...';
    }
    return desc;
  };

  const renderNoticeCard = (notice: NoticeType, idx: number) => (
    <div
      key={idx}
      className="bg-brand-ivory rounded-xl p-5 shadow-md flex flex-col justify-between hover:shadow-lg transition-all cursor-pointer hover:-translate-y-1 h-full"
      onClick={() => setSelectedNotice(notice)}
    >
      <div>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-mono text-brand-text-muted">{notice.date}</span>
          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm ${getBadgeColor(notice.type)}`}>
            {notice.type}
          </span>
        </div>
        <h3 className="font-bold text-lg text-brand-green-900 mb-1 line-clamp-2">
          {notice.title}
        </h3>
        <p className="text-sm text-brand-text-muted whitespace-pre-wrap line-clamp-3">
          {getShortDesc(notice.desc)}
        </p>
      </div>
      <button 
        className="text-sm font-medium text-brand-gold hover:text-brand-green-800 transition-colors self-start shrink-0 mt-4 flex items-center"
        onClick={(e) => {
          e.stopPropagation();
          setSelectedNotice(notice);
        }}
      >
        Read More <span className="ml-1">&rarr;</span>
      </button>
    </div>
  );

  return (
    <Section id="noticeboard" className="bg-transparent px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-brand-green-900 rounded-3xl p-4 sm:p-8 shadow-xl relative overflow-hidden">
          
          {/* Inner dashed border to look like a board */}
          <div className="absolute inset-4 sm:inset-6 border-2 border-dashed border-brand-gold/30 rounded-2xl pointer-events-none"></div>
          
          <div className="relative z-10 p-4 sm:p-6">
            <div className="flex items-center justify-center gap-3 mb-10">
              <Pin size={24} className="text-brand-gold" />
              <h2 className="text-2xl sm:text-3xl font-serif text-brand-ivory">Official Noticeboard</h2>
            </div>

            {/* Holidays Section */}
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-6 border-b border-brand-gold/30 pb-2">
                <Calendar size={20} className="text-brand-gold" />
                <h3 className="text-xl font-bold text-brand-ivory">স্কুলের ছুটি সংক্রান্ত</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
                {holidayNotices.map((notice, idx) => renderNoticeCard(notice, idx))}
              </div>
            </div>

            {/* Other Notices Section */}
            <div>
              <div className="flex items-center gap-2 mb-6 border-b border-brand-gold/30 pb-2">
                <FileText size={20} className="text-brand-gold" />
                <h3 className="text-xl font-bold text-brand-ivory">অন্যান্য</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
                {otherNotices.map((notice, idx) => renderNoticeCard(notice, idx))}
              </div>
            </div>
            
          </div>
        </div>
      </div>

      {/* Modal for full notice */}
      <AnimatePresence>
        {selectedNotice && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedNotice(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-brand-ivory rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-4 right-4 p-2 text-brand-text-muted hover:text-brand-green-900 transition-colors rounded-full hover:bg-brand-cream"
                onClick={() => setSelectedNotice(null)}
              >
                <X size={24} />
              </button>
              
              <div className="flex items-center gap-3 mb-4 mt-2">
                <span className="text-sm font-mono text-brand-text-muted">{selectedNotice.date}</span>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm ${getBadgeColor(selectedNotice.type)}`}>
                  {selectedNotice.type}
                </span>
              </div>
              
              <h2 className="text-xl sm:text-2xl font-bold text-brand-green-900 mb-6">
                {selectedNotice.title}
              </h2>
              
              <div className="text-brand-text-muted whitespace-pre-wrap leading-relaxed">
                {selectedNotice.desc}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
