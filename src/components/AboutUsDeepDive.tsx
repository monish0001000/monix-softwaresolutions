import React from 'react';
import {
  ShieldCheck,
  Code2,
  Cpu,
  GraduationCap,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  ArrowRight,
  MapPin,
  Briefcase,
  Sparkles,
} from 'lucide-react';
import { Language } from '../types';
import { ScrollReveal, StaggerGrid, StaggerItem } from './ScrollReveal';

export interface AboutUsDeepDiveProps {
  lang?: Language;
  onOpenInquiry?: (inquiryType?: string) => void;
  onBackToHome?: () => void;
}

const EXPERIENCE = [
  {
    role: 'Cybersecurity Intern',
    company: 'DLG Software Solution Company',
    period: 'Jun 2026 – Present',
    detail: 'Web vulnerability assessments, secure baselines & incident response playbooks.',
  },
  {
    role: 'Cyber Security Intern',
    company: 'Codec Technologies Pvt. Ltd.',
    period: 'Dec 2025 – Jan 2026',
    detail: 'Application security audits, OWASP risk analysis & remediation workflows.',
  },
  {
    role: 'Web Development Intern',
    company: 'CodSoft',
    period: 'Aug 2025',
    detail: 'Built responsive web apps with mobile-first UI & secure input handling.',
  },
];

const WHAT_WE_BUILD = [
  { title: 'Custom Software', desc: 'Billing, CRM, ERP, inventory & tailored PC/cloud tools.', icon: Code2 },
  { title: 'Websites & Mobile Apps', desc: 'Fast e-commerce stores, business sites & Android/iOS apps.', icon: Sparkles },
  { title: 'AI & Automation', desc: 'Chatbots, document search (RAG) & workflow automation.', icon: Cpu },
  { title: 'Internships & IEEE Projects', desc: 'Live hands-on mentorship with MSME-verified certificates.', icon: GraduationCap },
];

