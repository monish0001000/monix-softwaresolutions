import React from 'react';
import { ArrowUpRight, Sparkles, ShieldCheck, Bot, FileText, Activity, Lock } from 'lucide-react';
import { Language } from '../types';
import { ScrollReveal, StaggerGrid, StaggerItem } from './ScrollReveal';

interface ProjectShowcaseProps {
  lang?: Language;
  onOpenInquiry?: (service: string, category: string) => void;
  onSelectCategoryDetail?: (cat: string, serviceType: 'web' | 'mobile' | 'internship' | 'projects') => void;
}

const MiniSentinelPreview: React.FC = () => (
  <div className="w-full h-full bg-gradient-to-br from-[#06111F] via-[#040812] to-[#0A1026] p-5 pt-14 flex flex-col justify-between">
    <div className="flex items-center justify-between">
      <div className="inline-flex items-center gap-2 text-[11px] font-semibold text-emerald-300">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span>Live Threat Shield</span>
      </div>
      <Lock className="w-3.5 h-3.5 text-cyan-300/70" />
    </div>

    <div className="grid grid-cols-3 gap-2.5 my-3">
      <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.07]">
        <p className="text-[10px] text-slate-400">Events/s</p>
        <p className="text-base font-bold text-[#00F2FE]">12.4k</p>
      </div>
      <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.07]">
        <p className="text-[10px] text-slate-400">Blocked</p>
        <p className="text-base font-bold text-emerald-300">99.8%</p>
      </div>
      <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.07]">
        <p className="text-[10px] text-slate-400">Latency</p>
        <p className="text-base font-bold text-indigo-300">14ms</p>
      </div>
    </div>

    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-[11px] text-slate-300 bg-white/[0.03] px-3 py-1.5 rounded-lg border border-white/[0.06]">
        <span className="inline-flex items-center gap-1.5"><ShieldCheck className="w-3 h-3 text-emerald-400" />API Gateway</span>
        <span className="text-emerald-300 font-medium">Protected</span>
      </div>
      <div className="flex items-center justify-between text-[11px] text-slate-300 bg-white/[0.03] px-3 py-1.5 rounded-lg border border-white/[0.06]">
        <span className="inline-flex items-center gap-1.5"><Activity className="w-3 h-3 text-[#00F2FE]" />Anomaly Engine</span>
        <span className="text-cyan-300 font-medium">Active</span>
      </div>
    </div>
  </div>
);

const MiniAuraPreview: React.FC = () => (
  <div className="w-full h-full bg-gradient-to-br from-[#070E22] via-[#050814] to-[#0E1330] p-5 pt-14 flex flex-col justify-between">
    <div className="flex items-center justify-between">
      <div className="inline-flex items-center gap-2 text-[11px] font-semibold text-cyan-200">
        <Bot className="w-3.5 h-3.5 text-[#00F2FE]" />
        <span>Aura AI &middot; Docs Connected</span>
      </div>
      <FileText className="w-3.5 h-3.5 text-indigo-300/70" />
    </div>

    <div className="space-y-2.5 my-2">
      <div className="ml-auto max-w-[82%] px-3.5 py-2 rounded-2xl rounded-tr-sm bg-gradient-to-r from-[#00F2FE]/20 to-[#4F7CFF]/20 border border-[#00F2FE]/30 text-[11px] text-white">
        Summarize our Q4 sales PDF &amp; draft follow-up emails.
      </div>
      <div className="mr-auto max-w-[88%] px-3.5 py-2.5 rounded-2xl rounded-tl-sm bg-white/[0.05] border border-white/[0.08] text-[11px] text-slate-200 leading-relaxed">
        Found <strong className="text-cyan-200">3 key insights</strong> (+34% growth). Follow-up drafts ready for review.
      </div>
    </div>

    <div className="flex items-center gap-2 text-[10px] text-slate-400">
      <span className="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08]">Q4_Report.pdf</span>
      <span className="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08]">CRM Sync</span>
      <span className="ml-auto text-emerald-300 font-medium">18ms</span>
    </div>
  </div>
);

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  desc: string;
  highlights: string[];
  image?: string;
  alt?: string;
  renderPreview?: () => React.ReactNode;
  serviceType: 'web' | 'mobile' | 'internship' | 'projects';
  inquiryService: string;
}

