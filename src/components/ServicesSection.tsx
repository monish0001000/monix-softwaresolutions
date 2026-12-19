import React from 'react';
import { motion, useMotionValue, useMotionTemplate } from 'motion/react';
import {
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
  image: string;
  alt: string;
  view: PageView;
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
    description: 'Fast e-commerce & company websites built for phone and laptop.',
    image: '/assets/service-web.webp',
    alt: 'Business website and e-commerce storefront shown on a laptop and smartphone together',
    view: 'web-development',
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Apps',
    priceHint: 'From ₹7,999',
    description: 'Smooth Android & iOS apps for stores, bookings, and startups.',
    image: '/assets/service-mobile.webp',
    alt: 'Modern mobile shopping and booking apps displayed on two floating smartphones',
    view: 'mobile-applications',
  },
  {
    id: 'ai-tech',
    title: 'AI & Automation',
    priceHint: 'Custom AI',
    description: 'Smart chatbots, document search & automated business workflows.',
    image: '/assets/service-ai.webp',
    alt: 'AI chatbot assistant connected to intelligent document search interface',
    view: 'ai-internships',
  },
  {
    id: 'ui-ux',
    title: 'UI / UX Design',
    priceHint: 'Product Design',
    description: 'Clean interfaces, prototypes & design systems users love.',
    image: '/assets/service-uiux.webp',
    alt: 'Layered frosted glass UI/UX wireframes, color tokens and component cards',
    view: 'web-development',
  },
  {
    id: 'custom-software',
    title: 'Custom Cloud Software',
    priceHint: 'Enterprise',
    description: 'Scalable SaaS dashboards, billing portals & cloud APIs.',
    image: '/assets/service-cloud.webp',
    alt: 'Cloud SaaS analytics dashboard with glowing performance graphs and cubes',
    view: 'web-development',
  },
  {
    id: 'project-doc',
    title: 'IEEE Projects & Internships',
    priceHint: 'Students',
    description: 'Live AI internships & final-year IEEE projects with full code.',
    image: '/assets/service-ieee.webp',
    alt: 'Engineering laptop displaying neural network diagram, code and research blueprint',
    view: 'academic-projects',
  },
];

const WORKFLOW_PHASES: WorkflowPhase[] = [
  {
    phase: '01',
    title: 'Share Your Idea',
    description: 'Tell us your goal, timeline, and budget in a quick call or message.',
    icon: Layers,
  },
  {
    phase: '02',
    title: 'Design & Build',
    description: 'We share a live preview early and build in clean, fast milestones.',
    icon: Code2,
  },
  {
    phase: '03',
    title: 'Test & Secure',
    description: 'Every page and API is checked for speed, mobile UX, and security.',
    icon: ShieldCheck,
  },
  {
    phase: '04',
    title: 'Launch & Support',
    description: 'We deploy live and stay available for updates and support.',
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

  return (
    <div
      onMouseMove={handleMouseMove}
      onClick={() => {
        if (onNavigate) onNavigate(service.view);
        else if (onOpenInquiry) onOpenInquiry(service.title);
      }}
      className="group aurora-card aurora-border-glow relative rounded-3xl flex flex-col justify-between overflow-hidden cursor-pointer h-full"
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              320px circle at ${mouseX}px ${mouseY}px,
              rgba(0, 242, 254, 0.12),
              rgba(79, 124, 255, 0.05) 45%,
              transparent 75%
            )
          `,
        }}
      />

      {/* Full-Bleed 16:9 Custom Visual Header */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#03050A]">
        <img
          src={service.image}
          alt={service.alt}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060B18] via-[#060B18]/20 to-transparent" />
        <span className="aurora-pill backdrop-blur-md absolute top-3.5 right-3.5 text-[11px] font-semibold px-3 py-1 rounded-full z-10">
          {service.priceHint}
        </span>
      </div>

      {/* Crisp Copy Body */}
      <div className="relative z-10 p-5 sm:p-6 pt-3 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-[#F0F6FC] tracking-tight group-hover:text-cyan-200 transition-colors">
            {service.title}
          </h3>
          <p className="text-sm text-slate-300/80 leading-relaxed mt-1.5">
            {service.description}
          </p>
        </div>

        <div className="mt-5 pt-3.5 border-t border-white/[0.06] flex items-center justify-between text-xs font-semibold text-slate-300 group-hover:text-[#00F2FE] transition-colors">
          <span>Explore solution</span>
          <div className="w-7 h-7 rounded-full bg-white/[0.06] group-hover:bg-[#00F2FE] group-hover:text-[#03050A] flex items-center justify-center transition-all duration-300">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
};

export const EngineeringPipeline: React.FC = () => {
  return (
    <section id="pipeline" className="relative w-full text-white py-20 sm:py-24">
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="max-w-2xl mb-12 sm:mb-14">
          <span className="aurora-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>How We Work</span>
          </span>
          <h3 className="text-2xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
            From idea to <span className="aurora-text">live launch</span> in 4 simple steps.
          </h3>
        </ScrollReveal>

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
    </section>
  );
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onNavigate,
  onOpenInquiryWithService,
}) => {
  return (
    <section id="services" className="relative w-full text-white pt-16 sm:pt-24 pb-16 sm:pb-24">
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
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
            See what we build — clear solutions for businesses, startups, and students.
          </p>
        </ScrollReveal>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
