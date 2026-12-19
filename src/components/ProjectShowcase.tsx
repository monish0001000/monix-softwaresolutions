import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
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
  image: string;
  alt: string;
  serviceType: 'web' | 'mobile' | 'internship' | 'projects';
  inquiryService: string;
}

const FEATURED_PROJECTS: ProjectCard[] = [
  {
    id: 'commerce-suite',
    title: 'MONIX Commerce Suite',
    category: 'E-Commerce & Web',
    desc: 'Responsive storefront & live inventory dashboard built for mobile shoppers and fast checkouts.',
    highlights: ['Web + Mobile', 'Payments'],
    image: '/assets/showcase-web.webp',
    alt: 'E-commerce storefront and inventory dashboard on laptop and mobile',
    serviceType: 'web',
    inquiryService: 'Website Development',
  },
  {
    id: 'sentinel-cloud',
    title: 'Sentinel Cloud Monitor',
    category: 'Analytics Platform',
    desc: 'Real-time cloud analytics and anomaly dashboard built for high-uptime SaaS teams.',
    highlights: ['Live Telemetry', 'Cloud SaaS'],
    image: '/assets/service-cloud.webp',
    alt: 'Real-time cloud SaaS analytics and growth monitoring dashboard',
    serviceType: 'projects',
    inquiryService: 'Academic Projects',
  },
  {
    id: 'mobile-booking',
    title: 'Pulse Booking App',
    category: 'Native Mobile App',
    desc: 'Cross-platform Android & iOS booking and checkout app with instant order tracking.',
    highlights: ['Android & iOS', 'Smooth UI'],
    image: '/assets/service-mobile.webp',
    alt: 'Pulse booking and checkout mobile application shown on two phones',
    serviceType: 'mobile',
    inquiryService: 'Mobile Applications',
  },
  {
    id: 'aura-ai',
    title: 'Aura AI Assistant',
    category: 'Conversational AI',
    desc: 'Custom AI assistant that answers customer questions directly from your company documents.',
    highlights: ['Document Search', 'Smart Chat'],
    image: '/assets/service-ai.webp',
    alt: 'Aura AI Assistant chatbot connected to document search engine',
    serviceType: 'internship',
    inquiryService: 'AI Internship',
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
    <section id="portfolio" className="relative w-full text-[#F0F6FC] py-16 sm:py-24">
      <div className="relative max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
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
            A glimpse of the stores, apps, dashboards, and AI assistants we build.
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
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060B18] via-[#060B18]/15 to-transparent" />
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
