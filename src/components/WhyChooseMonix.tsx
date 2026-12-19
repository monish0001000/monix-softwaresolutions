import React from 'react';
import { Sparkles, Zap, Cpu, Clock, ShieldCheck, Headphones } from 'lucide-react';
import { Language } from '../types';

interface WhyChooseMonixProps {
  lang?: Language;
}

const PILLARS = [
  {
    icon: Sparkles,
    title: 'Clean, Modern Design',
    desc: 'Thoughtful interfaces that feel intuitive on every phone, tablet, and desktop screen.',
  },
  {
    icon: Zap,
    title: 'Built for Speed',
    desc: 'Lightweight pages and optimized code that load in under a second for better SEO and conversions.',
  },
  {
    icon: Cpu,
    title: 'Practical AI Integration',
    desc: 'Smart assistants, search, and automation that solve real tasks without adding complexity.',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    desc: 'Clear milestones and regular live previews so you always know what is shipping next.',
  },
  {
    icon: ShieldCheck,
    title: '100% Code Ownership',
    desc: 'You own the full source code, repository, and intellectual property with zero lock-in.',
  },
  {
    icon: Headphones,
    title: 'Direct Engineering Support',
    desc: 'Talk directly with the builders—fast replies and 30 days of free post-launch support.',
  },
];

export const WhyChooseMonix: React.FC<WhyChooseMonixProps> = () => {
  return (
    <section id="why-choose-monix" className="relative w-full bg-[#050B14] text-[#F8FAFC] py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="relative max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-xs font-semibold text-[#00F2FE] tracking-widest uppercase mb-2">
            Why MONIX
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F8FAFC] tracking-tight">
            Built with clarity, speed, and reliability.
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3 leading-relaxed">
            Govt. MSME registered software studio focused on delivering products that are simple to use and easy to scale.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="group rounded-2xl p-6 sm:p-7 bg-[#0B0F19]/60 border border-white/[0.08] hover:border-white/20 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] group-hover:border-[#00F2FE]/30 group-hover:bg-[#00F2FE]/10 flex items-center justify-center text-[#00F2FE] mb-5 transition-colors">
                  <Icon className="w-5 h-5" />
                </div>

                <h3 className="text-base sm:text-lg font-bold text-[#F8FAFC] tracking-tight mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
