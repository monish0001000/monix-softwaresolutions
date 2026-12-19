import React, { useState } from 'react';
import {
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Brain,
  Eye,
  Bot,
  MessageSquare,
  BarChart3,
  Shield,
  Link2,
  Cloud,
  Globe,
  Smartphone,
  Landmark,
  HeartPulse,
  ShoppingCart,
  GraduationCap,
  Cpu,
  Wrench,
} from 'lucide-react';
import { Language } from '../../types';
import { ScrollReveal, StaggerGrid, StaggerItem } from '../ScrollReveal';

interface ProjectsPageProps {
  lang: Language;
  onOpenInquiryWithProject: (projectCategory: string) => void;
  onSelectCategoryDetail: (catTitle: string, serviceType: 'projects') => void;
}

type DomainGroup = 'all' | 'ai' | 'security' | 'web' | 'mobile' | 'industry';

interface CSProjectDomain {
  title: string;
  group: Exclude<DomainGroup, 'all'>;
  groupLabel: string;
  desc: string;
  examples: string;
  icon: React.ComponentType<{ className?: string }>;
  image?: string;
}

const CS_DOMAINS: CSProjectDomain[] = [
  // AI & Data (5)
  { title: 'Artificial Intelligence & ML', group: 'ai', groupLabel: 'AI & Data', desc: 'Prediction, recommendation, and classification systems built with Python & scikit-learn.', examples: 'Fraud detection, crop yield, disease prediction', icon: Brain, image: '/assets/service-ieee.webp' },
  { title: 'Deep Learning & Computer Vision', group: 'ai', groupLabel: 'AI & Data', desc: 'Image recognition, object detection, OCR & video analytics with YOLO / PyTorch.', examples: 'License plate OCR, face auth, defect detection', icon: Eye },
  { title: 'Generative AI & LLM Agents', group: 'ai', groupLabel: 'AI & Data', desc: 'Custom RAG assistants, PDF chat systems & autonomous multi-step AI workflows.', examples: 'Docs chatbot, AI tutor, resume matcher', icon: Bot, image: '/assets/service-ai.webp' },
  { title: 'NLP & Sentiment Analysis', group: 'ai', groupLabel: 'AI & Data', desc: 'Text classification, fake news detection, translation & review summarization.', examples: 'News verifier, ticket triage, multilingual bot', icon: MessageSquare },
  { title: 'Data Science & Big Analytics', group: 'ai', groupLabel: 'AI & Data', desc: 'Interactive BI dashboards, forecasting & ETL pipelines on real datasets.', examples: 'Sales forecasting, churn analysis, KPI suite', icon: BarChart3 },

  // Security & Blockchain (2)
  { title: 'Cybersecurity & Ethical Hacking', group: 'security', groupLabel: 'Security', desc: 'Vulnerability scanners, SOC dashboards, phishing simulators & intrusion detection.', examples: 'Sentinel SOC, attack simulator, API auditor', icon: Shield, image: '/assets/portfolio/sentinel-soc.webp' },
  { title: 'Blockchain & Web3 Verification', group: 'security', groupLabel: 'Security', desc: 'Tamper-proof certificate checks, voting portals & supply-chain tracking apps.', examples: 'Cert verification, e-voting, asset ledger', icon: Link2 },

  // Web & Cloud (3)
  { title: 'Full-Stack Web & SaaS Systems', group: 'web', groupLabel: 'Web & Cloud', desc: 'Scalable React, Next.js, Node & SQL applications with auth and admin panels.', examples: 'Multi-tenant SaaS, job portal, ticketing app', icon: Globe, image: '/assets/intern-fullstack.webp' },
  { title: 'Cloud Computing & DevOps', group: 'web', groupLabel: 'Web & Cloud', desc: 'Dockerized microservices, CI/CD automation, monitoring & serverless backends.', examples: 'Auto-scaling app, log monitor, GitOps demo', icon: Cloud, image: '/assets/service-cloud.webp' },
  { title: 'DevTools & Automation Suites', group: 'web', groupLabel: 'Web & Cloud', desc: 'Workflow bots, code analyzers, scraping pipelines & browser extensions.', examples: 'CI tester, doc generator, task orchestrator', icon: Wrench },

  // Mobile (1)
  { title: 'Android, iOS & Flutter Apps', group: 'mobile', groupLabel: 'Mobile & Apps', desc: 'Cross-platform mobile apps for campus, delivery, tracking & everyday utilities.', examples: 'Campus app, delivery tracker, health log', icon: Smartphone, image: '/assets/service-mobile.webp' },

  // Industry / Domain Software (5)
  { title: 'FinTech & Digital Banking', group: 'industry', groupLabel: 'Domain Software', desc: 'Expense trackers, invoice engines, GST billing & payment anomaly dashboards.', examples: 'POS billing, wallet core, risk scoring', icon: Landmark },
  { title: 'Healthcare & EHR Software', group: 'industry', groupLabel: 'Domain Software', desc: 'Clinic booking, patient records, diagnostic AI & prescription portals.', examples: 'Hospital ERP, tele-health, lab reports', icon: HeartPulse },
  { title: 'E-Commerce & Smart Retail', group: 'industry', groupLabel: 'Domain Software', desc: 'Multi-vendor stores, smart recommendations & inventory management software.', examples: 'Online store, stock manager, order suite', icon: ShoppingCart },
  { title: 'EdTech & LMS Platforms', group: 'industry', groupLabel: 'Domain Software', desc: 'Online course portals, quiz engines, attendance & college ERP software.', examples: 'LMS app, exam portal, placement tracker', icon: GraduationCap },
  { title: 'Smart City & Software IoT Dashboards', group: 'industry', groupLabel: 'Domain Software', desc: 'Software-only real-time sensor dashboards, energy monitors & traffic analytics.', examples: 'Smart grid UI, waste route app, parking', icon: Cpu },
];

