import React from 'react';
import { Shield, Terminal, Globe, Cpu, ArrowUpRight } from 'lucide-react';
import { Language } from '../types';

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
  },
];

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({
  onOpenInquiry,
  onSelectCategoryDetail,
}) => {
  const handleAction = (project: ProjectCard) => {
    if (onSelectCategoryDetail) {
      onSelectCategoryDetail(project.title, project.serviceType);
    } else if (onOpenInquiry) {
      onOpenInquiry(project.inquiryService, project.title);
    }
  };

  return (
    <section id="portfolio" className="relative w-full bg-[#07090E] text-[#F8FAFC] py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="relative max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#00F2FE] tracking-widest uppercase mb-2">
              Featured Work
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F8FAFC] tracking-tight">
              Products &amp; systems we&apos;ve built.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-400 max-w-md leading-relaxed">
            Real-world platforms across AI assistants, cybersecurity dashboards, and modern web applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {FEATURED_PROJECTS.map((project) => {
            const Icon = project.icon;
            return (
              <div
                key={project.id}
                onClick={() => handleAction(project)}
                className="group rounded-2xl p-6 sm:p-7 bg-[#0B0F19]/70 border border-white/[0.08] hover:border-[#00F2FE]/40 transition-all duration-300 flex flex-col justify-between cursor-pointer hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="text-xs font-medium text-[#00F2FE]">
                      {project.category}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-slate-300 group-hover:text-[#00F2FE] group-hover:border-[#00F2FE]/30 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#F8FAFC] tracking-tight group-hover:text-[#00F2FE] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed mt-2 mb-6">
                    {project.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {project.highlights.map((chip, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-full text-xs bg-white/[0.04] text-slate-300"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-[#00F2FE] transition-colors shrink-0">
                    <span>View details</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
