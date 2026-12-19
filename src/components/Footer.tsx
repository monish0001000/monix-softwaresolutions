import React from 'react';
import { Mail, Linkedin, Instagram } from 'lucide-react';
import { Language, PageView } from '../types';

interface FooterProps {
  lang: Language;
  onNavigate: (view: PageView) => void;
  onOpenInquiry: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const goTo = (view: PageView) => {
    if (view === 'contact') {
      const el = document.getElementById('contact') || document.getElementById('executive-contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    onNavigate(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gradient-to-b from-transparent to-[#020308] text-[#F0F6FC] pt-12 pb-10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/[0.06]">
          {/* Brand */}
          <button
            onClick={() => goTo('home')}
            className="flex items-center space-x-3 cursor-pointer group text-left"
          >
            <div className="w-9 h-9 rounded-full overflow-hidden ring-1 ring-cyan-300/35 shrink-0">
              <img
                src="/assets/favicon-64.png"
                alt="MONIX"
                width={36}
                height={36}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="text-base font-extrabold tracking-wider text-white group-hover:text-cyan-200 transition-colors block leading-none">
                MONIX
              </span>
              <span className="text-xs text-slate-400 block mt-1">
                Custom Software, Websites, Apps, AI &amp; Internships.
              </span>
            </div>
          </button>

          {/* Minimal Links */}
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-slate-400">
            <button onClick={() => goTo('about')} className="hover:text-white transition-colors cursor-pointer">
              About
            </button>
            <button onClick={() => goTo('web-development')} className="hover:text-white transition-colors cursor-pointer">
              Software
            </button>
            <button onClick={() => goTo('academic-projects')} className="hover:text-white transition-colors cursor-pointer">
              Projects
            </button>
            <button onClick={() => goTo('ai-internships')} className="hover:text-white transition-colors cursor-pointer">
              Internships
            </button>
            <button onClick={() => goTo('contact')} className="hover:text-white transition-colors cursor-pointer">
              Contact
            </button>
          </nav>

          {/* Contact & Social Icons */}
          <div className="flex items-center gap-2.5">
            <a
              href="mailto:monixsoftwaresolutions@gmail.com"
              aria-label="Email MONIX"
              className="w-9 h-9 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.08] flex items-center justify-center text-slate-300 hover:text-[#00F2FE] transition-all"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/company/monix-softwaresolutions"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.08] flex items-center justify-center text-slate-300 hover:text-[#00F2FE] transition-all"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://www.instagram.com/monix.srm"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.08] flex items-center justify-center text-slate-300 hover:text-[#00F2FE] transition-all"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Single Clean Copyright Row (right padding clears floating AURA AI button) */}
        <div className="pt-6 pb-8 sm:pb-2 sm:pr-36 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>&copy; 2026 MONIX Software Solutions &middot; Govt. MSME Registered</p>
          <p>monixsoftwaresolutions@gmail.com &middot; Tamil Nadu, India</p>
        </div>
      </div>
    </footer>
  );
};
