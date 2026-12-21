import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { Language } from '../types';
import { ScrollReveal, StaggerGrid, StaggerItem } from './ScrollReveal';

interface FAQSectionProps {
  lang?: Language;
  onOpenInquiry?: (service?: string, category?: string) => void;
}

const FAQ_DATA = [
  {
    q: 'How fast can you launch my website or app?',
    a: 'Websites launch in 5–10 days. Apps and custom AI tools launch in 2–4 weeks.',
  },
  {
    q: 'Do I own 100% of the source code?',
    a: 'Yes — full source code and IP transfer with zero hidden fees or lock-in.',
  },
  {
    q: 'Are you a registered company?',
    a: 'Yes, registered under the Ministry of MSME, Government of India.',
  },
  {
    q: 'Do you offer AI internships & IEEE projects?',
    a: 'Yes — 5, 15, and 30-day live AI internships with MSME certificates plus full IEEE project support.',
  },
];

export const FAQSection: React.FC<FAQSectionProps> = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative w-full py-11 sm:py-16 lg:py-24">
      <div className="relative max-w-3xl w-full mx-auto px-3.5 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="text-center mb-7 sm:mb-11">
          <p className="text-[11px] sm:text-xs font-semibold text-[#00F2FE] tracking-widest uppercase mb-1.5 sm:mb-2">
            FAQ
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#F0F6FC] tracking-tight">
            Quick <span className="aurora-text">answers.</span>
          </h2>
        </ScrollReveal>

        <StaggerGrid className="space-y-3" stagger={0.05}>
          {FAQ_DATA.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <StaggerItem key={faq.q}>
                <div
                  className={`rounded-2xl transition-all duration-300 overflow-hidden ${
                    isOpen ? 'aurora-card aurora-border-glow' : 'bg-[#080D1C]/50 border border-white/[0.08] hover:border-white/20'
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
          })}
        </StaggerGrid>
      </div>
    </section>
  );
};
