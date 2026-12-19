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
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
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
                  className="aurora-card aurora-border-glow relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between cursor-pointer group overflow-hidden"
                >
                  <div className={`pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gradient-to-br ${item.gradient} blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-500`} />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-6">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.gradient} border border-white/10 flex items-center justify-center ${item.iconColor} group-hover:scale-110 transition-transform`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="aurora-pill text-[11px] font-semibold px-3 py-1 rounded-full">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-300/80 mt-2 leading-relaxed">
                      {item.desc}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5">
                      {item.perks.map((perk) => (
                        <span key={perk} className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#00F2FE] shrink-0" />
                          <span>{perk}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="relative z-10 mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-semibold text-cyan-200 group-hover:text-white transition-colors">
                    <span>{activeTab === 'domains' ? 'Ask about domain' : 'Apply now'}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        <div className="mt-9 flex justify-center">
          <button
            onClick={handleExploreAll}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-sm font-semibold text-white transition-all cursor-pointer"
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
