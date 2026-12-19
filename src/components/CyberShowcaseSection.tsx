import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap, Code2, ArrowRight } from 'lucide-react';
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
    title: 'AI & Neural Systems',
    desc: 'Smart diagnostics, prediction models & IEEE research builds.',
    tag: 'IEEE 2026',
    image: '/assets/service-ieee.webp',
    alt: 'AI neural network project and research blueprint displayed on laptop',
  },
  {
    title: 'FinTech & Analytics',
    desc: 'Payment dashboards, fraud alerts & live cloud KPIs.',
    tag: 'High Demand',
    image: '/assets/service-cloud.webp',
    alt: 'FinTech analytics and SaaS cloud dashboard with glowing graphs',
  },
  {
    title: 'Generative AI Agents',
    desc: 'Custom chatbots, document search & RAG automation.',
    tag: 'Flagship',
    image: '/assets/service-ai.webp',
    alt: 'Generative AI assistant connected to vector document search',
  },
];

const INTERNSHIP_PREVIEWS = [
  {
    title: 'Generative AI & LLMs',
    desc: 'Build live AI chatbots & RAG apps in 5–30 days.',
    tag: 'MSME Cert',
    image: '/assets/service-ai.webp',
    alt: 'AI chatbot and RAG lab environment for LLM internship',
  },
  {
    title: 'Full-Stack Web & Cloud',
    desc: 'Ship real React, Next.js & TypeScript apps live.',
    tag: 'Portfolio Ready',
    image: '/assets/intern-fullstack.webp',
    alt: 'Full-stack React Next.js TypeScript coding internship workspace',
  },
  {
    title: 'Product & UI/UX Engineering',
    desc: 'Design modern web & mobile interfaces from scratch.',
    tag: 'Hands-On Labs',
    image: '/assets/service-uiux.webp',
    alt: 'UI/UX design system and wireframe boards for hands-on training',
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
            {items.map((item) => (
              <div
                key={item.title}
                onClick={() =>
                  onOpenInquiry(
                    activeTab === 'domains' ? 'Academic Projects' : 'AI Internship',
                    item.title
                  )
                }
                className="aurora-card aurora-border-glow rounded-3xl overflow-hidden flex flex-col justify-between cursor-pointer group"
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#03050A]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060B18] via-[#060B18]/15 to-transparent" />
                  <span className="aurora-pill backdrop-blur-md absolute top-3.5 right-3.5 text-[11px] font-semibold px-3 py-1 rounded-full">
                    {item.tag}
                  </span>
                </div>

                <div className="p-5 sm:p-6 pt-3 flex flex-col flex-grow justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-200 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-300/80 mt-1.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-cyan-200 group-hover:text-white transition-colors">
                    <span>{activeTab === 'domains' ? 'Ask about domain' : 'Apply now'}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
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
