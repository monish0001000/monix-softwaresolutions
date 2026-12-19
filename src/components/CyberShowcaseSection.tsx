import React, { useState } from 'react';
import { GraduationCap, Code2 } from 'lucide-react';
import { Language } from '../types';
import { CyberDomainsSection } from './CyberDomainsSection';
import { CyberInternshipsSection } from './CyberInternshipsSection';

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
    <section id="cyber-showcase" className="bg-[#07090E] relative border-t border-white/[0.06] pt-20 sm:pt-24">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-[#00F2FE] tracking-widest uppercase mb-2">
              Explore Solutions
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Project Domains &amp; Live AI Internships
            </h2>
            <p className="text-sm text-slate-400 mt-2">
              Switch between our ready-to-build software domains and hands-on training programs.
            </p>
          </div>

          {/* Clean Google/OpenAI-style Segmented Switcher */}
          <div className="inline-flex items-center gap-1 p-1 bg-[#0B0F19] rounded-full border border-white/10 self-start sm:self-auto">
            <button
              onClick={() => setActiveTab('domains')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'domains'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Code2 className="w-4 h-4" />
              <span>Project Domains</span>
            </button>
            <button
              onClick={() => setActiveTab('internships')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'internships'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>AI Internships</span>
            </button>
          </div>
        </div>
      </div>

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
    </section>
  );
};
