import React from 'react';
import { ArrowRight, Mail, MapPin, Sparkles, Clock } from 'lucide-react';
import { Language } from '../types';
import { ScrollReveal } from './ScrollReveal';

interface CTASectionProps {
  lang?: Language;
  onOpenInquiry?: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onOpenInquiry }) => {
  return (
    <section id="contact" className="relative w-full py-11 sm:py-16 lg:py-24">
      <div id="executive-contact" className="absolute -top-24 left-0 pointer-events-none" />
      <div className="max-w-5xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <ScrollReveal direction="scale">
          <div className="relative aurora-card aurora-border-glow rounded-2xl sm:rounded-[32px] p-6 sm:p-10 lg:p-14 text-center overflow-hidden">
            <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[min(520px,100vw)] h-[220px] bg-[radial-gradient(ellipse_at_center,rgba(0,242,254,0.16),rgba(79,124,255,0.10)_55%,transparent_80%)] blur-2xl" />

            <div className="relative z-10 max-w-2xl mx-auto space-y-4 sm:space-y-5">
              <span className="aurora-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ready when you are</span>
              </span>

              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Let&apos;s build something <span className="aurora-text">extraordinary.</span>
              </h2>

              <p className="text-xs sm:text-base text-slate-300/85 leading-relaxed">
                Need custom software, a website, a mobile app, an AI system, or an internship? Tap below to send a quick enquiry.
              </p>

              <div className="pt-2 sm:pt-3 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3">
                <button
                  onClick={() => onOpenInquiry && onOpenInquiry()}
                  className="aurora-btn-primary w-full sm:w-auto px-7 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-xs sm:text-base inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Contact or Enquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="mailto:monixsoftwaresolutions@gmail.com"
                  className="w-full sm:w-auto px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-all"
                >
                  <Mail className="w-4 h-4 text-[#00F2FE]" />
                  <span>Email Us Directly</span>
                </a>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#00F2FE]" />
                  <span>Replies within 2 hours</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#00F2FE]" />
                  <span>Tiruvannamalai, Tamil Nadu</span>
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
