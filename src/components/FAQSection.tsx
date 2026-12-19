import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Search, ArrowRight, Sparkles } from 'lucide-react';
import { Language, FAQItem } from '../types';
import { ScrollReveal, StaggerGrid, StaggerItem } from './ScrollReveal';

interface FAQSectionProps {
  lang?: Language;
  onOpenInquiry?: (service?: string, category?: string) => void;
}

const FAQ_DATA: FAQItem[] = [
  {
    q: 'How fast can you build and launch a website or app?',
    a: 'Business websites are typically launched in 5 to 10 days. Custom web platforms, mobile apps, and AI tools are built in 2 to 4 weeks with live previews along the way.',
    category: 'timelines',
    tag: 'Timelines',
  },
  {
    q: 'Do I own 100% of the source code after launch?',
    a: 'Yes. Once the project is completed, you receive full ownership of the source code, repository, and assets with zero lock-in or recurring royalty fees.',
    category: 'ip',
    tag: 'Ownership',
  },
  {
    q: 'Will my website work smoothly on mobile phones?',
    a: 'Every site and app we build is mobile-first, responsive across all screen sizes, and optimized for fast loading and smooth scrolling.',
    category: 'performance',
    tag: 'Performance',
  },
  {
    q: 'Is MONIX a registered company?',
    a: 'Yes. MONIX Software Solutions is officially registered under the Ministry of MSME, Government of India, and provides verified invoices and internship certificates.',
    category: 'msme',
    tag: 'Credentials',
  },
  {
    q: 'Do you provide support after the project goes live?',
    a: 'Every project includes 30 days of free post-launch support for bug fixes, minor updates, and deployment guidance.',
    category: 'warranty',
    tag: 'Support',
  },
  {
    q: 'Can students join AI internships or get help with IEEE projects?',
    a: 'Yes. We offer 5-day, 15-day, and 30-day live AI internships with MSME-verified certificates, as well as complete IEEE final-year project support.',
    category: 'general',
    tag: 'Students',
  },
];

export const FAQSection: React.FC<FAQSectionProps> = ({ onOpenInquiry }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredFaqs = useMemo(() => {
    if (!searchQuery.trim()) return FAQ_DATA;
    const q = searchQuery.toLowerCase();
    return FAQ_DATA.filter(
      (item) =>
        item.q.toLowerCase().includes(q) ||
        item.a.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <section id="faq" className="relative w-full py-20 sm:py-28">
      <div className="relative max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="text-center mb-10 sm:mb-12">
          <span className="aurora-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>FAQ</span>
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#F0F6FC] tracking-tight">
            Common questions, <span className="aurora-text">clear answers.</span>
          </h2>
          <p className="text-slate-300/80 text-sm sm:text-base mt-3">
            Everything you need to know about timelines, pricing, ownership, and support.
          </p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.05} className="relative mb-6">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search a question..."
            className="w-full pl-11 pr-16 py-3.5 rounded-full bg-[#080D1C]/80 border border-white/10 text-sm text-[#F0F6FC] placeholder-slate-500 focus:outline-none focus:border-[#00F2FE]/55 transition-all backdrop-blur-xl"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-xs text-cyan-200 hover:text-white cursor-pointer"
            >
              Clear
            </button>
          )}
        </ScrollReveal>

        <StaggerGrid className="space-y-3" stagger={0.05}>
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-8 rounded-2xl aurora-card">
              <p className="text-slate-400 text-sm">No questions match &ldquo;{searchQuery}&rdquo;.</p>
              <button
                onClick={() => setSearchQuery('')}
                className="mt-2 text-xs text-[#00F2FE] hover:underline cursor-pointer"
              >
                Show all questions
              </button>
            </div>
          ) : (
            filteredFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <StaggerItem key={faq.q}>
                  <div
                    className={`rounded-2xl transition-all duration-300 overflow-hidden ${
                      isOpen ? 'aurora-card aurora-border-glow' : 'bg-[#080D1C]/55 border border-white/[0.08] hover:border-white/20'
                    }`}
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 sm:px-6 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none group"
                    >
                      <h3 className="text-sm sm:text-base font-semibold text-[#F0F6FC] group-hover:text-cyan-200 transition-colors leading-snug">
                        {faq.q}
                      </h3>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-slate-400 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[#00F2FE]' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 text-sm text-slate-300/85 leading-relaxed">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </StaggerItem>
              );
            })
          )}
        </StaggerGrid>

        <ScrollReveal direction="up" delay={0.1} className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-2xl aurora-card">
          <div>
            <h4 className="font-semibold text-sm text-white">Still have a question?</h4>
            <p className="text-xs text-slate-400 mt-0.5">
              Reach out directly and we&apos;ll reply within 2 hours.
            </p>
          </div>
          <a
            href="#contact"
            onClick={(e) => {
              const el = document.getElementById('contact') || document.getElementById('executive-contact');
              if (el) {
                e.preventDefault();
                el.scrollIntoView({ behavior: 'smooth' });
              } else if (onOpenInquiry) {
                e.preventDefault();
                onOpenInquiry('Enterprise Project');
              }
            }}
            className="aurora-btn-primary w-full sm:w-auto shrink-0 px-6 py-2.5 rounded-full font-bold text-xs flex items-center justify-center space-x-2 cursor-pointer"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
};
