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
} from 'lucide-react';
import { Language, PageView } from '../types';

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
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Apps',
    priceHint: 'From ₹7,999',
    description: 'Smooth Android and iOS applications built for e-commerce, bookings, and startups.',
    icon: Smartphone,
    view: 'mobile-applications',
  },
  {
    id: 'ai-tech',
    title: 'AI & Automation',
    priceHint: 'Custom AI',
    description: 'Smart chatbots, document search, and workflow automation tailored to your business.',
    icon: Cpu,
    view: 'ai-internships',
  },
  {
    id: 'ui-ux',
    title: 'UI / UX Design',
    priceHint: 'Product Design',
    description: 'Clean, modern interfaces and interactive prototypes that feel effortless to use.',
    icon: Palette,
    view: 'web-development',
  },
  {
    id: 'custom-software',
    title: 'Custom Cloud Software',
    priceHint: 'Enterprise',
    description: 'Scalable dashboards, billing tools, and internal SaaS platforms built for reliability.',
    icon: Server,
    view: 'web-development',
  },
  {
    id: 'project-doc',
    title: 'IEEE Projects & Internships',
    priceHint: 'Students & Colleges',
    description: 'Live AI internships and final-year IEEE projects with full code, report, and mentorship.',
    icon: FileText,
    view: 'academic-projects',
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
        if (onNavigate) {
          onNavigate(service.view);
        } else if (onOpenInquiry) {
          onOpenInquiry(service.title);
        }
      }}
      className="group relative rounded-2xl p-6 sm:p-7 bg-[#0B0F19]/60 border border-white/[0.08] hover:border-[#00F2FE]/40 transition-all duration-300 flex flex-col justify-between overflow-hidden hover:-translate-y-1 cursor-pointer"
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              260px circle at ${mouseX}px ${mouseY}px,
              rgba(0, 242, 254, 0.10),
              transparent 70%
            )
          `,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-5">
          <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-[#00F2FE] group-hover:bg-[#00F2FE]/10 group-hover:border-[#00F2FE]/30 transition-all duration-300">
            <Icon className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium text-slate-400 group-hover:text-cyan-300 transition-colors">
            {service.priceHint}
          </span>
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight group-hover:text-[#00F2FE] transition-colors">
          {service.title}
        </h3>

        <p className="text-sm text-slate-400 leading-relaxed mt-2">
          {service.description}
        </p>
      </div>

      <div className="relative z-10 mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-medium text-slate-400 group-hover:text-white transition-colors">
        <span>Explore details</span>
        <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#00F2FE] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
      </div>
    </div>
  );
};

export const EngineeringPipeline: React.FC = () => {
  return (
    <section id="pipeline" className="relative w-full bg-[#050B14] text-white py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-xs font-semibold text-[#00F2FE] tracking-widest uppercase mb-2">
            How We Work
          </p>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            From idea to live launch in 4 simple steps.
          </h3>
          <p className="text-sm sm:text-base text-slate-400 mt-3 leading-relaxed">
            A clear, transparent process with zero guesswork and regular live previews.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WORKFLOW_PHASES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.phase}
                className="group rounded-2xl p-6 bg-[#0B0F19]/60 border border-white/[0.08] hover:border-white/20 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-semibold text-[#00F2FE] tracking-wider">
                      STEP {item.phase}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-white/[0.04] flex items-center justify-center text-slate-400 group-hover:text-white transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h4 className="text-lg font-bold text-white tracking-tight">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-400 leading-relaxed mt-2">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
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
    <section id="services" className="relative w-full bg-[#050B14] text-white py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#00F2FE] tracking-widest uppercase mb-2">
              What We Do
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
              Everything you need to build, launch, and grow.
            </h2>
          </div>
          <p className="text-slate-400 text-sm sm:text-base max-w-md leading-relaxed">
            Whether you are launching a business, automating with AI, or completing an IEEE project, we make it simple.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onNavigate={onNavigate}
              onOpenInquiry={(title) =>
                onOpenInquiryWithService && onOpenInquiryWithService(title)
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export { EngineeringPipeline as EngineeringWorkflowTimeline };
export default ServicesSection;
