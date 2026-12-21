import React from 'react';
import { ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { ScrollReveal, StaggerGrid, StaggerItem } from './ScrollReveal';

interface ProjectShowcaseProps {
  lang?: Language;
  onOpenInquiry?: (service: string, category: string) => void;
  onSelectCategoryDetail?: (cat: string, serviceType: 'web' | 'mobile' | 'internship' | 'projects') => void;
}

interface RealProject {
  id: string;
  title: string;
  category: string;
  desc: string;
  image: string;
  alt: string;
  liveUrl?: string;
  inquiryService: string;
}

// 100% REAL projects & screenshots pulled directly from monishsrmportfolio.vercel.app
const REAL_PROJECTS: RealProject[] = [
  {
    id: 'sentinel-soc',
    title: 'Sentinel SOC',
    category: 'Cybersecurity Software',
    desc: 'Autonomous SOC platform with real-time threat detection, AI analysis, and automated incident response.',
    image: '/assets/portfolio/sentinel-soc.webp',
    alt: 'Sentinel SOC cybersecurity dashboard real screenshot',
    liveUrl: 'https://www.linkedin.com/posts/monish-srm_sentinelabrnextgenabrsoc-cybersecurity-nextgensoc-activity-7415300734268686336-e29w',
    inquiryService: 'Custom Software',
  },
  {
    id: 'monix-webos',
    title: 'MONIX Web-OS',
    category: 'Cloud Operating System',
    desc: 'Browser-based cloud OS featuring a Virtual File System, P2P sharing, and integrated AURA Voice AI.',
    image: '/assets/portfolio/monix-webos.webp',
    alt: 'MONIX Web-OS browser cloud operating system boot screen',
    liveUrl: 'https://monix--web-os.vercel.app',
    inquiryService: 'Custom Software',
  },
  {
    id: 'awareness-sim',
    title: 'Awareness Simulator',
    category: 'Security Education',
    desc: 'Interactive platform visualizing real-world phishing and social engineering attacks to build awareness.',
    image: '/assets/portfolio/awareness-sim.webp',
    alt: 'Social engineering awareness simulator live website screenshot',
    liveUrl: 'https://awareness-simulator.vercel.app/',
    inquiryService: 'Academic Projects',
  },
  {
    id: 'aura-ai',
    title: 'Aura AI Assistant',
    category: 'AI Assistant',
    desc: 'Intelligent conversational AI assistant engineered for smart automation and interactive user experiences.',
    image: '/assets/portfolio/aura-ai.webp',
    alt: 'Aura AI assistant brand visual',
    liveUrl: 'https://github.com/monish0001000',
    inquiryService: 'AI Automation',
  },
  {
    id: 'sangeetha-makeover',
    title: 'Sangeetha Makeover',
    category: 'Client Business Website',
    desc: 'Modern responsive beauty studio website with service showcase and online appointment booking.',
    image: '/assets/portfolio/sangeetha-makeover.webp',
    alt: 'Sangeetha Makeover live client website screenshot',
    liveUrl: 'https://sangeethamakeover.netlify.app/',
    inquiryService: 'Website Development',
  },
  {
    id: 'aari-works',
    title: 'Moni-Aari Embroidery',
    category: 'Client Showcase Website',
    desc: 'Elegant portfolio website for traditional Aari embroidery with galleries and custom order inquiries.',
    image: '/assets/portfolio/aari-works.webp',
    alt: 'Moni-Aari Embroidery live client website screenshot',
    liveUrl: 'https://moni-aari-works.netlify.app/',
    inquiryService: 'Website Development',
  },
];

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({ onOpenInquiry }) => {
  return (
    <section id="portfolio" className="relative w-full text-[#F0F6FC] py-11 sm:py-16 lg:py-24">
      <div className="relative max-w-6xl w-full mx-auto px-3.5 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-6 mb-7 sm:mb-12">
          <div className="max-w-2xl">
            <span className="aurora-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold tracking-wide mb-3 sm:mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Real Shipped Work</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#F0F6FC] tracking-tight">
              Projects we&apos;ve <span className="aurora-text">actually built &amp; launched.</span>
            </h2>
          </div>
          <a
            href="https://monishsrmportfolio.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-cyan-200 hover:text-white transition-colors self-start md:self-auto"
          >
            <span>View founder portfolio</span>
            <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </a>
        </ScrollReveal>

        <StaggerGrid className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5 lg:gap-6">
          {REAL_PROJECTS.map((project) => (
            <StaggerItem key={project.id}>
              <div className="group aurora-card aurora-border-glow relative rounded-2xl sm:rounded-3xl flex flex-col justify-between overflow-hidden h-full">
                <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] overflow-hidden bg-[#03050A]">
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 sm:h-16 bg-gradient-to-t from-[#060B18] to-transparent" />
                </div>

                <div className="relative z-10 p-3 sm:p-5 lg:p-6 pt-2 sm:pt-3 flex flex-col flex-grow justify-between">
                  <div>
                    <span className="block text-[9.5px] sm:text-[11px] font-semibold text-[#00F2FE] tracking-wide truncate">
                      {project.category}
                    </span>
                    <h3 className="text-[13px] sm:text-lg lg:text-xl font-bold text-[#F0F6FC] tracking-tight mt-0.5 sm:mt-1 leading-snug group-hover:text-cyan-200 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[11px] sm:text-sm text-slate-300/80 leading-snug sm:leading-relaxed mt-1 sm:mt-2 line-clamp-2 sm:line-clamp-none">
                      {project.desc}
                    </p>
                  </div>

                  <div className="mt-3 pt-2.5 sm:mt-5 sm:pt-4 border-t border-white/[0.06] flex items-center justify-between gap-1.5">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[10.5px] sm:text-xs font-semibold text-white hover:text-[#00F2FE] transition-colors whitespace-nowrap"
                      >
                        <span className="sm:hidden">Live</span>
                        <span className="hidden sm:inline">View live</span>
                        <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4" />
                      </a>
                    ) : (
                      <span className="text-[10.5px] sm:text-xs text-slate-400">Live Build</span>
                    )}

                    <button
                      onClick={() => onOpenInquiry && onOpenInquiry(project.inquiryService, project.title)}
                      className="text-[10.5px] sm:text-xs font-semibold text-cyan-200 hover:text-white cursor-pointer transition-colors whitespace-nowrap"
                    >
                      <span className="sm:hidden">Similar &rarr;</span>
                      <span className="hidden sm:inline">Build similar &rarr;</span>
                    </button>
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