const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'commerce-suite',
    title: 'MONIX Commerce Suite',
    category: 'E-Commerce & Web',
    desc: 'Responsive storefront & live inventory dashboard built for fast mobile checkouts.',
    highlights: ['Web + Mobile', 'Payments'],
    image: '/assets/showcase-web.webp',
    alt: 'E-commerce storefront and inventory dashboard on laptop and mobile',
    serviceType: 'web',
    inquiryService: 'Website Development',
  },
  {
    id: 'fullstack-lab',
    title: 'Cloud Developer Portal',
    category: 'Custom Web Software',
    desc: 'Modern React, Next.js & TypeScript workspace built for enterprise teams.',
    highlights: ['React & Next.js', 'TypeScript'],
    image: '/assets/intern-fullstack.webp',
    alt: 'Modern React Next.js TypeScript software development platform',
    serviceType: 'web',
    inquiryService: 'Website Development',
  },
  {
    id: 'sentinel-soc',
    title: 'Sentinel SOC Dashboard',
    category: 'Cybersecurity Software',
    desc: 'Real-time threat monitoring and automated alert containment in one clean view.',
    highlights: ['Live Telemetry', 'Security'],
    renderPreview: () => <MiniSentinelPreview />,
    serviceType: 'projects',
    inquiryService: 'Academic Projects',
  },
  {
    id: 'aura-ai',
    title: 'Aura AI Assistant',
    category: 'Conversational AI',
    desc: 'Custom AI assistant answering questions directly from your company documents.',
    highlights: ['Document Search', 'Smart Chat'],
    renderPreview: () => <MiniAuraPreview />,
    serviceType: 'internship',
    inquiryService: 'AI Internship',
  },
];

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({
  onOpenInquiry,
  onSelectCategoryDetail,
}) => {
  const handleAction = (project: ProjectItem) => {
    if (onSelectCategoryDetail) onSelectCategoryDetail(project.title, project.serviceType);
    else if (onOpenInquiry) onOpenInquiry(project.inquiryService, project.title);
  };

  return (
    <section id="portfolio" className="relative w-full text-[#F0F6FC] py-16 sm:py-24">
      <div className="relative max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <span className="aurora-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Featured Work</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#F0F6FC] tracking-tight">
              Software &amp; products <span className="aurora-text">we&apos;ve shipped.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-300/80 max-w-md leading-relaxed">
            Custom stores, web software, security dashboards &amp; AI assistants — zero generic templates.
          </p>
        </ScrollReveal>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FEATURED_PROJECTS.map((project) => (
            <StaggerItem key={project.id}>
              <div
                onClick={() => handleAction(project)}
                className="group aurora-card aurora-border-glow relative rounded-3xl flex flex-col justify-between cursor-pointer overflow-hidden h-full"
              >
                <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#03050A]">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.alt || project.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    project.renderPreview && project.renderPreview()
                  )}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#060B18] to-transparent" />
                  <span className="aurora-pill backdrop-blur-md absolute top-4 left-4 text-xs font-semibold px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>

                <div className="relative z-10 p-6 sm:p-7 pt-4 flex flex-col flex-grow justify-between">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#F0F6FC] tracking-tight group-hover:text-cyan-200 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-300/80 leading-relaxed mt-2 mb-5">
                      {project.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                      {project.highlights.map((chip, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-full text-xs bg-white/[0.05] border border-white/[0.08] text-slate-200"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-[#00F2FE] transition-colors shrink-0">
                      <span>Inspect</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};