export const AboutUsDeepDive: React.FC<AboutUsDeepDiveProps> = ({ onOpenInquiry }) => {
  return (
    <div className="monix-aurora-canvas text-[#F0F6FC] min-h-screen pb-20 sm:pb-24">
      <div className="max-w-5xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-10 sm:pt-16 lg:pt-24 space-y-10 sm:space-y-16">
        {/* Clean Single-Screen Company Intro */}
        <ScrollReveal direction="up" className="text-center space-y-3.5 sm:space-y-5 max-w-3xl mx-auto">
          <span className="aurora-pill inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Govt. of India MSME Registered</span>
          </span>

          <h1 className="text-[clamp(1.6rem,6vw,3.1rem)] font-extrabold text-white tracking-tight leading-[1.14]">
            Built by <span className="aurora-text">Monish</span> to make software simple, fast &amp; reliable.
          </h1>

          <p className="text-xs sm:text-lg text-slate-300/85 leading-relaxed">
            <strong>MONIX Software Solutions</strong> is a software &amp; AI studio based in Tiruvannamalai, Tamil Nadu — building custom software, websites, mobile apps, and hands-on AI internships for businesses and students.
          </p>

          <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <a
              href="https://monishsrmportfolio.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="aurora-btn-primary px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-xs sm:text-sm inline-flex items-center gap-2"
            >
              <span>Founder Portfolio</span>
              <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </a>
            <button
              onClick={() => onOpenInquiry && onOpenInquiry('About Us Inquiry')}
              className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer transition-all"
            >
              <span>Work With Us</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00F2FE]" />
            </button>
          </div>
        </ScrollReveal>

        {/* Crisp 4-Number Impact Row */}
        <ScrollReveal direction="scale">
          <div className="aurora-card aurora-border-glow rounded-2xl sm:rounded-3xl p-4 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-center">
            <div>
              <p className="text-xl sm:text-3xl font-extrabold aurora-text">7+</p>
              <p className="text-[11px] sm:text-sm text-slate-300 mt-0.5 sm:mt-1">Shipped Projects</p>
            </div>
            <div>
              <p className="text-xl sm:text-3xl font-extrabold aurora-text">1,420+</p>
              <p className="text-[11px] sm:text-sm text-slate-300 mt-0.5 sm:mt-1">Students Certified</p>
            </div>
            <div>
              <p className="text-xl sm:text-3xl font-extrabold aurora-text">3+</p>
              <p className="text-[11px] sm:text-sm text-slate-300 mt-0.5 sm:mt-1">Industry Internships</p>
            </div>
            <div>
              <p className="text-xl sm:text-3xl font-extrabold aurora-text">100%</p>
              <p className="text-[11px] sm:text-sm text-slate-300 mt-0.5 sm:mt-1">Client IP Ownership</p>
            </div>
          </div>
        </ScrollReveal>

        {/* What We Do — 4 Clean Pillars */}
        <section className="space-y-5 sm:space-y-8">
          <ScrollReveal direction="up">
            <h2 className="text-xl sm:text-3xl font-bold text-white tracking-tight">
              What MONIX <span className="aurora-text">builds.</span>
            </h2>
          </ScrollReveal>

          <StaggerGrid className="grid grid-cols-2 gap-2.5 sm:gap-5">
            {WHAT_WE_BUILD.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="aurora-card rounded-2xl sm:rounded-3xl p-3.5 sm:p-6 flex flex-col sm:flex-row items-start gap-2.5 sm:gap-4 h-full">
                    <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-br from-cyan-400/15 to-indigo-500/15 border border-white/10 flex items-center justify-center text-[#00F2FE] shrink-0">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div>
                      <h3 className="text-[13px] sm:text-lg font-bold text-white leading-snug">{item.title}</h3>
                      <p className="text-[11px] sm:text-sm text-slate-300/80 mt-1 leading-snug sm:leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </section>

        {/* Founder Card + Real Journey */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <ScrollReveal direction="right" className="lg:col-span-5">
            <div className="aurora-card aurora-border-glow rounded-3xl p-7 space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-cyan-300/40 shrink-0">
                  <img src="/assets/favicon-192.png" alt="Monish - Founder of MONIX" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Monish</h3>
                  <p className="text-xs text-[#00F2FE] font-semibold">Founder &middot; Cybersecurity &amp; AI Engineer</p>
                </div>
              </div>

              <p className="text-sm text-slate-300/85 leading-relaxed">
                B.E. CSE (Cybersecurity) at Arunai Engineering College (2023–2027). Focused on combining secure engineering with clean, modern web &amp; AI products.
              </p>

              <p className="text-xs text-slate-400 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#00F2FE]" />
                <span>Tiruvannamalai, Tamil Nadu, India</span>
              </p>

              <div className="flex items-center gap-2.5 pt-2">
                <a href="https://github.com/monish0001000" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 flex items-center justify-center text-slate-200 hover:text-[#00F2FE] transition-colors">
                  <Github className="w-4 h-4" />
                </a>
                <a href="https://www.linkedin.com/in/monish-srm" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 flex items-center justify-center text-slate-200 hover:text-[#00F2FE] transition-colors">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="mailto:monixsoftwaresolutions@gmail.com" aria-label="Email" className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 flex items-center justify-center text-slate-200 hover:text-[#00F2FE] transition-colors">
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={0.05} className="lg:col-span-7 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-2">
              <Briefcase className="w-4.5 h-4.5 text-[#00F2FE]" />
              <span>Founder Experience</span>
            </h3>
            {EXPERIENCE.map((exp) => (
              <div key={exp.company} className="aurora-card rounded-2xl p-5 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm sm:text-base font-bold text-white">{exp.role}</h4>
                  <span className="text-xs text-cyan-200 font-medium">{exp.period}</span>
                </div>
                <p className="text-xs font-semibold text-slate-300">{exp.company}</p>
                <p className="text-xs sm:text-sm text-slate-400 pt-1">{exp.detail}</p>
              </div>
            ))}
          </ScrollReveal>
        </section>
      </div>
    </div>
  );
};

export default AboutUsDeepDive;
