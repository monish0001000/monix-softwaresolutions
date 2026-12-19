import React from 'react';
import { Star, ShieldCheck } from 'lucide-react';
import { Language } from '../types';
import { ScrollReveal, StaggerGrid, StaggerItem } from './ScrollReveal';

interface TestimonialsMarqueeProps {
  lang?: Language;
}

const REVIEWS = [
  {
    name: 'Enterprise Founder',
    role: 'SaaS Platform',
    quote: 'Fast delivery, spotless UI, and 100/100 site speed right after launch.',
    avatarText: 'EF',
  },
  {
    name: 'AI Startup CTO',
    role: 'Conversational AI',
    quote: 'Their AI assistant integration saved us months of engineering work.',
    avatarText: 'AC',
  },
  {
    name: 'E-Commerce Lead',
    role: 'Online Marketplace',
    quote: 'Smooth checkout, clear updates, and zero hidden costs. Highly trusted.',
    avatarText: 'EL',
  },
];

export const TestimonialsMarquee: React.FC<TestimonialsMarqueeProps> = () => {
  return (
    <section id="testimonials" className="relative w-full py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="mb-10 sm:mb-12 max-w-xl">
          <p className="text-xs font-semibold text-[#00F2FE] tracking-widest uppercase mb-2">
            Client Feedback
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Trusted by <span className="aurora-text">founders &amp; teams.</span>
          </h2>
        </ScrollReveal>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {REVIEWS.map((card) => (
            <StaggerItem key={card.name}>
              <div className="aurora-card rounded-3xl p-6 sm:p-7 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-slate-200 mb-6">
                    &ldquo;{card.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.06] flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 border border-white/15 flex items-center justify-center font-bold text-xs text-cyan-200 shrink-0">
                    {card.avatarText}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center space-x-1.5">
                      <h4 className="font-semibold text-sm text-white truncate">{card.name}</h4>
                      <ShieldCheck className="w-3.5 h-3.5 text-[#00F2FE] shrink-0" />
                    </div>
                    <p className="text-xs text-slate-400 truncate">{card.role}</p>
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