const GROUPS: { id: DomainGroup; label: string }[] = [
  { id: 'all', label: `All Domains (${CS_DOMAINS.length})` },
  { id: 'ai', label: 'AI & Data' },
  { id: 'security', label: 'Security' },
  { id: 'web', label: 'Web & Cloud' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'industry', label: 'Domain Software' },
];

const DELIVERABLES = [
  { title: 'Complete Working Code', desc: 'Clean, tested source code ready to run.' },
  { title: '50+ Page Project Report', desc: 'University-format Word & PDF document.' },
  { title: 'Presentation PPT Deck', desc: 'Clear slides ready for final viva review.' },
  { title: 'IEEE Paper & Abstract', desc: 'Architecture diagrams & synopsis included.' },
  { title: 'Live Remote Setup', desc: 'Installed and explained on your laptop.' },
  { title: 'Viva Q&A Support', desc: 'Clear explanations to present confidently.' },
];

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onOpenInquiryWithProject,
}) => {
  const [activeGroup, setActiveGroup] = useState<DomainGroup>('all');
  const filtered = activeGroup === 'all' ? CS_DOMAINS : CS_DOMAINS.filter((d) => d.group === activeGroup);

  return (
    <div className="monix-aurora-canvas text-[#F0F6FC] min-h-screen pb-24">
      <div className="relative pt-16 sm:pt-24 pb-10 sm:pb-14">
        <ScrollReveal direction="up" className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <span className="aurora-pill inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Computer Science &amp; Software Domains</span>
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Any Software Domain. <span className="aurora-text">College to Enterprise.</span>
          </h1>

          <p className="text-sm sm:text-lg text-slate-300/85 max-w-2xl mx-auto leading-relaxed">
            16+ software-only domains spanning AI, cybersecurity, web, cloud, mobile, and business systems — with full code, report, and viva mentorship.
          </p>

          <div className="pt-3 flex flex-wrap items-center justify-center gap-2">
            {GROUPS.map((g) => (
              <button
                key={g.id}
                onClick={() => setActiveGroup(g.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeGroup === g.id
                    ? 'aurora-btn-primary'
                    : 'bg-[#080D1C]/80 text-slate-300 border border-white/10 hover:text-white hover:border-cyan-400/35'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </ScrollReveal>
      </div>

      {/* Domains Catalog */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((domain) => {
            const Icon = domain.icon;
            return (
              <StaggerItem key={domain.title}>
                <div
                  onClick={() => onOpenInquiryWithProject(domain.title)}
                  className="group aurora-card aurora-border-glow rounded-3xl overflow-hidden flex flex-col justify-between cursor-pointer h-full"
                >
                  {domain.image ? (
                    <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#03050A]">
                      <img
                        src={domain.image}
                        alt={domain.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060B18] via-[#060B18]/15 to-transparent" />
                      <span className="aurora-pill backdrop-blur-md absolute top-3.5 right-3.5 text-[11px] font-semibold px-3 py-1 rounded-full">
                        {domain.groupLabel}
                      </span>
                    </div>
                  ) : (
                    <div className="px-6 pt-6 pb-1 flex items-center justify-between">
                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-400/15 to-indigo-500/15 border border-white/10 flex items-center justify-center text-[#00F2FE] group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="aurora-pill text-[11px] font-semibold px-3 py-1 rounded-full">
                        {domain.groupLabel}
                      </span>
                    </div>
                  )}

                  <div className="p-6 pt-4 flex flex-col flex-grow justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-cyan-200 transition-colors">
                        {domain.title}
                      </h3>
                      <p className="text-sm text-slate-300/80 mt-2 leading-relaxed">
                        {domain.desc}
                      </p>
                      <p className="text-xs text-cyan-200/75 mt-3">
                        <strong className="text-slate-300">Ideas:</strong> {domain.examples}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-semibold text-cyan-200 group-hover:text-white transition-colors">
                      <span>Request topics &amp; quote</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>

      {/* Included Package */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
        <ScrollReveal direction="scale">
          <div className="p-7 sm:p-9 rounded-3xl aurora-card aurora-border-glow">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-6 text-center flex items-center justify-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#00F2FE]" />
              <span>Included with Every Project</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {DELIVERABLES.map((item) => (
                <div key={item.title} className="p-4 rounded-2xl bg-[#03050A]/50 border border-white/[0.06]">
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <CheckCircle2 className="w-4 h-4 text-[#00F2FE] shrink-0" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 pl-6">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default ProjectsPage;
