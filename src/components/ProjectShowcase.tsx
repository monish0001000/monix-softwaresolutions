import React from 'react';
import { Shield, Terminal, Globe, Cpu, ArrowUpRight, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { ScrollReveal, StaggerGrid, StaggerItem } from './ScrollReveal';

interface ProjectShowcaseProps {
  lang?: Language;
  onOpenInquiry?: (service: string, category: string) => void;
  onSelectCategoryDetail?: (cat: string, serviceType: 'web' | 'mobile' | 'internship' | 'projects') => void;
}

interface ProjectCard {
  id: string;
  title: string;
  category: string;
  desc: string;
  highlights: string[];
  icon: React.ComponentType<{ className?: string }>;
  serviceType: 'web' | 'mobile' | 'internship' | 'projects';
  inquiryService: string;
  glow: string;
}

const FEATURED_PROJECTS: ProjectCard[] = [
  {
    id: 'sentinel-soc',
    title: 'Sentinel SOC',
    category: 'Cybersecurity Platform',
    desc: 'An AI security dashboard that monitors live network activity, detects threats early, and helps teams respond faster.',
    highlights: ['Threat Monitoring', 'Automated Alerts'],
    icon: Shield,
    serviceType: 'projects',
    inquiryService: 'Academic Projects',
    glow: 'from-cyan-400/18 via-blue-500/8 to-transparent',
  },
  {
    id: 'web-os',
    title: 'MONIX Web-OS',
    category: 'Cloud Workspace',
    desc: 'A browser-based desktop environment with built-in file management, peer sharing, and voice AI assistance.',
    highlights: ['Cloud Files', 'Voice AI'],
    icon: Terminal,
    serviceType: 'web',
    inquiryService: 'Website Development',
    glow: 'from-indigo-400/20 via-blue-500/8 to-transparent',
  },
  {
    id: 'social-sim',
    title: 'Security Awareness Suite',
    category: 'Training & Simulation',
    desc: 'An interactive training tool that demonstrates real-world phishing and web attack patterns so teams learn how to stay safe.',
    highlights: ['Interactive Labs', 'OWASP Defense'],
    icon: Globe,
    serviceType: 'projects',
    inquiryService: 'Academic Projects',
    glow: 'from-emerald-400/16 via-cyan-500/8 to-transparent',
  },
  {
    id: 'aura-ai',
    title: 'Aura AI Assistant',
    category: 'Conversational AI',
    desc: 'A custom AI chat assistant that answers customer questions using your own documents and company knowledge base.',
    highlights: ['Document Search', 'Fast Responses'],
    icon: Cpu,
    serviceType: 'internship',
    inquiryService: 'AI Internship',
    glow: 'from-sky-400/18 via-indigo-500/10 to-transparent',
  },
];

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({
  onOpenInquiry,
  onSelectCategoryDetail,
}) => {
  const handleAction = (project: ProjectCard) => {
    if (onSelectCategoryDetail) onSelectCategoryDetail(project.title, project.serviceType);
    else if (onOpenInquiry) onOpenInquiry(project.inquiryService, project.title);
  };

  return (
    <section id="portfolio" className="relative w-full text-[#F0F6FC] py-20 sm:py-28">
      <div className="relative max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <span className="aurora-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Featured Work</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#F0F6FC] tracking-tight">
              Products &amp; systems <span className="aurora-text">we&apos;ve shipped.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-300/80 max-w-md leading-relaxed">
            Real-world platforms spanning AI assistants, cybersecurity dashboards, and modern web applications.
          </p>
        </ScrollReveal>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FEATURED_PROJECTS.map((project) => {
            const Icon = project.icon;
            return (
              <StaggerItem key={project.id}>
                <div
                  onClick={() => handleAction(project)}
                  className="group aurora-card aurora-border-glow relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between cursor-pointer overflow-hidden h-full"
                >
                  <div className={`pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-gradient-to-br ${project.glow} blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-500`} />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <span className="aurora-pill text-xs font-semibold px-3 py-1 rounded-full">
                        {project.category}
                      </span>
                      <div className="w-11 h-11 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-cyan-200 group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-[#F0F6FC] tracking-tight group-hover:text-cyan-200 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-sm text-slate-300/80 leading-relaxed mt-2.5 mb-7">
                      {project.desc}
                    </p>
                  </div>

                  <div className="relative z-10 pt-5 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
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
                      <span>Inspect project</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
};
