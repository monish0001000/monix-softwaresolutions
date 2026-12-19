import React, { useState } from 'react';
import { motion, useMotionValue, useMotionTemplate } from 'motion/react';
import {
  Cpu,
  Cloud,
  Globe,
  Server,
  Smartphone,
  ShieldCheck,
  Zap,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { Language } from '../types';
import { ScrollReveal, StaggerGrid, StaggerItem, SeamlessAuroraBridge } from './ScrollReveal';

export interface SoftwareDeepDiveProps {
  lang?: Language;
  onOpenInquiry?: (solutionTitle: string) => void;
  onBackToHome?: () => void;
}

interface SoftwareSolution {
  id: string;
  headline: string;
  desc: string;
  highlights: string[];
  badge: string;
  priceHint: string;
  icon: React.ComponentType<{ className?: string }>;
  category: 'all' | 'web' | 'mobile' | 'ai' | 'cloud';
}

const SOLUTIONS: SoftwareSolution[] = [
  {
    id: 'web-platforms',
    headline: 'Business Websites & Portals',
    desc: 'Fast, SEO-friendly websites, landing pages, and e-commerce stores crafted to look sharp on every screen.',
    highlights: ['Mobile-First Design', 'Google SEO Ready', 'Fast Edge Hosting'],
    badge: 'Most Popular',
    priceHint: 'From ₹4,999',
    icon: Globe,
    category: 'web',
  },
  {
    id: 'mobile-apps',
    headline: 'Android & iOS Mobile Apps',
    desc: 'Smooth, reliable mobile apps for bookings, delivery, e-commerce, and startup products.',
    highlights: ['Android & iOS', 'Push Notifications', 'Store Publishing'],
    badge: 'Mobile',
    priceHint: 'From ₹7,999',
    icon: Smartphone,
    category: 'mobile',
  },
  {
    id: 'ai-automation',
    headline: 'AI Assistants & Automation',
    desc: 'Custom chatbots, document search (RAG), and smart workflow automation that save your team hours every day.',
    highlights: ['24/7 AI Chat', 'Company Knowledge Base', 'Workflow Automation'],
    badge: 'AI Flagship',
    priceHint: 'Custom Scope',
    icon: Cpu,
    category: 'ai',
  },
  {
    id: 'cloud-saas',
    headline: 'Cloud SaaS & Dashboards',
    desc: 'Custom web software, billing portals, CRM systems, and admin dashboards built to scale with your business.',
    highlights: ['Admin Controls', 'Role Permissions', 'Cloud Database'],
    badge: 'Enterprise',
    priceHint: 'From ₹24,999',
    icon: Cloud,
    category: 'cloud',
  },
  {
    id: 'api-backends',
    headline: 'APIs & Backend Systems',
    desc: 'Clean, well-documented backend services that connect your web apps, mobile apps, and payment gateways.',
    highlights: ['REST & GraphQL', 'Payment Gateways', 'High Reliability'],
    badge: 'Backend',
    priceHint: 'Custom Scope',
    icon: Server,
    category: 'cloud',
  },
  {
    id: 'security-hardening',
    headline: 'Security & Performance Audits',
    desc: 'We audit existing websites and apps for vulnerabilities, slow loading, and mobile UX bottlenecks.',
    highlights: ['OWASP Checks', 'Speed Tuning', 'SSL & Auth Hardening'],
    badge: 'Security',
    priceHint: 'Fast Audit',
    icon: ShieldCheck,
    category: 'web',
  },
];

const FILTERS = [
  { id: 'all', label: 'All Solutions' },
  { id: 'web', label: 'Websites' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'ai', label: 'AI Systems' },
  { id: 'cloud', label: 'Cloud & APIs' },
] as const;

const SolutionCard: React.FC<{
  item: SoftwareSolution;
  onInquire: (title: string) => void;
}> = ({ item, onInquire }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const Icon = item.icon;

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
      }}
      onClick={() => onInquire(item.headline)}
      className="group aurora-card aurora-border-glow relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden cursor-pointer h-full"
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(0, 242, 254, 0.14), transparent 75%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 border border-white/10 flex items-center justify-center text-[#00F2FE] group-hover:scale-110 transition-transform">
            <Icon className="w-5 h-5" />
          </div>
          <span className="aurora-pill text-[11px] font-semibold px-3 py-1 rounded-full">
            {item.priceHint}
          </span>
        </div>

        <p className="text-[11px] font-semibold text-cyan-300/80 uppercase tracking-wider mb-1.5">
          {item.badge}
        </p>
        <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-cyan-200 transition-colors">
          {item.headline}
        </h3>
        <p className="text-sm text-slate-300/85 leading-relaxed mt-2.5 mb-5">
          {item.desc}
        </p>

        <ul className="space-y-1.5 mb-6">
          {item.highlights.map((h) => (
            <li key={h} className="flex items-center gap-2 text-xs text-slate-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#00F2FE] shrink-0" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-semibold text-slate-200 group-hover:text-[#00F2FE] transition-colors">
        <span>Request a quote</span>
        <div className="w-7 h-7 rounded-full bg-white/[0.05] group-hover:bg-[#00F2FE] group-hover:text-[#03050A] flex items-center justify-center transition-all">
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
};

export const SoftwareDeepDive: React.FC<SoftwareDeepDiveProps> = ({
  onOpenInquiry,
}) => {
  const [filter, setFilter] = useState<'all' | 'web' | 'mobile' | 'ai' | 'cloud'>('all');

  const filtered = filter === 'all' ? SOLUTIONS : SOLUTIONS.filter((s) => s.category === filter);

  return (
    <div className="monix-aurora-canvas text-[#F0F6FC] min-h-screen pb-24">
      {/* Hero Banner */}
      <div className="relative pt-16 sm:pt-24 pb-12 sm:pb-16">
        <ScrollReveal direction="up" className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <span className="aurora-pill inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Software Engineering Studio</span>
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Custom Software Built for <span className="aurora-text">Speed &amp; Scale.</span>
          </h1>

          <p className="text-sm sm:text-lg text-slate-300/85 max-w-2xl mx-auto leading-relaxed">
            From business websites and mobile apps to AI automation and cloud platforms — clean, fast, and 100% owned by you.
          </p>

          <div className="pt-3 flex flex-wrap items-center justify-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  filter === f.id
                    ? 'aurora-btn-primary'
                    : 'bg-[#080D1C]/75 text-slate-300 border border-white/10 hover:text-white hover:border-cyan-400/35'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </ScrollReveal>
      </div>

      {/* Solutions Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <StaggerItem key={item.id}>
              <SolutionCard
                item={item}
                onInquire={(title) => onOpenInquiry && onOpenInquiry(title)}
              />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>

      <SeamlessAuroraBridge variant="center" className="mt-16" />

      {/* Bottom Trust Banner */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <ScrollReveal direction="scale">
          <div className="aurora-card aurora-border-glow rounded-3xl p-8 sm:p-10 text-center space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#00F2FE]">
              <Zap className="w-4 h-4" />
              <span>Govt. MSME Registered • 100% IP Ownership • 30-Day Support</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Have a project idea? Let&apos;s turn it into reality.
            </h2>
            <p className="text-sm sm:text-base text-slate-300/80 max-w-xl mx-auto">
              Tell us your goal and get a clear, fixed-price plan within 2 hours — no obligations.
            </p>
            <button
              onClick={() => onOpenInquiry && onOpenInquiry('Custom Software Project')}
              className="aurora-btn-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm cursor-pointer"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default SoftwareDeepDive;
