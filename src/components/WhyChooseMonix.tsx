import React from 'react';
import { Sparkles, Zap, Cpu, Clock, ShieldCheck, Headphones } from 'lucide-react';
import { Language } from '../types';
import { ScrollReveal, StaggerGrid, StaggerItem } from './ScrollReveal';

interface WhyChooseMonixProps {
  lang?: Language;
}

const PILLARS = [
  {
    icon: Sparkles,
    title: 'Clean, Modern Design',
    desc: 'Thoughtful interfaces that feel intuitive and premium on every phone, tablet, and laptop screen.',
    stat: 'Mobile + Desktop First',
  },
  {
    icon: Zap,
    title: 'Built for Speed',
    desc: 'Lightweight pages and optimized code that load in under a second for better SEO and conversions.',
    stat: '99+ Performance',
  },
  {
    icon: Cpu,
    title: 'Practical AI Integration',
    desc: 'Smart assistants, search, and automation that solve real tasks without adding complexity.',
    stat: 'AI-Ready Stack',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    desc: 'Clear milestones and regular live previews so you always know what is shipping next.',
    stat: 'Transparent Sprints',
  },
  {
    icon: ShieldCheck,
    title: '100% Code Ownership',
    desc: 'You own the full source code, repository, and intellectual property with zero vendor lock-in.',
    stat: 'Full IP Transfer',
  },
  {
    icon: Headphones,
    title: 'Direct Support',
    desc: 'Talk directly with the builders — fast replies and 30 days of free post-launch support.',
    stat: '< 2h Reply SLA',
  },
];

export const WhyChooseMonix: React.FC<WhyChooseMonixProps> = () => {
  return (
    <section id="why-choose-monix" className="relative w-full text-[#F0F6FC] py-20 sm:py-28">
      <div className="relative max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="max-w-2xl mb-12 sm:mb-16">
          <span className="aurora-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Why Trust MONIX</span>
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#F0F6FC] tracking-tight">
            Built with <span className="aurora-text">clarity, speed, and reliability.</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300/80 mt-3 leading-relaxed">
            Govt. MSME registered software studio focused on delivering products that feel world-class and earn instant trust.
          </p>
        </ScrollReveal>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <StaggerItem key={idx}>
                <div className="group aurora-card rounded-2xl sm:rounded-3xl p-6 sm:p-7 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-400/15 to-indigo-500/15 border border-white/10 group-hover:border-[#00F2FE]/40 flex items-center justify-center text-[#00F2FE] transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-medium text-cyan-200/80">
                        {pillar.stat}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#F0F6FC] tracking-tight mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-300/80 leading-relaxed">
                      {pillar.desc}
                    </p>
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
