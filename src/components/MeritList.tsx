import React, { useState } from 'react';
import { Section } from './Section';
import { Trophy, Medal, Award, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type ClassId = 'V' | 'VI' | 'VII' | 'VIII' | 'IX';

interface MeritStudent {
  position: string;
  name: string;
  roll?: string;
  studentId?: string;
  marks: number;
  percentage?: string;
  grade?: string;
  section?: string;
}

interface ClassMeritData {
  id: ClassId;
  label: string;
  bengaliLabel: string;
  maxMarks: number;
  hasData: boolean;
  hasGrades?: boolean;
  usesStudentId?: boolean;
  overall: MeritStudent[];
  sectionA: MeritStudent[];
  sectionB: MeritStudent[];
}

const formatPct = (marks: number, maxMarks: number, explicit?: string) =>
  explicit ?? `${((marks / maxMarks) * 100).toFixed(2)}%`;

const meritData: ClassMeritData[] = [
  {
    id: 'V',
    label: 'Class V',
    bengaliLabel: 'পঞ্চম শ্রেণি',
    maxMarks: 500,
    hasData: true,
    sectionA: [
      { position: '1st', roll: '27', name: 'GITASHREE BARMAN', marks: 404, percentage: '80.8%' },
      { position: '2nd', roll: '2', name: 'NIKITA DAS', marks: 377, percentage: '75.4%' },
      { position: '3rd', roll: '54', name: 'SUMAIYA PARVIN', marks: 320, percentage: '64.0%' },
      { position: '4th', roll: '5', name: 'BRISHTI BARMAN', marks: 306, percentage: '61.2%' },
      { position: '5th', roll: '3', name: 'DIYA BARMAN', marks: 300, percentage: '60.0%' },
      { position: '6th', roll: '12', name: 'ASHRUPI KHATUN', marks: 268, percentage: '53.6%' },
      { position: '7th', roll: '18', name: 'SULTANA PARVIN', marks: 254, percentage: '50.8%' },
      { position: '8th', roll: '41', name: 'PIU BARMAN', marks: 251, percentage: '50.2%' },
      { position: '9th', roll: '57', name: 'ANUSHKA BARMAN', marks: 247, percentage: '49.4%' },
      { position: '10th', roll: '9', name: 'MADHURIMA BARMAN', marks: 245, percentage: '49.0%' },
    ],
    sectionB: [
      { position: '1st', roll: '82', name: 'PRIYANSU ADHIKARY', marks: 435, percentage: '87.0%' },
      { position: '2nd', roll: '27', name: 'SAKIB AL HASSAN', marks: 422, percentage: '84.4%' },
      { position: '3rd', roll: '54', name: 'DEB BARMAN', marks: 389, percentage: '77.8%' },
      { position: '4th', roll: '10', name: 'TUSHAR KANTI RAY', marks: 386, percentage: '77.2%' },
      { position: '5th', roll: '38', name: 'ANKIT BARMAN', marks: 378, percentage: '75.6%' },
      { position: '6th', roll: '57', name: 'DEBOBRATA BARMAN', marks: 361, percentage: '72.2%' },
      { position: '7th', roll: '28', name: 'ANKUSH ROY', marks: 353, percentage: '70.6%' },
      { position: '8th', roll: '42', name: 'DHIRAJ BARMAN', marks: 334, percentage: '66.8%' },
      { position: '9th', roll: '43', name: 'RAHIT BARMAN', marks: 320, percentage: '64.0%' },
      { position: '10th', roll: '9', name: 'RANA BARMAN', marks: 309, percentage: '61.8%' },
    ],
    overall: [
      { position: '1st', section: 'B', roll: '82', name: 'PRIYANSU ADHIKARY', marks: 435, percentage: '87.0%' },
      { position: '2nd', section: 'B', roll: '27', name: 'SAKIB AL HASSAN', marks: 422, percentage: '84.4%' },
      { position: '3rd', section: 'A', roll: '27', name: 'GITASHREE BARMAN', marks: 404, percentage: '80.8%' },
      { position: '4th', section: 'B', roll: '54', name: 'DEB BARMAN', marks: 389, percentage: '77.8%' },
      { position: '5th', section: 'B', roll: '10', name: 'TUSHAR KANTI RAY', marks: 386, percentage: '77.2%' },
      { position: '6th', section: 'B', roll: '38', name: 'ANKIT BARMAN', marks: 378, percentage: '75.6%' },
      { position: '7th', section: 'A', roll: '2', name: 'NIKITA DAS', marks: 377, percentage: '75.4%' },
      { position: '8th', section: 'B', roll: '57', name: 'DEBOBRATA BARMAN', marks: 361, percentage: '72.2%' },
      { position: '9th', section: 'B', roll: '28', name: 'ANKUSH ROY', marks: 353, percentage: '70.6%' },
      { position: '10th', section: 'B', roll: '42', name: 'DHIRAJ BARMAN', marks: 334, percentage: '66.8%' },
    ],
  },
  {
    id: 'VI',
    label: 'Class VI',
    bengaliLabel: 'ষষ্ঠ শ্রেণি',
    maxMarks: 1050,
    hasData: true,
    sectionA: [
      { position: '1st', roll: '77', name: 'ARADHYA SAHA', marks: 1012, percentage: '96.38%' },
      { position: '2nd', roll: '6', name: 'GOURI BARMAN', marks: 744, percentage: '70.86%' },
      { position: '3rd', roll: '99', name: 'PARINITI ROY', marks: 733, percentage: '69.81%' },
      { position: '4th', roll: '104', name: 'ANUSKA BARMAN', marks: 716, percentage: '68.19%' },
      { position: '5th', roll: '1', name: 'RIMI PARVIN', marks: 655, percentage: '62.38%' },
      { position: '6th', roll: '2', name: 'BASUBI BARMAN', marks: 641, percentage: '61.05%' },
      { position: '7th', roll: '4', name: 'SNEHA AKTAR', marks: 596, percentage: '56.76%' },
      { position: '8th', roll: '3', name: 'DIPANNITA ADHIKARY', marks: 547, percentage: '52.10%' },
      { position: '9th', roll: '8', name: 'SAMIMA NACHRIN', marks: 511, percentage: '48.67%' },
      { position: '10th', roll: '10', name: 'MINARIKA AHMED', marks: 505, percentage: '48.10%' },
    ],
    sectionB: [
      { position: '1st', roll: '77', name: 'ARANYA SAHA', marks: 1022, percentage: '97.33%' },
      { position: '2nd', roll: '1', name: 'SAEED AFRIDI', marks: 973, percentage: '92.67%' },
      { position: '3rd', roll: '76', name: 'HINDOL ADHIKARY', marks: 908, percentage: '86.48%' },
      { position: '4th', roll: '78', name: 'MD ZUMMAN TAMIM', marks: 881, percentage: '83.90%' },
      { position: '5th', roll: '3', name: 'NILAY DAS', marks: 819, percentage: '78.00%' },
      { position: '6th', roll: '2', name: 'RAKIBUL ISLAM', marks: 780, percentage: '74.29%' },
      { position: '7th', roll: '84', name: 'NAYM MIAH', marks: 716, percentage: '68.19%' },
      { position: '8th', roll: '4', name: 'DHRITI ADHIKARY', marks: 665, percentage: '63.33%' },
      { position: '9th', roll: '5', name: 'DEBASHISH BARMAN', marks: 655, percentage: '62.38%' },
      { position: '10th', roll: '9', name: 'MRINMAY BARMAN', marks: 595, percentage: '56.67%' },
    ],
    overall: [
      { position: '1st', section: '6 B', roll: '77', name: 'ARANYA SAHA', marks: 1022, percentage: '97.33%' },
      { position: '2nd', section: '6 A', roll: '77', name: 'ARADHYA SAHA', marks: 1012, percentage: '96.38%' },
      { position: '3rd', section: '6 B', roll: '1', name: 'SAEED AFRIDI', marks: 973, percentage: '92.67%' },
      { position: '4th', section: '6 B', roll: '76', name: 'HINDOL ADHIKARY', marks: 908, percentage: '86.48%' },
      { position: '5th', section: '6 B', roll: '78', name: 'MD ZUMMAN TAMIM', marks: 881, percentage: '83.90%' },
      { position: '6th', section: '6 B', roll: '3', name: 'NILAY DAS', marks: 819, percentage: '78.00%' },
      { position: '7th', section: '6 B', roll: '2', name: 'RAKIBUL ISLAM', marks: 780, percentage: '74.29%' },
      { position: '8th', section: '6 A', roll: '6', name: 'GOURI BARMAN', marks: 744, percentage: '70.86%' },
      { position: '9th', section: '6 A', roll: '99', name: 'PARINITI ROY', marks: 733, percentage: '69.81%' },
      { position: '10th', section: '6 A', roll: '104', name: 'ANUSKA BARMAN', marks: 716, percentage: '68.19%' },
    ],
  },
  {
    id: 'VII',
    label: 'Class VII',
    bengaliLabel: 'সপ্তম শ্রেণি',
    maxMarks: 1200,
    hasData: true,
    sectionA: [
      { position: '1st', roll: '1', name: 'SABINA YASMIN', marks: 1139 },
      { position: '2nd', roll: '3', name: 'CHAITI BARMAN', marks: 938 },
      { position: '3rd', roll: '2', name: 'PRIYOBRATA BARMAN', marks: 921 },
      { position: '4th', roll: '4', name: 'KHADIJA KHATUN', marks: 732 },
      { position: '5th', roll: '7', name: 'MUKTA BARMAN', marks: 691 },
      { position: '6th', roll: '116', name: 'PALLABI BARMAN', marks: 677 },
      { position: '7th', roll: '119', name: 'NITU BARMAN', marks: 598 },
      { position: '8th', roll: '6', name: 'REKIYA ANSARI', marks: 578 },
      { position: '9th', roll: '5', name: 'RIYA PARVIN', marks: 570 },
      { position: '10th', roll: '8', name: 'TANIYA PARVIN', marks: 546 },
    ],
    sectionB: [
      { position: '1st', roll: '1', name: 'ARMAN KHANDAKAR', marks: 1000 },
      { position: '2nd', roll: '9', name: 'RICK BARMAN', marks: 889 },
      { position: '3rd', roll: '4', name: 'PUSKAR SHARMA', marks: 864 },
      { position: '4th', roll: '2', name: 'SAYANTAN BARMAN', marks: 787 },
      { position: '5th', roll: '5', name: 'JIBAN BARMAN', marks: 773 },
      { position: '6th', roll: '6', name: 'SHUBHANKAR SARKAR', marks: 766 },
      { position: '7th', roll: '113', name: 'PRITAM BARMAN', marks: 712 },
      { position: '8th', roll: '7', name: 'MANOJIT BARMAN', marks: 625 },
      { position: '9th', roll: '10', name: 'NIKHILESH BARMAN', marks: 619 },
      { position: '10th', roll: '114', name: 'MIHIR BARMAN', marks: 567 },
    ],
    overall: [
      { position: '1st', section: 'Sec A', roll: '1', name: 'SABINA YASMIN', marks: 1139 },
      { position: '2nd', section: 'Sec B', roll: '1', name: 'ARMAN KHANDAKAR', marks: 1000 },
      { position: '3rd', section: 'Sec A', roll: '3', name: 'CHAITI BARMAN', marks: 938 },
      { position: '4th', section: 'Sec A', roll: '2', name: 'PRIYOBRATA BARMAN', marks: 921 },
      { position: '5th', section: 'Sec B', roll: '9', name: 'RICK BARMAN', marks: 889 },
      { position: '6th', section: 'Sec B', roll: '4', name: 'PUSKAR SHARMA', marks: 864 },
      { position: '7th', section: 'Sec B', roll: '2', name: 'SAYANTAN BARMAN', marks: 787 },
      { position: '8th', section: 'Sec B', roll: '5', name: 'JIBAN BARMAN', marks: 773 },
      { position: '9th', section: 'Sec B', roll: '6', name: 'SHUBHANKAR SARKAR', marks: 766 },
      { position: '10th', section: 'Sec A', roll: '4', name: 'KHADIJA KHATUN', marks: 732 },
    ],
  },
  {
    id: 'VIII',
    label: 'Class VIII',
    bengaliLabel: 'অষ্টম শ্রেণি',
    maxMarks: 1200,
    hasData: true,
    sectionA: [
      { position: '1st', roll: '1', name: 'BHUMIKA BARMAN', marks: 1127, percentage: '93.92%' },
      { position: '2nd', roll: '14', name: 'MEHZABIN PRAMANIK', marks: 1036, percentage: '86.33%' },
      { position: '3rd', roll: '2', name: 'SAYANTIKA BARMAN', marks: 838, percentage: '69.83%' },
      { position: '4th', roll: '3', name: 'LUFAT TASNIM', marks: 821, percentage: '68.42%' },
      { position: '5th', roll: '4', name: 'DHARANA ADHIKARY', marks: 731, percentage: '60.92%' },
      { position: '6th', roll: '6', name: 'SARIFA KHATUN', marks: 718, percentage: '59.83%' },
      { position: '7th', roll: '40', name: 'NUPUR BARMAN', marks: 618, percentage: '51.50%' },
      { position: '8th', roll: '5', name: 'BRISTI BARMAN', marks: 600, percentage: '50.00%' },
      { position: '9th', roll: '7', name: 'SABANA YESMIN', marks: 596, percentage: '49.67%' },
      { position: '10th', roll: '10', name: 'BARSHA BARMAN', marks: 549, percentage: '45.75%' },
    ],
    sectionB: [
      { position: '1st', roll: '1', name: 'BIBEK BARMAN', marks: 1070, percentage: '89.17%' },
      { position: '2nd', roll: '2', name: 'KINGSHUK ADHIKARY', marks: 952, percentage: '79.33%' },
      { position: '3rd', roll: '7', name: 'JOYDIP BARMAN', marks: 809, percentage: '67.42%' },
      { position: '4th', roll: '3', name: 'CHITMAY BARMAN', marks: 798, percentage: '66.50%' },
      { position: '5th', roll: '4', name: 'EYANUR MIYA', marks: 672, percentage: '56.00%' },
      { position: '6th', roll: '9', name: 'JYOTIMAY BARMAN', marks: 659, percentage: '54.92%' },
      { position: '7th', roll: '5', name: 'RIYAD HAQUE MIYA', marks: 633, percentage: '52.75%' },
      { position: '8th', roll: '6', name: 'FEROJ HABIB', marks: 611, percentage: '50.92%' },
      { position: '9th', roll: '11', name: 'RANOJOY BARMAN', marks: 596, percentage: '49.67%' },
      { position: '10th', roll: '10', name: 'RAKHIB HOSSAN', marks: 587, percentage: '48.92%' },
    ],
    overall: [
      { position: '1st', section: 'A', roll: '1', name: 'BHUMIKA BARMAN', marks: 1127, percentage: '93.92%' },
      { position: '2nd', section: 'B', roll: '1', name: 'BIBEK BARMAN', marks: 1070, percentage: '89.17%' },
      { position: '3rd', section: 'A', roll: '14', name: 'MEHZABIN PRAMANIK', marks: 1036, percentage: '86.33%' },
      { position: '4th', section: 'B', roll: '2', name: 'KINGSHUK ADHIKARY', marks: 952, percentage: '79.33%' },
      { position: '5th', section: 'A', roll: '2', name: 'SAYANTIKA BARMAN', marks: 838, percentage: '69.83%' },
      { position: '6th', section: 'A', roll: '3', name: 'LUFAT TASNIM', marks: 821, percentage: '68.42%' },
      { position: '7th', section: 'B', roll: '7', name: 'JOYDIP BARMAN', marks: 809, percentage: '67.42%' },
      { position: '8th', section: 'B', roll: '3', name: 'CHITMAY BARMAN', marks: 798, percentage: '66.50%' },
      { position: '9th', section: 'A', roll: '4', name: 'DHARANA ADHIKARY', marks: 731, percentage: '60.92%' },
      { position: '10th', section: 'A', roll: '6', name: 'SARIFA KHATUN', marks: 718, percentage: '59.83%' },
    ],
  },
  {
    id: 'IX',
    label: 'Class IX',
    bengaliLabel: 'নবম শ্রেণি',
    maxMarks: 1400,
    hasData: true,
    hasGrades: true,
    usesStudentId: true,
    sectionA: [
      { position: '1st', studentId: '01754922000473', name: 'AJIMA KHATUN', marks: 1206, percentage: '86.14%', grade: 'A+' },
      { position: '2nd', studentId: '01754922000471', name: 'SULTANA YESMIN', marks: 1123, percentage: '80.21%', grade: 'A+' },
      { position: '3rd', studentId: '01617321000104', name: 'AINDRILA ROY', marks: 1095, percentage: '78.21%', grade: 'A' },
      { position: '4th', studentId: '01682619000878', name: 'MAHIKA NAWAJ', marks: 1090, percentage: '77.86%', grade: 'A' },
      { position: '5th', studentId: '01754922000472', name: 'NISHAD TAMANNA', marks: 909, percentage: '64.93%', grade: 'A' },
      { position: '6th', studentId: '01754923000007', name: 'DENISHA BARMAN', marks: 858, percentage: '61.29%', grade: 'A' },
      { position: '7th', studentId: '01618019001251', name: 'ALIFA KHATUN', marks: 845, percentage: '60.36%', grade: 'A' },
      { position: '8th', studentId: '01617319000843', name: 'JAYEETA BARMAN', marks: 777, percentage: '55.50%', grade: 'B+' },
      { position: '9th', studentId: '01754922000489', name: 'KAYA RAY', marks: 737, percentage: '52.64%', grade: 'B+' },
      { position: '10th', studentId: '01617319000806', name: 'BIPASA ADHIKARY', marks: 733, percentage: '52.36%', grade: 'B+' },
    ],
    sectionB: [
      { position: '1st', studentId: '01682619000870', name: 'JISHAN ALAM', marks: 1283, percentage: '91.64%', grade: 'AA' },
      { position: '2nd', studentId: '01754922000483', name: 'DIPRO JYOTI KUMAR BARMAN', marks: 1262, percentage: '90.14%', grade: 'AA' },
      { position: '3rd', studentId: '01824521000022', name: 'SAWOM AHMED', marks: 1258, percentage: '89.86%', grade: 'A+' },
      { position: '4th', studentId: '01617321000109', name: 'RAHAM UL ISLAM', marks: 1212, percentage: '86.57%', grade: 'A+' },
      { position: '5th', studentId: '01682719000071', name: 'TAHIM AAYAN ALAM', marks: 1211, percentage: '86.50%', grade: 'A+' },
      { position: '6th', studentId: '01617321000134', name: 'DEB BARMAN', marks: 1092, percentage: '78.00%', grade: 'A' },
      { position: '6th', studentId: '01681819001614', name: 'JYOTIRMOY BARMAN', marks: 1092, percentage: '78.00%', grade: 'A' },
      { position: '7th', studentId: '01681719000037', name: 'ROUNAK BARMAN', marks: 912, percentage: '65.14%', grade: 'A' },
      { position: '8th', studentId: '01754922000486', name: 'DEBOBRATA ADHIKARY', marks: 844, percentage: '60.29%', grade: 'A' },
      { position: '9th', studentId: '01617921000072', name: 'BILAS BARMAN', marks: 824, percentage: '58.86%', grade: 'B+' },
    ],
    overall: [
      { position: '1st', section: 'IX (B)', name: 'JISHAN ALAM', marks: 1283, percentage: '91.64%', grade: 'AA' },
      { position: '2nd', section: 'IX (B)', name: 'DIPRO JYOTI KUMAR BARMAN', marks: 1262, percentage: '90.14%', grade: 'AA' },
      { position: '3rd', section: 'IX (B)', name: 'SAWOM AHMED', marks: 1258, percentage: '89.86%', grade: 'A+' },
      { position: '4th', section: 'IX (B)', name: 'RAHAM UL ISLAM', marks: 1212, percentage: '86.57%', grade: 'A+' },
      { position: '5th', section: 'IX (B)', name: 'TAHIM AAYAN ALAM', marks: 1211, percentage: '86.50%', grade: 'A+' },
      { position: '6th', section: 'IX (A)', name: 'AJIMA KHATUN', marks: 1206, percentage: '86.14%', grade: 'A+' },
      { position: '7th', section: 'IX (A)', name: 'SULTANA YESMIN', marks: 1123, percentage: '80.21%', grade: 'A+' },
      { position: '8th', section: 'IX (A)', name: 'AINDRILA ROY', marks: 1095, percentage: '78.21%', grade: 'A' },
      { position: '9th', section: 'IX (B)', name: 'DEB BARMAN', marks: 1092, percentage: '78.00%', grade: 'A' },
      { position: '9th', section: 'IX (B)', name: 'JYOTIRMOY BARMAN', marks: 1092, percentage: '78.00%', grade: 'A' },
      { position: '10th', section: 'IX (A)', name: 'MAHIKA NAWAJ', marks: 1090, percentage: '77.86%', grade: 'A' },
    ],
  },
];

type ViewMode = 'overall' | 'sectionA' | 'sectionB';

export function MeritList() {
  const [selectedClass, setSelectedClass] = useState<ClassId>('V');
  const [viewMode, setViewMode] = useState<ViewMode>('overall');

  const activeData = meritData.find((c) => c.id === selectedClass)!;
  const rows = activeData[viewMode];
  const topThree = rows.slice(0, 3);
  const showStudentIdColumn = Boolean(activeData.usesStudentId && viewMode !== 'overall');
  const showRollColumn = !activeData.usesStudentId;
  const showGradeColumn = Boolean(activeData.hasGrades);

  const handleClassChange = (id: ClassId) => {
    setSelectedClass(id);
    setViewMode('overall');
  };

  return (
    <Section id="merit-list" className="bg-section-gerua-gold border-b border-ink-900/15">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-900 mb-3">
              Merit Scoresheet · Academic Year 2026
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink-900 leading-tight mb-2">
              Class-Wise Top 10 Achievers
            </h2>
            <p className="text-sm sm:text-base text-slate-muted font-bengali">
              ২০২৬ সালের পরীক্ষায় প্রতিটি শ্রেণির (V – IX) মেধা তালিকা ও সেরা ১০ জন শিক্ষার্থীর ফলাফল।
            </p>
          </div>

          <p className="text-xs font-medium text-charcoal/80 tabular-nums">
            UDISE+ Code: 19031013302 · Sitalkuchi East
          </p>
        </div>

        {/* Class Switcher Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white/85 rounded-xl border border-ink-900/12 shadow-sm">
            {meritData.map((cls) => {
              const active = cls.id === selectedClass;
              return (
                <button
                  key={cls.id}
                  type="button"
                  onClick={() => handleClassChange(cls.id)}
                  className={`px-4 sm:px-5 py-2.5 text-sm font-semibold rounded-lg transition-all whitespace-nowrap ${
                    active
                      ? 'bg-tricolor-deep text-paper shadow-sm'
                      : 'text-charcoal hover:text-ink-900 hover:bg-paper-warm'
                  }`}
                >
                  {cls.label}
                  <span className={`ml-1.5 text-xs font-bengali ${active ? 'text-brass-300' : 'text-charcoal/65'}`}>
                    ({cls.bengaliLabel})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Section Sub-Tabs */}
          {activeData.hasData && (
            <div className="inline-flex items-center gap-1 p-1 bg-white/85 rounded-lg border border-ink-900/12 shadow-sm">
              {[
                { key: 'overall' as ViewMode, label: 'Overall Top 10' },
                { key: 'sectionA' as ViewMode, label: 'Section A' },
                { key: 'sectionB' as ViewMode, label: 'Section B' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setViewMode(tab.key)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
                    viewMode === tab.key
                      ? 'bg-brass-500 text-white'
                      : 'text-charcoal hover:text-ink-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {!activeData.hasData ? (
            <motion.div
              key={`${selectedClass}-empty`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl border border-ink-900/10 shadow-md p-12 sm:p-16 text-center"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-paper-warm text-brass-600 flex items-center justify-center mb-5">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl text-ink-900 mb-2">
                {activeData.label} Merit List Coming Soon
              </h3>
              <p className="font-bengali text-sm sm:text-base text-slate-muted max-w-md mx-auto">
                অষ্টম শ্রেণির (Class VIII) ২০২৬ সালের মেধা তালিকা ও সেরা ১০ জনের ফলাফল শীঘ্রই এখানে যুক্ত করা হবে।
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={`${selectedClass}-${viewMode}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              {/* Top 3 Highlight Strip */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
                {topThree.map((student, idx) => {
                  const Icon = idx === 0 ? Trophy : idx === 1 ? Medal : Award;
                  const cardStyles = [
                    // 1st Position: Royal Gold-Amber Championship
                    {
                      wrapper:
                        'bg-[linear-gradient(135deg,#92400e_0%,#c26a0c_48%,#f59e0b_100%)] text-white border-amber-200/80 shadow-[0_14px_34px_-10px_rgba(180,83,9,0.55)] md:-translate-y-1',
                      label: 'text-amber-100',
                      iconWrap: 'bg-amber-200/20 border border-amber-200/50 text-amber-100',
                      name: 'text-white',
                      meta: 'text-amber-50/85',
                      divider: 'border-white/25',
                      marks: 'text-amber-100',
                      max: 'text-amber-50/80',
                      pct: 'bg-white/20 text-white border border-white/25',
                    },
                    // 2nd Position: Deep Emerald-Green & Silver
                    {
                      wrapper:
                        'bg-[linear-gradient(135deg,#052e16_0%,#0b4619_52%,#15803d_100%)] text-white border-emerald-200/70 shadow-[0_12px_30px_-10px_rgba(11,70,25,0.5)]',
                      label: 'text-emerald-200',
                      iconWrap: 'bg-emerald-200/15 border border-emerald-200/45 text-emerald-100',
                      name: 'text-white',
                      meta: 'text-emerald-50/80',
                      divider: 'border-white/20',
                      marks: 'text-emerald-200',
                      max: 'text-emerald-50/75',
                      pct: 'bg-white/15 text-emerald-50 border border-white/20',
                    },
                    // 3rd Position: Polished Bronze-Copper Cream
                    {
                      wrapper:
                        'bg-[linear-gradient(135deg,#fff7ed_0%,#ffedd5_52%,#fed7aa_100%)] text-[#431407] border-[#c2410c]/45 shadow-[0_12px_28px_-12px_rgba(154,52,18,0.4)]',
                      label: 'text-[#9a3412]',
                      iconWrap: 'bg-[#c2410c]/12 border border-[#c2410c]/30 text-[#9a3412]',
                      name: 'text-[#431407]',
                      meta: 'text-[#7c2d12]/85',
                      divider: 'border-[#c2410c]/20',
                      marks: 'text-[#9a3412]',
                      max: 'text-[#7c2d12]/75',
                      pct: 'bg-[#9a3412] text-white border border-[#9a3412]',
                    },
                  ][idx];

                  return (
                    <article
                      key={`${student.position}-${student.name}`}
                      className={`rounded-2xl p-6 flex flex-col justify-between border-2 transition-transform duration-200 hover:-translate-y-1.5 ${cardStyles.wrapper}`}
                    >
                      <div className="flex items-center justify-between mb-5">
                        <span
                          className={`text-xs font-bold uppercase tracking-[0.15em] tabular-nums ${cardStyles.label}`}
                        >
                          {student.position} Position
                        </span>
                        <span
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${cardStyles.iconWrap}`}
                        >
                          <Icon className="w-5 h-5" />
                        </span>
                      </div>

                      <h3 className={`font-serif text-xl sm:text-[22px] font-bold leading-snug mb-1.5 ${cardStyles.name}`}>
                        {student.name}
                      </h3>

                      <p className={`text-xs font-medium mb-5 tabular-nums ${cardStyles.meta}`}>
                        {[
                          student.section ? (activeData.usesStudentId ? student.section : `Section ${student.section}`) : '',
                          student.roll ? `Roll No. ${student.roll}` : '',
                          student.studentId ? `BSP ID: ${student.studentId}` : '',
                          student.grade ? `Grade ${student.grade}` : '',
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>

                      <div className={`pt-4 border-t flex items-center justify-between gap-2 tabular-nums ${cardStyles.divider}`}>
                        <div>
                          <span className={`font-serif text-3xl font-bold ${cardStyles.marks}`}>
                            {student.marks}
                          </span>
                          <span className={`text-xs ml-1 ${cardStyles.max}`}>
                            / {activeData.maxMarks}
                          </span>
                        </div>
                        <span className={`text-xs sm:text-sm font-bold px-2.5 py-1 rounded-md ${cardStyles.pct}`}>
                          {formatPct(student.marks, activeData.maxMarks, student.percentage)}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Complete Top 10 Scoresheet Table */}
              <div className="bg-white rounded-2xl border border-ink-900/12 shadow-md overflow-hidden">
                <div className="px-6 py-4 bg-ink-900 text-paper flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-lg sm:text-xl font-semibold">
                    {activeData.label} —{' '}
                    {viewMode === 'overall'
                      ? 'Overall Combined Top 10'
                      : viewMode === 'sectionA'
                      ? 'Section A Top 10'
                      : 'Section B Top 10'}
                  </h3>
                  <span className="text-xs text-brass-300 tabular-nums">
                    Full Marks: {activeData.maxMarks} · Academic Year 2026
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-paper-border bg-paper-warm/70 text-[11px] font-semibold uppercase tracking-[0.12em] text-charcoal">
                        <th className="py-3.5 px-5 w-24">Position</th>
                        <th className="py-3.5 px-5">Student Name</th>
                        {viewMode === 'overall' && (
                          <th className="py-3.5 px-5 w-28">Section</th>
                        )}
                        {showRollColumn && (
                          <th className="py-3.5 px-5 w-24">Roll No.</th>
                        )}
                        {showStudentIdColumn && (
                          <th className="py-3.5 px-5 w-44">Student ID (BSP)</th>
                        )}
                        <th className="py-3.5 px-5 text-right w-36">
                          Marks ({activeData.maxMarks})
                        </th>
                        <th className="py-3.5 px-5 text-right w-28">Percentage</th>
                        {showGradeColumn && (
                          <th className="py-3.5 px-5 text-center w-24">Grade</th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-paper-border/80 text-sm">
                      {rows.map((student, idx) => {
                        const rowTint =
                          idx === 0
                            ? 'bg-amber-50/90 hover:bg-amber-100/80'
                            : idx === 1
                            ? 'bg-emerald-50/80 hover:bg-emerald-100/70'
                            : idx === 2
                            ? 'bg-orange-50/90 hover:bg-orange-100/80'
                            : 'hover:bg-paper-warm/60';
                        const posColor =
                          idx === 0
                            ? 'text-amber-700'
                            : idx === 1
                            ? 'text-emerald-800'
                            : idx === 2
                            ? 'text-[#9a3412]'
                            : 'text-ink-900';
                        return (
                        <tr
                          key={`${viewMode}-${student.studentId ?? student.roll ?? idx}-${student.name}`}
                          className={`transition-colors ${rowTint}`}
                        >
                          <td className={`py-3.5 px-5 font-bold tabular-nums ${posColor}`}>
                            {student.position}
                          </td>
                          <td className="py-3.5 px-5 font-semibold text-charcoal">
                            {student.name}
                          </td>
                          {viewMode === 'overall' && (
                            <td className="py-3.5 px-5 text-slate-muted tabular-nums">
                              {student.section}
                            </td>
                          )}
                          {showRollColumn && (
                            <td className="py-3.5 px-5 text-slate-muted tabular-nums">
                              {student.roll}
                            </td>
                          )}
                          {showStudentIdColumn && (
                            <td className="py-3.5 px-5 text-slate-muted tabular-nums font-mono text-xs">
                              {student.studentId}
                            </td>
                          )}
                          <td className="py-3.5 px-5 text-right font-semibold text-ink-900 tabular-nums">
                            {student.marks}
                            <span className="text-slate-muted font-normal text-xs ml-1">
                              / {activeData.maxMarks}
                            </span>
                          </td>
                          <td className="py-3.5 px-5 text-right font-semibold text-brass-600 tabular-nums">
                            {formatPct(student.marks, activeData.maxMarks, student.percentage)}
                          </td>
                          {showGradeColumn && (
                            <td className="py-3.5 px-5 text-center font-bold text-ink-900">
                              {student.grade}
                            </td>
                          )}
                        </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  );
}
