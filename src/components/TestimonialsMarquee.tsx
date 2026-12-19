import React, { useState } from 'react';
import { Star, ShieldCheck } from 'lucide-react';
import { Language } from '../types';
import { ScrollReveal } from './ScrollReveal';

interface TestimonialsMarqueeProps {
  lang?: Language;
}

const REVIEWS = [
  { name: 'Enterprise Founder', role: 'SaaS Platform', quote: 'Fast delivery, spotless UI, and 100/100 site speed right after launch.', avatarText: 'EF' },
  { name: 'AI Startup CTO', role: 'Conversational AI', quote: 'Their AI assistant integration saved us months of engineering work.', avatarText: 'AC' },
  { name: 'E-Commerce Lead', role: 'Online Marketplace', quote: 'Smooth checkout, clear updates, and zero hidden costs. Highly trusted.', avatarText: 'EL' },
  { name: 'Studio Owner', role: 'Beauty & Booking Site', quote: 'Clients love booking straight from their phones. Worth every rupee.', avatarText: 'SO' },
  { name: 'Final-Year Student', role: 'IEEE AI Project', quote: 'Clear explanation, working live demo, and smooth viva presentation.', avatarText: 'FS' },
  { name: 'Retail Business Owner', role: 'Billing & Inventory App', quote: 'Saved hours every day on invoicing and stock tracking.', avatarText: 'RB' },
];

export const TestimonialsMarquee: React.FC<TestimonialsMarqueeProps> = () => {
  const [paused, setPaused] = useState(false);

  return (
    <section id="testimonials" className="relative w-full py-16 sm:py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <ScrollReveal direction="up" className="max-w-xl">
          <p className="text-xs font-semibold text-[#00F2FE] tracking-widest uppercase mb-2">
            Client Feedback
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Trusted by <span className="aurora-text">founders &amp; teams.</span>
          </h2>
        </ScrollReveal>
      </div>

      {/* Smooth Continuous Horizontal Marquee */}
      <div
        className="relative w-full overflow-hidden py-2"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-28 bg-gradient-to-r from-[#03050A] to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-28 bg-gradient-to-l from-[#03050A] to-transparent z-20" />

        <div
          className="flex w-max gap-5 animate-marquee"
          style={{ animationPlayState: paused ? 'paused' : 'running' }}
        >
          {REVIEWS.concat(REVIEWS).map((card, idx) => (
            <div
              key={`${card.name}-${idx}`}
              className="aurora-card w-[290px] sm:w-[350px] shrink-0 rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-slate-200 mb-6">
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
          ))}
        </div>
      </div>
    </section>
  );
};
