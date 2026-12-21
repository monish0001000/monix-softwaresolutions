import React from 'react';
import { Mail, Linkedin, Instagram } from 'lucide-react';
import { Language, PageView } from '../types';

interface FooterProps {
  lang: Language;
  onNavigate: (view: PageView) => void;
  onOpenInquiry: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenInquiry }) => {
  const goTo = (view: PageView) => {
    if (view === 'contact') {
      onOpenInquiry();
      return;
    }
    onNavigate(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gradient-to-b from-[#040916]/60 via-[#061024]/90 to-[#08152E] text-[#F0F6FC] pt-14 pb-10 overflow-hidden">
      {/* Subtle website-matched cyan/cobalt ambient mist */}
      <div className="pointer-events-none absolute -top-20 left-1/4 w-[420px] h-[180px] bg-cyan-500/8 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-16 right-1/4 w-[420px] h-[180px] bg-indigo-500/10 blur-[120px]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-cyan-200/10">
          {/* Brand */}
          <button
            onClick={() => goTo('home')}
            className="flex items-center space-x-3 cursor-pointer group text-left"
          >
            <div className="w-9 h-9 rounded-full overflow-hidden ring-1 ring-cyan-300/40 shrink-0">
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
              <span className="text-xs text-slate-300/80 block mt-1">
                Custom Software, Websites, Apps, AI &amp; Internships.
              </span>
            </div>
          </button>

          {/* Minimal Links — About Us last */}
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-slate-300/85">
            <button onClick={() => goTo('web-development')} className="hover:text-[#00F2FE] transition-colors cursor-pointer">
              Software
            </button>
            <button onClick={() => goTo('academic-projects')} className="hover:text-[#00F2FE] transition-colors cursor-pointer">
              Projects
            </button>
            <button onClick={() => goTo('ai-internships')} className="hover:text-[#00F2FE] transition-colors cursor-pointer">
              Internships
            </button>
            <button onClick={() => goTo('contact')} className="hover:text-[#00F2FE] transition-colors cursor-pointer">
              Contact Us
            </button>
            <button onClick={() => goTo('about')} className="hover:text-[#00F2FE] transition-colors cursor-pointer">
              About Us
            </button>
          </nav>

          {/* Contact & Social Icons */}
          <div className="flex items-center gap-2.5">
            <a
              href="mailto:monixsoftwaresolutions@gmail.com"
              aria-label="Email MONIX"
              className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-cyan-400/15 border border-cyan-200/15 flex items-center justify-center text-slate-200 hover:text-[#00F2FE] transition-all"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/company/monix-softwaresolutions"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-cyan-400/15 border border-cyan-200/15 flex items-center justify-center text-slate-200 hover:text-[#00F2FE] transition-all"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://www.instagram.com/monix.srm"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-cyan-400/15 border border-cyan-200/15 flex items-center justify-center text-slate-200 hover:text-[#00F2FE] transition-all"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Single Clean Copyright Row — clears floating AURA orb on ALL sizes */}
        <div className="pt-5 pb-16 sm:pb-3 sm:pr-20 flex flex-col sm:flex-row items-center justify-between gap-1.5 text-[11px] sm:text-xs text-slate-400 text-center sm:text-left">
          <p>&copy; 2026 MONIX Software Solutions &middot; Govt. MSME Registered</p>
          <p>monixsoftwaresolutions@gmail.com &middot; Tamil Nadu, India</p>
        </div>
      </div>
    </footer>
  );
};
