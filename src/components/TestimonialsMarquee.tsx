import React, { useState } from 'react';
import { Star, ShieldCheck, Pause, Play } from 'lucide-react';
import { Language, ReviewItem } from '../types';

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

  const rowOne = ANONYMOUS_REVIEWS;

  const renderCard = (card: ReviewItem, index: number, rowId: string) => (
    <div
      key={`${rowId}-${index}-${card.name}`}
      className="w-[300px] sm:w-[350px] shrink-0 p-6 rounded-2xl bg-[#0B0F19]/70 border border-white/[0.08] hover:border-white/20 transition-all duration-300 text-left flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center space-x-1">
            {[...Array(card.rating || 5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className="text-xs text-slate-400 font-medium">{card.badge}</span>
        </div>

        <p className="text-sm leading-relaxed text-slate-200 mb-6">
          &ldquo;{card.quote}&rdquo;
        </p>
      </div>

      <div className="pt-4 border-t border-white/[0.06] flex items-center space-x-3">
        <div className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center font-semibold text-xs text-[#00F2FE] shrink-0">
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
    <section id="testimonials" className="relative w-full bg-[#050B14] py-20 sm:py-28 border-t border-white/[0.06] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#00F2FE] tracking-widest uppercase mb-2">
            Client Feedback
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Trusted by founders, teams, and students.
          </h2>
        </div>

        <button
          onClick={() => setIsPaused(!isPaused)}
          aria-label={isPaused ? 'Resume reviews' : 'Pause reviews'}
          className="inline-flex items-center space-x-2 bg-[#0B0F19] hover:bg-slate-800 text-slate-300 hover:text-white px-3.5 py-2 rounded-full border border-white/10 transition-colors cursor-pointer text-xs font-medium self-start sm:self-auto"
        >
          {isPaused ? <Play className="w-3.5 h-3.5 text-[#00F2FE]" /> : <Pause className="w-3.5 h-3.5 text-slate-400" />}
          <span>{isPaused ? 'Resume' : 'Pause'}</span>
        </button>
      </div>

      <div
        className="relative w-full overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 bg-gradient-to-r from-[#050B14] to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 bg-gradient-to-l from-[#050B14] to-transparent z-20" />

        <div
          className="flex w-max space-x-5 animate-marquee"
          style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
        >
          {rowOne.concat(rowOne).map((card, idx) => renderCard(card, idx, 'row1'))}
        </div>
      </div>
    </section>
  );
};
