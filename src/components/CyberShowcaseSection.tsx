import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap, Code2, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { CyberDomainsSection } from './CyberDomainsSection';
import { CyberInternshipsSection } from './CyberInternshipsSection';
import { ScrollReveal } from './ScrollReveal';

interface CyberShowcaseSectionProps {
  lang?: Language;
  onOpenInquiry: (service: string, category?: string) => void;
  onSelectCategoryDetail?: (catTitle: string, serviceType: 'internship' | 'projects') => void;
}

export const CyberShowcaseSection: React.FC<CyberShowcaseSectionProps> = ({
  lang = 'en',
  onOpenInquiry,
  onSelectCategoryDetail,
}) => {
  const [activeTab, setActiveTab] = useState<'domains' | 'internships'>('domains');

  return (
    <section id="cyber-showcase" className="relative py-16 sm:py-24">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="aurora-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Explore Solutions</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
              Project Domains &amp; <span className="aurora-text">AI Internships</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300/80 mt-2.5 leading-relaxed">
              Switch between our ready-to-build software domains and hands-on live training programs.
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-[#080D1C]/80 backdrop-blur-xl border border-white/10 self-start md:self-auto shadow-lg">
            <button
              onClick={() => setActiveTab('domains')}
              className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                activeTab === 'domains'
                  ? 'aurora-btn-primary'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Code2 className="w-4 h-4" />
              <span>Project Domains</span>
            </button>
            <button
              onClick={() => setActiveTab('internships')}
              className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                activeTab === 'internships'
                  ? 'aurora-btn-primary'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>AI Internships</span>
            </button>
          </div>
        </ScrollReveal>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {activeTab === 'domains' ? (
            <CyberDomainsSection
              lang={lang}
              onOpenInquiryWithDomain={(domain) => onOpenInquiry('Academic Projects', domain)}
              onSelectCategoryDetail={(cat) => onSelectCategoryDetail && onSelectCategoryDetail(cat, 'projects')}
            />
          ) : (
            <CyberInternshipsSection
              lang={lang}
              onOpenInquiryWithProgram={(prog) => onOpenInquiry('AI Internship', prog)}
              onSelectCategoryDetail={(cat) => onSelectCategoryDetail && onSelectCategoryDetail(cat, 'internship')}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};
