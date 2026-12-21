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
  CheckCircle2,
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
    desc: 'Smart diagnostics, patient portals & medical prediction models.',
    tag: 'IEEE 2026',
    perks: ['Full Source Code', '50+ Page Report'],
    icon: Activity,
    gradient: 'from-cyan-500/20 via-teal-500/10 to-transparent',
    iconColor: 'text-cyan-300',
  },
  {
    title: 'FinTech & Banking',
    desc: 'Payment dashboards, fraud alerts & digital wallet systems.',
    tag: 'High Demand',
    perks: ['Working APIs', 'Viva PPT Deck'],
    icon: Landmark,
    gradient: 'from-blue-500/20 via-indigo-500/10 to-transparent',
    iconColor: 'text-blue-300',
  },
  {
    title: 'Generative AI Agents',
    desc: 'Custom chatbots, document search & automated RAG workflows.',
    tag: 'Flagship',
    perks: ['Live Cloud Demo', 'IEEE Paper Guide'],
    icon: Bot,
    gradient: 'from-indigo-500/25 via-cyan-500/10 to-transparent',
    iconColor: 'text-indigo-300',
  },
];

const INTERNSHIP_PREVIEWS = [
  {
    title: 'Generative AI & LLMs',
    desc: 'Build live AI chatbots & RAG apps in 5, 15, or 30 days.',
    tag: 'MSME Cert',
    perks: ['Live Mentorship', 'Deployed Project'],
    icon: Cpu,
    gradient: 'from-cyan-500/22 via-blue-500/10 to-transparent',
    iconColor: 'text-cyan-300',
  },
  {
    title: 'Cybersecurity & SOC',
    desc: 'Hands-on ethical hacking, OWASP defense & threat labs.',
    tag: 'Live Labs',
    perks: ['Real Audit Report', 'QR Certificate'],
    icon: Shield,
    gradient: 'from-emerald-500/20 via-cyan-500/10 to-transparent',
    iconColor: 'text-emerald-300',
  },
  {
    title: 'Full-Stack Web & Cloud',
    desc: 'Ship production React, Next.js & API systems live.',
    tag: 'Portfolio Ready',
    perks: ['GitHub Workflow', 'Senior Review'],
    icon: Terminal,
    gradient: 'from-indigo-500/22 via-sky-500/10 to-transparent',
    iconColor: 'text-indigo-300',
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
    <section id="cyber-showcase" className="relative py-11 sm:py-16 lg:py-24">
      <div className="w-full max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-7 sm:mb-11">
          <div>
            <p className="text-[11px] sm:text-xs font-semibold text-[#00F2FE] tracking-widest uppercase mb-1.5 sm:mb-2">
              For Students &amp; Teams
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
              Projects &amp; <span className="aurora-text">AI Internships</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#080D1C]/85 border border-white/10 self-start md:self-auto w-full sm:w-auto">
            <button
              onClick={() => setActiveTab('domains')}
              className={`flex-1 sm:flex-initial justify-center px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'domains'
                  ? 'aurora-btn-primary'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Code2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="whitespace-nowrap">Project Domains</span>
            </button>
            <button
              onClick={() => setActiveTab('internships')}
              className={`flex-1 sm:flex-initial justify-center px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'internships'
                  ? 'aurora-btn-primary'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="whitespace-nowrap">AI Internships</span>
            </button>
          </div>
        </ScrollReveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-5 lg:gap-6"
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
                  className="aurora-card aurora-border-glow relative rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex flex-row md:flex-col items-start md:items-stretch justify-between gap-3.5 md:gap-0 cursor-pointer group overflow-hidden"
                >
                  <div className={`pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full bg-gradient-to-br ${item.gradient} blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-500`} />

                  {/* Mobile left icon tile / Desktop top row */}
                  <div className="relative z-10 flex items-center justify-between md:mb-5 shrink-0">
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br ${item.gradient} border border-white/10 flex items-center justify-center ${item.iconColor} group-hover:scale-105 transition-transform`}>
                      <Icon className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                    </div>
                    <span className="hidden md:inline-flex aurora-pill text-[11px] font-semibold px-3 py-1 rounded-full">
                      {item.tag}
                    </span>
                  </div>

                  <div className="relative z-10 flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-[14.5px] sm:text-lg lg:text-xl font-bold text-white group-hover:text-cyan-200 transition-colors leading-snug">
                          {item.title}
                        </h3>
                        <span className="md:hidden aurora-pill text-[9.5px] font-semibold px-2 py-0.5 rounded-full shrink-0">
                          {item.tag}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300/80 mt-1 sm:mt-2 leading-snug sm:leading-relaxed">
                        {item.desc}
                      </p>

                      <div className="mt-2.5 sm:mt-4 flex flex-wrap gap-x-3 gap-y-1">
                        {item.perks.map((perk) => (
                          <span key={perk} className="inline-flex items-center gap-1 text-[10.5px] sm:text-xs text-slate-300">
                            <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#00F2FE] shrink-0" />
                            <span>{perk}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-3 pt-2.5 sm:mt-5 sm:pt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] sm:text-xs font-semibold text-cyan-200 group-hover:text-white transition-colors">
                      <span>{activeTab === 'domains' ? 'Ask about domain' : 'Apply now'}</span>
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 sm:mt-9 flex justify-center">
          <button
            onClick={handleExploreAll}
            className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-xs sm:text-sm font-semibold text-white transition-all cursor-pointer"
          >
            <span>
              {activeTab === 'domains'
                ? 'Explore all project domains'
                : 'Explore all AI internships & syllabus'}
            </span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00F2FE]" />
          </button>
        </div>
      </div>
    </section>
  );
};
