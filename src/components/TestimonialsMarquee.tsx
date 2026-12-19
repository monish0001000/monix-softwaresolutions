import React, { useState } from 'react';
import { Star, ShieldCheck, Pause, Play, Sparkles } from 'lucide-react';
import { Language, ReviewItem } from '../types';
import { ScrollReveal } from './ScrollReveal';

interface TestimonialsMarqueeProps {
  lang?: Language;
}

const ANONYMOUS_REVIEWS: ReviewItem[] = [
  {
    name: 'Enterprise Founder',
    role: 'SaaS Platform',
    quote: 'MONIX delivered our web application quickly and cleanly. Our site speed hit 100/100 and conversions improved right after launch.',
    badge: 'Web App',
    avatarText: 'EF',
    rating: 5,
    verified: true,
  },
  {
    name: 'FinTech Lead',
    role: 'Payment Systems',
    quote: 'Clean architecture, zero downtime, and clear updates throughout the build. Everything was delivered on schedule.',
    badge: 'FinTech',
    avatarText: 'FL',
    rating: 5,
    verified: true,
  },
  {
    name: 'AI Startup CTO',
    role: 'Conversational AI',
    quote: 'Their AI assistant and document search integration saved us months of engineering work.',
    badge: 'AI Systems',
    avatarText: 'AC',
    rating: 5,
    verified: true,
  },
  {
    name: 'HealthTech Lead',
    role: 'Clinical Portal',
    quote: 'The interface is simple and smooth for both doctors and patients, with great mobile responsiveness.',
    badge: 'Healthcare',
    avatarText: 'HL',
    rating: 5,
    verified: true,
  },
  {
    name: 'E-Commerce VP',
    role: 'Online Marketplace',
    quote: 'Fast page transitions and a friction-free checkout flow. Cart drop-offs dropped noticeably in the first month.',
    badge: 'E-Commerce',
    avatarText: 'EV',
    rating: 5,
    verified: true,
  },
  {
    name: 'Cloud Consultant',
    role: 'Enterprise Modernization',
    quote: 'Well-structured code and clear documentation made handoff effortless. True partners who deliver without fuss.',
    badge: 'Cloud',
    avatarText: 'CC',
    rating: 5,
    verified: true,
  },
];

export const TestimonialsMarquee: React.FC<TestimonialsMarqueeProps> = () => {
  const [isPaused, setIsPaused] = useState(false);

  const renderCard = (card: ReviewItem, index: number, rowId: string) => (
    <div
      key={`${rowId}-${index}-${card.name}`}
      className="aurora-card w-[300px] sm:w-[360px] shrink-0 p-6 sm:p-7 rounded-3xl text-left flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center space-x-1">
            {[...Array(card.rating || 5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className="aurora-pill text-[11px] font-medium px-2.5 py-0.5 rounded-full">
            {card.badge}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-slate-200/95 mb-6">
          &ldquo;{card.quote}&rdquo;
        </p>
      </div>

      <div className="pt-4 border-t border-white/[0.06] flex items-center space-x-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400/25 to-indigo-500/25 border border-white/15 flex items-center justify-center font-bold text-xs text-cyan-200 shrink-0">
          {card.avatarText}
        </div>
        <div className="min-w-0">
          <div className="flex items-center space-x-1.5">
            <h4 className="font-semibold text-sm text-white truncate">{card.name}</h4>
            {card.verified && <ShieldCheck className="w-3.5 h-3.5 text-[#00F2FE] shrink-0" />}
          </div>
          <p className="text-xs text-slate-400 truncate">{card.role}</p>
        </div>
      </div>
    </div>
  );

  return (
    <section id="testimonials" className="relative w-full py-16 sm:py-24 overflow-hidden">
      <ScrollReveal direction="up" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <span className="aurora-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Client Feedback</span>
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Trusted by <span className="aurora-text">founders, teams &amp; students.</span>
          </h2>
        </div>

        <button
          onClick={() => setIsPaused(!isPaused)}
          aria-label={isPaused ? 'Resume reviews' : 'Pause reviews'}
          className="inline-flex items-center space-x-2 bg-[#080D1C]/80 hover:bg-[#0F172A] text-slate-200 px-4 py-2 rounded-full border border-white/10 transition-colors cursor-pointer text-xs font-semibold self-start sm:self-auto"
        >
          {isPaused ? <Play className="w-3.5 h-3.5 text-[#00F2FE]" /> : <Pause className="w-3.5 h-3.5 text-slate-400" />}
          <span>{isPaused ? 'Resume' : 'Pause'}</span>
        </button>
      </ScrollReveal>

      <div
        className="relative w-full overflow-hidden py-2"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-28 bg-gradient-to-r from-[#040712] to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-28 bg-gradient-to-l from-[#040712] to-transparent z-20" />

        <div
          className="flex w-max space-x-5 animate-marquee"
          style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
        >
          {ANONYMOUS_REVIEWS.concat(ANONYMOUS_REVIEWS).map((card, idx) => renderCard(card, idx, 'row1'))}
        </div>
      </div>
    </section>
  );
};
