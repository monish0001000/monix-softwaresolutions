import React from 'react';
import { motion, useMotionValue, useMotionTemplate } from 'motion/react';
import {
  Globe,
  Palette,
  Cpu,
  FileText,
  Server,
  Smartphone,
  ArrowUpRight,
  Layers,
  Code2,
  ShieldCheck,
  Rocket,
  Sparkles,
} from 'lucide-react';
import { Language, PageView } from '../types';
import { ScrollReveal, StaggerGrid, StaggerItem } from './ScrollReveal';

export interface ServicesSectionProps {
  lang?: Language;
  onNavigate?: (view: PageView) => void;
  onOpenInquiryWithService?: (service: string, category?: string) => void;
}

interface ServiceItem {
  id: string;
  title: string;
  priceHint: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  view: PageView;
  accent: string;
}

interface WorkflowPhase {
  phase: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'web-dev',
    title: 'Business Websites',
    priceHint: 'From ₹4,999',
    description: 'Fast, mobile-ready websites and company portals designed to turn visitors into customers.',
    icon: Globe,
    view: 'web-development',
    accent: 'from-cyan-400/20 to-sky-500/10',
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Apps',
    priceHint: 'From ₹7,999',
    description: 'Smooth Android and iOS applications built for e-commerce, bookings, and startups.',
    icon: Smartphone,
    view: 'mobile-applications',
    accent: 'from-blue-400/20 to-indigo-500/10',
  },
  {
    id: 'ai-tech',
    title: 'AI & Automation',
    priceHint: 'Custom AI',
    description: 'Smart chatbots, document search, and workflow automation tailored to your business.',
    icon: Cpu,
    view: 'ai-internships',
    accent: 'from-cyan-400/20 to-indigo-500/10',
  },
  {
    id: 'ui-ux',
    title: 'UI / UX Design',
    priceHint: 'Product Design',
    description: 'Clean, modern interfaces and interactive prototypes that feel effortless to use.',
    icon: Palette,
    view: 'web-development',
    accent: 'from-indigo-400/20 to-violet-500/10',
  },
  {
    id: 'custom-software',
    title: 'Custom Cloud Software',
    priceHint: 'Enterprise',
    description: 'Scalable dashboards, billing tools, and internal SaaS platforms built for reliability.',
    icon: Server,
    view: 'web-development',
    accent: 'from-sky-400/20 to-blue-500/10',
  },
  {
    id: 'project-doc',
    title: 'IEEE Projects & Internships',
    priceHint: 'Students & Colleges',
    description: 'Live AI internships and final-year IEEE projects with full code, report, and mentorship.',
    icon: FileText,
    view: 'academic-projects',
    accent: 'from-emerald-400/20 to-cyan-500/10',
  },
];

const WORKFLOW_PHASES: WorkflowPhase[] = [
  {
    phase: '01',
    title: 'Share Your Idea',
    description: 'Tell us your goal, timeline, and budget in a quick 15-minute call or message.',
    icon: Layers,
  },
  {
    phase: '02',
    title: 'Design & Build',
    description: 'We share a live preview early and build your product in clean, fast milestones.',
    icon: Code2,
  },
  {
    phase: '03',
    title: 'Test & Secure',
    description: 'Every page and API is checked for speed, mobile responsiveness, and security.',
    icon: ShieldCheck,
  },
  {
    phase: '04',
    title: 'Launch & Support',
    description: 'We deploy your site or app live and stay available for updates and support.',
    icon: Rocket,
  },
];

const ServiceCard: React.FC<{
  service: ServiceItem;
  onNavigate?: (view: PageView) => void;
  onOpenInquiry?: (service: string) => void;
}> = ({ service, onNavigate, onOpenInquiry }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent<HTMLDivElement>) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const Icon = service.icon;

  return (
    <div
      onMouseMove={handleMouseMove}
      onClick={() => {
        if (onNavigate) onNavigate(service.view);
        else if (onOpenInquiry) onOpenInquiry(service.title);
      }}
      className="group aurora-card aurora-border-glow relative rounded-2xl sm:rounded-3xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden cursor-pointer h-full"
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              320px circle at ${mouseX}px ${mouseY}px,
              rgba(0, 242, 254, 0.14),
              rgba(79, 124, 255, 0.06) 45%,
              transparent 75%
            )
          `,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${service.accent} border border-white/10 flex items-center justify-center text-[#00F2FE] group-hover:scale-110 transition-transform duration-300 shadow-[0_8px_24px_-8px_rgba(0,242,254,0.35)]`}>
            <Icon className="w-5 h-5" />
          </div>
          <span className="aurora-pill text-[11px] font-semibold px-3 py-1 rounded-full">
            {service.priceHint}
          </span>
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-[#F0F6FC] tracking-tight group-hover:text-cyan-200 transition-colors">
          {service.title}
        </h3>

        <p className="text-sm text-slate-300/80 leading-relaxed mt-2.5">
          {service.description}
        </p>
      </div>

      <div className="relative z-10 mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-semibold text-slate-300 group-hover:text-[#00F2FE] transition-colors">
        <span>Explore solution</span>
        <div className="w-7 h-7 rounded-full bg-white/[0.05] group-hover:bg-[#00F2FE] group-hover:text-[#03050A] flex items-center justify-center transition-all duration-300">
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
};

export const EngineeringPipeline: React.FC = () => {
  return (
    <section id="pipeline" className="relative w-full text-white py-20 sm:py-28">
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="max-w-2xl mb-12 sm:mb-16">
          <span className="aurora-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>How We Work</span>
          </span>
          <h3 className="text-2xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
            From idea to <span className="aurora-text">live launch</span> in 4 simple steps.
          </h3>
          <p className="text-sm sm:text-base text-slate-300/80 mt-3 leading-relaxed">
            A clear, transparent process with zero guesswork and regular live previews.
          </p>
        </ScrollReveal>

        <div className="relative">
          {/* Connecting aurora line on desktop */}
          <div className="hidden lg:block absolute top-11 left-8 right-8 h-px bg-gradient-to-r from-[#00F2FE]/40 via-[#4F7CFF]/40 to-[#6366F1]/40 pointer-events-none" />

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WORKFLOW_PHASES.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.phase}>
                  <div className="aurora-card relative rounded-2xl sm:rounded-3xl p-6 sm:p-7 h-full flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-bold tracking-widest text-[#00F2FE] bg-[#03050A]/80 px-2.5 py-1 rounded-full border border-[#00F2FE]/25">
                        {item.phase}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400/15 to-indigo-500/15 border border-white/10 flex items-center justify-center text-cyan-200">
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                    </div>
                    <h4 className="text-lg font-bold text-white tracking-tight">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-300/80 leading-relaxed mt-2">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onNavigate,
  onOpenInquiryWithService,
}) => {
  return (
    <section id="services" className="relative w-full text-white pt-16 sm:pt-24 pb-20 sm:pb-28">
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <span className="aurora-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>What We Do</span>
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight leading-[1.15]">
              Everything you need to <span className="aurora-text">build, launch, and grow.</span>
            </h2>
          </div>
          <p className="text-slate-300/80 text-sm sm:text-base max-w-md leading-relaxed">
            Whether you are launching a business, automating with AI, or completing an IEEE project, we make it effortless.
          </p>
        </ScrollReveal>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.map((service) => (
            <StaggerItem key={service.id}>
              <ServiceCard
                service={service}
                onNavigate={onNavigate}
                onOpenInquiry={(title) =>
                  onOpenInquiryWithService && onOpenInquiryWithService(title)
                }
              />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};

export { EngineeringPipeline as EngineeringWorkflowTimeline };
export default ServicesSection;
