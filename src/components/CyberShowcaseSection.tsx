import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  GraduationCap,
  Code2,
  ArrowRight,
  Activity,
  Landmark,
  Bot,
  Shield,
  Terminal,
  Cpu,
} from 'lucide-react';
import { Language, PageView } from '../types';
import { ScrollReveal } from './ScrollReveal';

interface CyberShowcaseSectionProps {
  lang?: Language;
  onOpenInquiry: (service: string, category?: string) => void;
  onSelectCategoryDetail?: (catTitle: string, serviceType: 'internship' | 'projects') => void;
  onNavigate?: (view: PageView) => void;
}

const DOMAIN_PREVIEWS = [
  {
    title: 'AI & Healthcare',
    desc: 'Smart diagnostics, patient portals & medical AI.',
    tag: 'IEEE 2026',
    icon: Activity,
  },
  {
    title: 'FinTech & Banking',
    desc: 'Payment dashboards, fraud alerts & wallets.',
    tag: 'High Demand',
    icon: Landmark,
  },
  {
    title: 'Generative AI Agents',
    desc: 'Custom chatbots, RAG search & automation.',
    tag: 'Flagship',
    icon: Bot,
  },
];

const INTERNSHIP_PREVIEWS = [
  {
    title: 'Generative AI & LLMs',
    desc: 'Build live AI chatbots & RAG apps in 5–30 days.',
    tag: 'MSME Cert',
    icon: Cpu,
  },
  {
    title: 'Cybersecurity & SOC',
    desc: 'Hands-on web security & ethical hacking labs.',
    tag: 'Live Labs',
    icon: Shield,
  },
  {
    title: 'Full-Stack Web & Cloud',
    desc: 'Ship real React, API & cloud projects live.',
    tag: 'Portfolio Ready',
    icon: Terminal,
  },
];

export const CyberShowcaseSection: React.FC<CyberShowcaseSectionProps> = ({
  onOpenInquiry,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<'domains' | 'internships'>('domains');
  const items = activeTab === 'domains' ? DOMAIN_PREVIEWS : INTERNSHIP_PREVIEWS;

  const handleExploreAll = () => {
    if (onNavigate) {
      onNavigate(activeTab === 'domains' ? 'academic-projects' : 'ai-internships');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section id="cyber-showcase" className="relative py-16 sm:py-24">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-semibold text-[#00F2FE] tracking-widest uppercase mb-2">
              For Students &amp; Teams
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
              Projects &amp; <span className="aurora-text">AI Internships</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#080D1C]/80 border border-white/10 self-start md:self-auto">
            <button
              onClick={() => setActiveTab('domains')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${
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
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${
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

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  onClick={() =>
                    onOpenInquiry(
                      activeTab === 'domains' ? 'Academic Projects' : 'AI Internship',
                      item.title
                    )
                  }
                  className="aurora-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between cursor-pointer group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-400/15 to-indigo-500/15 border border-white/10 flex items-center justify-center text-[#00F2FE]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="aurora-pill text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-200 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-300/80 mt-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-cyan-200 group-hover:text-white transition-colors">
                    <span>{activeTab === 'domains' ? 'Ask about domain' : 'Apply now'}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex justify-center">
          <button
            onClick={handleExploreAll}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-sm font-semibold text-white transition-all cursor-pointer"
          >
            <span>
              {activeTab === 'domains'
                ? 'Explore all project domains'
                : 'Explore all AI internships & syllabus'}
            </span>
            <ArrowRight className="w-4 h-4 text-[#00F2FE]" />
          </button>
        </div>
      </div>
    </section>
  );
};
