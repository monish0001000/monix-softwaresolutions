import React, { useState } from 'react';
import { CheckCircle2, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { Language } from '../../types';
import { ScrollReveal, StaggerGrid, StaggerItem } from '../ScrollReveal';

interface ProjectsPageProps {
  lang: Language;
  onOpenInquiryWithProject: (projectCategory: string) => void;
  onSelectCategoryDetail: (catTitle: string, serviceType: 'projects') => void;
}

type DomainGroup = 'all' | 'ai' | 'security' | 'web' | 'mobile' | 'industry';

interface CSProjectDomain {
  title: string;
  group: Exclude<DomainGroup, 'all'>;
  groupLabel: string;
  desc: string;
  image: string;
}

// 16 CS & Software-Only Project Domains — EVERY single card has its own UNIQUE 16:9 image inside this page (ZERO repeats!)
const CS_DOMAINS: CSProjectDomain[] = [
  { title: 'Artificial Intelligence & ML', group: 'ai', groupLabel: 'AI & Data', desc: 'Prediction, recommendation & classification systems in Python.', image: '/assets/service-ieee.webp' },
  { title: 'Generative AI & LLM Agents', group: 'ai', groupLabel: 'AI & Data', desc: 'Multi-step AI agents, smart assistants & automation workflows.', image: '/assets/service-ai.webp' },
  { title: 'Document Search & RAG Systems', group: 'ai', groupLabel: 'AI & Data', desc: 'PDF chat, vector embeddings & citation-grounded AI search.', image: '/assets/catalog/ai-rag.webp' },
  { title: 'Voice AI & NLP Analysis', group: 'ai', groupLabel: 'AI & Data', desc: 'Speech assistants, sentiment detection & multilingual bots.', image: '/assets/catalog/ai-voice.webp' },
  { title: 'Data Science & Big Analytics', group: 'ai', groupLabel: 'AI & Data', desc: 'Forecasting dashboards, KPI pipelines & real dataset analytics.', image: '/assets/service-cloud.webp' },

  { title: 'Cybersecurity & SOC Systems', group: 'security', groupLabel: 'Security', desc: 'Threat monitoring dashboards, scanners & intrusion alerts.', image: '/assets/portfolio/sentinel-soc.webp' },
  { title: 'Phishing & Attack Simulation', group: 'security', groupLabel: 'Security', desc: 'Interactive awareness labs visualizing real-world web attacks.', image: '/assets/portfolio/awareness-sim.webp' },

  { title: 'Full-Stack Web & SaaS', group: 'web', groupLabel: 'Web & Cloud', desc: 'Scalable React, Next.js, Node & SQL web applications.', image: '/assets/intern-fullstack.webp' },
  { title: 'Cloud OS & P2P Systems', group: 'web', groupLabel: 'Web & Cloud', desc: 'Browser-based cloud workspaces, virtual files & peer networking.', image: '/assets/portfolio/monix-webos.webp' },
  { title: 'UI / UX & Interactive Portals', group: 'web', groupLabel: 'Web & Cloud', desc: 'Design systems, dashboards & responsive web experiences.', image: '/assets/service-uiux.webp' },

  { title: 'Android, iOS & Flutter Apps', group: 'mobile', groupLabel: 'Mobile & Apps', desc: 'Cross-platform mobile apps for campus & everyday services.', image: '/assets/service-mobile.webp' },
  { title: 'Delivery & Live GPS Apps', group: 'mobile', groupLabel: 'Mobile & Apps', desc: 'Real-time route tracking, food/parcel ordering & ETA systems.', image: '/assets/catalog/delivery-app.webp' },

  { title: 'FinTech & Billing Software', group: 'industry', groupLabel: 'Domain Software', desc: 'GST invoicing, POS billing, expense & payment tracking suites.', image: '/assets/catalog/billing-pos.webp' },
  { title: 'Healthcare & EHR Portals', group: 'industry', groupLabel: 'Domain Software', desc: 'Patient queues, appointments, pharmacy & medical record software.', image: '/assets/catalog/hospital-erp.webp' },
  { title: 'EdTech & College ERP', group: 'industry', groupLabel: 'Domain Software', desc: 'LMS portals, attendance, fees, timetables & exam dashboards.', image: '/assets/catalog/school-erp.webp' },
  { title: 'Smart Retail & Logistics', group: 'industry', groupLabel: 'Domain Software', desc: 'Inventory control, stock alerts & warehouse management systems.', image: '/assets/catalog/inventory.webp' },
];

const GROUPS: { id: DomainGroup; label: string }[] = [
  { id: 'all', label: `All Domains (${CS_DOMAINS.length})` },
  { id: 'ai', label: 'AI & Data' },
  { id: 'security', label: 'Security' },
  { id: 'web', label: 'Web & Cloud' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'industry', label: 'Domain Software' },
];

const DELIVERABLES = [
  { title: 'Working Source Code', desc: 'Clean, tested code ready to run.' },
  { title: '50+ Page Report', desc: 'University-format Word & PDF.' },
  { title: 'Viva PPT Slides', desc: 'Presentation deck included.' },
  { title: 'IEEE Paper & Abstract', desc: 'Diagrams & synopsis ready.' },
  { title: 'Live Remote Setup', desc: 'Installed on your laptop.' },
  { title: 'Viva Q&A Support', desc: 'Clear step-by-step walkthrough.' },
];

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onOpenInquiryWithProject }) => {
  const [activeGroup, setActiveGroup] = useState<DomainGroup>('all');
  const filtered = activeGroup === 'all' ? CS_DOMAINS : CS_DOMAINS.filter((d) => d.group === activeGroup);

  return (
    <div className="monix-aurora-canvas text-[#F0F6FC] min-h-screen pb-20 sm:pb-24">
      <div className="relative pt-10 sm:pt-16 lg:pt-24 pb-7 sm:pb-12">
        <ScrollReveal direction="up" className="max-w-4xl mx-auto px-3.5 sm:px-6 text-center space-y-3.5 sm:space-y-5">
          <span className="aurora-pill inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Computer Science &amp; Software Domains</span>
          </span>

          <h1 className="text-[clamp(1.6rem,6vw,3.5rem)] font-extrabold text-white tracking-tight leading-[1.12]">
            Any Software Domain. <span className="aurora-text">College to Enterprise.</span>
          </h1>

          <p className="text-xs sm:text-lg text-slate-300/85 max-w-2xl mx-auto leading-relaxed">
            16 software-only domains spanning AI, security, web, cloud, mobile, and business systems — each ready with code, report &amp; mentorship.
          </p>

          <div className="pt-2 flex flex-nowrap overflow-x-auto no-scrollbar justify-start sm:justify-center sm:flex-wrap gap-2 -mx-3.5 px-3.5 sm:mx-0 sm:px-0 py-1">
            {GROUPS.map((g) => (
              <button
                key={g.id}
                onClick={() => setActiveGroup(g.id)}
                className={`shrink-0 whitespace-nowrap px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeGroup === g.id
                    ? 'aurora-btn-primary'
                    : 'bg-[#080D1C]/85 text-slate-300 border border-white/10 hover:text-white hover:border-cyan-400/35'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </ScrollReveal>
      </div>

      <div className="max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <StaggerGrid className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5 lg:gap-6">
          {filtered.map((domain) => (
            <StaggerItem key={domain.title}>
              <div
                onClick={() => onOpenInquiryWithProject(domain.title)}
                className="group aurora-card aurora-border-glow rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col justify-between cursor-pointer h-full"
              >
                <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] overflow-hidden bg-[#03050A]">
                  <img
                    src={domain.image}
                    alt={domain.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060B18] via-[#060B18]/15 to-transparent" />
                  <span className="aurora-pill backdrop-blur-md absolute top-2 right-2 sm:top-3.5 sm:right-3.5 text-[9px] sm:text-[11px] font-semibold px-2 sm:px-3 py-0.5 sm:py-1 rounded-full max-w-[85%] truncate">
                    {domain.groupLabel}
                  </span>
                </div>

                <div className="p-3 sm:p-5 lg:p-6 pt-2 sm:pt-3 flex flex-col flex-grow justify-between">
                  <div>
                    <h3 className="text-[13px] sm:text-lg font-bold text-white group-hover:text-cyan-200 transition-colors leading-snug">
                      {domain.title}
                    </h3>
                    <p className="text-[11px] sm:text-sm text-slate-300/80 mt-1 sm:mt-1.5 leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-none">
                      {domain.desc}
                    </p>
                  </div>

                  <div className="mt-3 pt-2.5 sm:mt-5 sm:pt-4 border-t border-white/[0.06] flex items-center justify-between text-[10.5px] sm:text-xs font-semibold text-cyan-200 group-hover:text-white transition-colors">
                    <span className="sm:hidden">Get topic</span>
                    <span className="hidden sm:inline">Request topic &amp; quote</span>
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform shrink-0" />
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>

      <div className="max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-10 sm:pt-16">
        <ScrollReveal direction="scale">
          <div className="p-5 sm:p-8 lg:p-9 rounded-2xl sm:rounded-3xl aurora-card aurora-border-glow">
            <h2 className="text-lg sm:text-2xl font-bold text-white mb-4 sm:mb-6 text-center flex items-center justify-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#00F2FE] shrink-0" />
              <span>Included with Every Project</span>
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
              {DELIVERABLES.map((item) => (
                <div key={item.title} className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-[#03050A]/50 border border-white/[0.06]">
                  <div className="flex items-start sm:items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold text-white leading-snug">
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00F2FE] shrink-0 mt-0.5 sm:mt-0" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-[10.5px] sm:text-xs text-slate-400 mt-1 pl-5 sm:pl-6 leading-snug">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default ProjectsPage;
