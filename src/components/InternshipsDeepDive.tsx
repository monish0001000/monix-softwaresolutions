import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  Award,
  Cpu,
  Clock,
  ArrowRight,
  BookOpen,
  Code2,
  Cloud,
  CheckCircle2,
  X,
  Copy,
  Sparkles,
  QrCode,
  Mail,
  Send,
  AlertTriangle,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Language } from '../types';
import { dispatchInquiry, DispatchResult } from '../config/contact';
import { ScrollReveal, StaggerGrid, StaggerItem } from './ScrollReveal';

export interface InternshipsDeepDiveProps {
  lang?: Language;
  onOpenInquiryWithProgram?: (programName: string) => void;
  onSelectCategoryDetail?: (catTitle: string, serviceType: 'internship') => void;
}

export interface DeepDiveTrack {
  id: string;
  title: string;
  badge: string;
  badgeCategory: string;
  accentColor: 'cyan' | 'emerald' | 'indigo' | 'amber';
  shortDesc: string;
  labEnvironment: string;
  stack: string[];
  capstoneProject: string;
  capstoneOutcome: string;
  metrics: {
    projectsBuilt: string;
    avgCompletionRate: string;
    hireRate: string;
  };
  curriculum: {
    durationDays5: {
      title: string;
      hours: string;
      modules: { day: string; title: string; desc: string }[];
      deliverable: string;
    };
    durationDays15: {
      title: string;
      hours: string;
      modules: { day: string; title: string; desc: string }[];
      deliverable: string;
    };
    durationDays30: {
      title: string;
      hours: string;
      modules: { day: string; title: string; desc: string }[];
      deliverable: string;
    };
  };
}

export const MODULAR_TRACKS: DeepDiveTrack[] = [
  {
    id: 'generative-ai-llms',
    title: 'Generative AI & LLM Agents',
    badge: 'Flagship Track',
    badgeCategory: 'Artificial Intelligence',
    accentColor: 'cyan',
    shortDesc: 'Build real AI chatbots, document search (RAG), and autonomous agents using Gemini, Python, and modern APIs.',
    labEnvironment: 'Live AI API Sandbox & Cloud Labs',
    stack: ['Gemini API', 'LangChain', 'Python', 'FastAPI', 'Vector RAG', 'Next.js'],
    capstoneProject: 'Custom AI Assistant with Document Search & Live Deployment',
    capstoneOutcome: 'Live deployed AI app on your GitHub and public portfolio URL.',
    metrics: { projectsBuilt: '3 Live Apps', avgCompletionRate: '99%', hireRate: '88% Placed' },
    curriculum: {
      durationDays5: {
        title: '5-Day GenAI Fast-Track',
        hours: '15 Hours Live',
        modules: [
          { day: 'Day 1', title: 'Prompt Engineering Basics', desc: 'System instructions, structured output & real-world use cases.' },
          { day: 'Day 2', title: 'Embeddings & Search', desc: 'How AI understands and searches documents quickly.' },
          { day: 'Day 3', title: 'First RAG Chatbot', desc: 'Connect PDFs and company docs to Gemini API.' },
          { day: 'Day 4', title: 'Tool & Function Calling', desc: 'Let AI safely trigger real APIs and actions.' },
          { day: 'Day 5', title: 'Deploy & MSME Certificate', desc: 'Ship your app live and receive your verified certificate.' },
        ],
        deliverable: 'Working RAG chatbot + live link + MSME certificate.',
      },
      durationDays15: {
        title: '15-Day AI & RAG Bootcamp',
        hours: '45 Hours Live',
        modules: [
          { day: 'Phase 1', title: 'Structured AI Workflows', desc: 'Streaming UI, JSON schemas & multi-turn memory.' },
          { day: 'Phase 2', title: 'Vector Search & Hybrid RAG', desc: 'Fast document chunking, Pinecone/pgvector & ranking.' },
          { day: 'Phase 3', title: 'AI Agent Pipelines', desc: 'Multi-step reasoning, human approvals & error recovery.' },
          { day: 'Capstone', title: 'Live AI SaaS Launch', desc: 'Frontend + FastAPI backend deployed live to the cloud.' },
        ],
        deliverable: '2 deployed AI apps + GitHub repo + MSME certificate.',
      },
      durationDays30: {
        title: '30-Day AI Engineer Master Track',
        hours: '90 Hours + 1-on-1',
        modules: [
          { day: 'Week 1', title: 'Core GenAI Engineering', desc: 'Model routing, latency tuning & cost control.' },
          { day: 'Week 2', title: 'Production Vector RAG', desc: 'Multi-document search, citations & evaluation.' },
          { day: 'Week 3', title: 'Autonomous Agent Systems', desc: 'Tool chains, sandboxes & automated testing.' },
          { day: 'Week 4', title: 'Launch, LOR & Mock Interviews', desc: 'Live portfolio launch, LOR & technical review.' },
        ],
        deliverable: 'Production AI portfolio + LOR + MSME certificate.',
      },
    },
  },
  {
    id: 'cybersecurity-soc',
    title: 'Cybersecurity & Ethical Hacking',
    badge: 'Hands-On Labs',
    badgeCategory: 'Security Operations',
    accentColor: 'emerald',
    shortDesc: 'Practice web vulnerability testing, OWASP Top 10 defense, and live security monitoring in safe sandbox labs.',
    labEnvironment: 'Isolated Kali & Virtual SOC Sandboxes',
    stack: ['Kali Linux', 'Burp Suite', 'OWASP Top 10', 'Wireshark', 'Nmap', 'Python'],
    capstoneProject: 'Full Web App Security Audit & Hardening Report',
    capstoneOutcome: 'Professional penetration-test report ready for interviews.',
    metrics: { projectsBuilt: '4 Security Labs', avgCompletionRate: '98%', hireRate: '86% Placed' },
    curriculum: {
      durationDays5: {
        title: '5-Day Security Sprint',
        hours: '15 Hours Live',
        modules: [
          { day: 'Day 1', title: 'Recon & Network Basics', desc: 'Safe scanning, ports & firewall essentials.' },
          { day: 'Day 2', title: 'OWASP Top 10 Overview', desc: 'Understand real-world web vulnerabilities.' },
          { day: 'Day 3', title: 'HTTP & Auth Testing', desc: 'Intercept requests and inspect sessions with Burp.' },
          { day: 'Day 4', title: 'Fixes & Hardening', desc: 'Prevent SQL injection, XSS & CSRF properly.' },
          { day: 'Day 5', title: 'Report & Certificate', desc: 'Submit findings and earn your MSME certificate.' },
        ],
        deliverable: 'Security audit summary + MSME certificate.',
      },
      durationDays15: {
        title: '15-Day Ethical Hacking Track',
        hours: '45 Hours Live',
        modules: [
          { day: 'Phase 1', title: 'Network Analysis', desc: 'Packet inspection & TLS checks with Wireshark.' },
          { day: 'Phase 2', title: 'Web & API Auditing', desc: 'OAuth flaws, SSRF & API security testing.' },
          { day: 'Phase 3', title: 'SOC Monitoring', desc: 'Log analysis, threat alerts & incident triage.' },
          { day: 'Capstone', title: 'Red Team Assessment', desc: 'Audit a practice app and write fixes.' },
        ],
        deliverable: 'Full audit report + lab portfolio + MSME cert.',
      },
      durationDays30: {
        title: '30-Day Cyber Defense Master Track',
        hours: '90 Hours + 1-on-1',
        modules: [
          { day: 'Week 1', title: 'Offensive Fundamentals', desc: 'Enumeration, Linux security & scripting.' },
          { day: 'Week 2', title: 'API & Cloud Security', desc: 'Zero-trust auth, secrets & IAM hardening.' },
          { day: 'Week 3', title: 'SIEM & Threat Hunting', desc: 'Live detection dashboards & playbooks.' },
          { day: 'Week 4', title: 'Defense Review & LOR', desc: 'Portfolio defense, mock interviews & LOR.' },
        ],
        deliverable: 'Enterprise audit portfolio + LOR + MSME cert.',
      },
    },
  },
  {
    id: 'full-stack-web',
    title: 'Full-Stack Web Engineering',
    badge: 'Most Popular',
    badgeCategory: 'Web Development',
    accentColor: 'indigo',
    shortDesc: 'Master React, Next.js, TypeScript, APIs, and databases by shipping responsive web apps from scratch.',
    labEnvironment: 'Modern Git, Vercel & Cloud DB Workflow',
    stack: ['React 19', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    capstoneProject: 'Full-Stack E-Commerce or SaaS Portal Deployed Live',
    capstoneOutcome: 'Production-deployed web app with auth, database & clean UI.',
    metrics: { projectsBuilt: '3 Live Sites', avgCompletionRate: '99%', hireRate: '92% Placed' },
    curriculum: {
      durationDays5: {
        title: '5-Day React Sprint',
        hours: '15 Hours Live',
        modules: [
          { day: 'Day 1', title: 'Modern UI & Tailwind', desc: 'Responsive layouts for mobile and desktop.' },
          { day: 'Day 2', title: 'React Components & State', desc: 'Reusable UI cards, forms & modals.' },
          { day: 'Day 3', title: 'APIs & Live Data', desc: 'Fetch real data with loading and error states.' },
          { day: 'Day 4', title: 'Polish & Animations', desc: 'Smooth transitions and performance basics.' },
          { day: 'Day 5', title: 'Live Deploy & Cert', desc: 'Publish online and earn your MSME certificate.' },
        ],
        deliverable: 'Live responsive web app + MSME certificate.',
      },
      durationDays15: {
        title: '15-Day Full-Stack Bootcamp',
        hours: '45 Hours Live',
        modules: [
          { day: 'Phase 1', title: 'TypeScript & React', desc: 'Clean state management & form validation.' },
          { day: 'Phase 2', title: 'REST APIs & Database', desc: 'Node.js backend with auth & SQL storage.' },
          { day: 'Phase 3', title: 'Payments & Dashboards', desc: 'Admin CRUD panels & responsive UX.' },
          { day: 'Capstone', title: 'Production Launch', desc: 'Git PR workflow, SEO & cloud deployment.' },
        ],
        deliverable: 'Full-stack web app + GitHub + MSME certificate.',
      },
      durationDays30: {
        title: '30-Day Full-Stack Master Track',
        hours: '90 Hours + 1-on-1',
        modules: [
          { day: 'Week 1', title: 'Design Systems & Next.js', desc: 'SSR, routing & accessibility best practices.' },
          { day: 'Week 2', title: 'Scalable Backend APIs', desc: 'Auth, RBAC, caching & database indexing.' },
          { day: 'Week 3', title: 'Testing & Performance', desc: 'Lighthouse 95+, CI/CD & bug-free releases.' },
          { day: 'Week 4', title: 'Portfolio & Interviews', desc: 'Code reviews, resume polish & LOR.' },
        ],
        deliverable: 'SaaS portfolio app + LOR + MSME certificate.',
      },
    },
  },
  {
    id: 'cloud-devops',
    title: 'Cloud, Docker & DevOps',
    badge: 'Industry Ready',
    badgeCategory: 'Cloud Infrastructure',
    accentColor: 'amber',
    shortDesc: 'Learn Linux, Docker, CI/CD pipelines, and real cloud deployments used by modern engineering teams.',
    labEnvironment: 'Live Docker, GitHub Actions & Cloud Pods',
    stack: ['Docker', 'GitHub Actions', 'Linux', 'AWS / GCP', 'CI/CD', 'Monitoring'],
    capstoneProject: 'Automated CI/CD Pipeline Deploying a Containerized App',
    capstoneOutcome: 'Repeatable cloud deployment pipeline with live health checks.',
    metrics: { projectsBuilt: '5 Pipelines', avgCompletionRate: '98%', hireRate: '90% Placed' },
    curriculum: {
      durationDays5: {
        title: '5-Day Cloud Fast-Track',
        hours: '15 Hours Live',
        modules: [
          { day: 'Day 1', title: 'Linux & Cloud Basics', desc: 'SSH, networking, permissions & server setup.' },
          { day: 'Day 2', title: 'Docker Containers', desc: 'Write clean Dockerfiles and run containers.' },
          { day: 'Day 3', title: 'GitHub Actions CI', desc: 'Automate builds & checks on every push.' },
          { day: 'Day 4', title: 'Live Cloud Deploy', desc: 'Ship with HTTPS & environment variables.' },
          { day: 'Day 5', title: 'Logs & Certificate', desc: 'Health checks, uptime & MSME certificate.' },
        ],
        deliverable: 'Dockerized cloud app + CI workflow + MSME cert.',
      },
      durationDays15: {
        title: '15-Day DevOps Bootcamp',
        hours: '45 Hours Live',
        modules: [
          { day: 'Phase 1', title: 'Infrastructure Basics', desc: 'Declarative cloud setup & security groups.' },
          { day: 'Phase 2', title: 'Kubernetes Fundamentals', desc: 'Pods, services, scaling & zero-downtime updates.' },
          { day: 'Phase 3', title: 'CI/CD Automation', desc: 'Automated tests, builds & staged rollouts.' },
          { day: 'Capstone', title: 'Production Rollout', desc: 'End-to-end automated pipeline with monitoring.' },
        ],
        deliverable: 'CI/CD repo + cloud app + MSME certificate.',
      },
      durationDays30: {
        title: '30-Day Cloud Engineer Master Track',
        hours: '90 Hours + 1-on-1',
        modules: [
          { day: 'Week 1', title: 'Linux & Networking', desc: 'DNS, TLS, reverse proxies & load balancing.' },
          { day: 'Week 2', title: 'Kubernetes Hardening', desc: 'Secrets, RBAC & autoscaling strategies.' },
          { day: 'Week 3', title: 'Observability & Alerts', desc: 'Metrics, dashboards & incident response.' },
          { day: 'Week 4', title: 'Capstone & LOR', desc: 'Architecture walkthrough, mock interviews & LOR.' },
        ],
        deliverable: 'Cloud SRE portfolio + LOR + MSME certificate.',
      },
    },
  },
];

const getTrackIcon = (id: string) => {
  if (id === 'generative-ai-llms') return Cpu;
  if (id === 'cybersecurity-soc') return ShieldCheck;
  if (id === 'full-stack-web') return Code2;
  return Cloud;
};

const getTrackGlow = (color: DeepDiveTrack['accentColor']) => {
  switch (color) {
    case 'emerald':
      return 'from-emerald-400/18 via-cyan-500/8 to-transparent';
    case 'indigo':
      return 'from-indigo-400/20 via-blue-500/8 to-transparent';
    case 'amber':
      return 'from-sky-400/18 via-indigo-500/10 to-transparent';
    default:
      return 'from-cyan-400/20 via-blue-500/8 to-transparent';
  }
};

const getTrackImage = (id: string) => {
  if (id === 'generative-ai-llms') return '/assets/catalog/ai-rag.webp';
  if (id === 'cybersecurity-soc') return '/assets/portfolio/sentinel-soc.webp';
  if (id === 'full-stack-web') return '/assets/intern-fullstack.webp';
  return '/assets/service-cloud.webp';
};

export const InternshipsDeepDive: React.FC<InternshipsDeepDiveProps> = () => {
  const [selectedTrack, setSelectedTrack] = useState<DeepDiveTrack | null>(null);
  const [isSyllabusOpen, setIsSyllabusOpen] = useState(false);
  const [isMSMEModalOpen, setIsMSMEModalOpen] = useState(false);
  const [selectedDurationTab, setSelectedDurationTab] = useState<5 | 15 | 30>(15);

  const [isFastApplyOpen, setIsFastApplyOpen] = useState(false);
  const [applyTrack, setApplyTrack] = useState<DeepDiveTrack>(MODULAR_TRACKS[0]);
  const [applyForm, setApplyForm] = useState({
    name: '',
    email: '',
    phone: '',
    collegeOrOrg: '',
    duration: '15 Days Track',
  });
  const [applyStatus, setApplyStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [applyTicket, setApplyTicket] = useState('');
  const [applyDispatch, setApplyDispatch] = useState<DispatchResult | null>(null);
  const [copiedTicket, setCopiedTicket] = useState(false);

  const handleOpenSyllabus = (track: DeepDiveTrack) => {
    setSelectedTrack(track);
    setSelectedDurationTab(15);
    setIsSyllabusOpen(true);
  };

  const handleOpenFastApply = (track: DeepDiveTrack) => {
    setApplyTrack(track);
    setApplyStatus('idle');
    setApplyDispatch(null);
    setIsFastApplyOpen(true);
  };

  const handleFastApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyForm.name.trim() || !applyForm.email.trim() || !applyForm.phone.trim()) return;

    setApplyStatus('submitting');
    const newTicket = `MNX-INT-${Math.floor(100000 + Math.random() * 900000)}`;
    setApplyTicket(newTicket);

    const res = await dispatchInquiry({
      ticketId: newTicket,
      name: applyForm.name.trim(),
      email: applyForm.email.trim(),
      phone: applyForm.phone.trim(),
      company: applyForm.collegeOrOrg.trim() || 'Not specified',
      category: 'AI Internship',
      budget: applyForm.duration,
      message: `Track: ${applyTrack.title} (${applyForm.duration}). College/Org: ${applyForm.collegeOrOrg || 'N/A'}.`,
      source: 'AI Internships Page',
    });

    setApplyDispatch(res);

    try {
      confetti({
        particleCount: 45,
        spread: 65,
        origin: { y: 0.6 },
        colors: ['#00F2FE', '#4F7CFF', '#6366F1', '#F0F6FC'],
      });
    } catch {}

    setApplyStatus('success');
  };

  const getActiveCurriculum = (track: DeepDiveTrack) => {
    if (selectedDurationTab === 5) return track.curriculum.durationDays5;
    if (selectedDurationTab === 30) return track.curriculum.durationDays30;
    return track.curriculum.durationDays15;
  };

  return (
    <section className="text-[#F0F6FC] relative overflow-hidden pt-10 sm:pt-16 lg:pt-20 pb-20 sm:pb-24">
      <div className="relative z-10 max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8">
        {/* Clean Aurora Hero */}
        <ScrollReveal direction="up" className="text-center max-w-3xl mx-auto mb-8 sm:mb-14 space-y-3.5 sm:space-y-5">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => setIsMSMEModalOpen(true)}
              className="aurora-pill inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold cursor-pointer hover:brightness-110 transition-all"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Govt. MSME Verified Internships</span>
            </button>
          </div>

          <h1 className="text-[clamp(1.6rem,6vw,3.35rem)] font-extrabold text-white tracking-tight leading-[1.12]">
            Learn AI &amp; Software by <span className="aurora-text">Building Real Products.</span>
          </h1>

          <p className="text-xs sm:text-lg text-slate-300/85 max-w-2xl mx-auto leading-relaxed">
            5, 15, and 30-day live mentorship programs with deployed projects and QR-verified MSME certificates.
          </p>

          <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3">
            <button
              onClick={() => handleOpenFastApply(MODULAR_TRACKS[0])}
              className="aurora-btn-primary w-full max-w-[280px] sm:max-w-none sm:w-auto px-7 py-3 sm:py-3.5 rounded-full font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Apply for Next Batch</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('internship-tracks');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full max-w-[280px] sm:max-w-none sm:w-auto px-7 py-3 sm:py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <BookOpen className="w-4 h-4 text-[#00F2FE]" />
              <span>Explore Tracks</span>
            </button>
          </div>
        </ScrollReveal>

        {/* Clean Minimal Stat Strip */}
        <ScrollReveal direction="scale" className="mb-10 sm:mb-16">
          <div className="aurora-card aurora-border-glow rounded-2xl sm:rounded-3xl p-4 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-center">
            <div>
              <p className="text-xl sm:text-3xl font-extrabold aurora-text">1,420+</p>
              <p className="text-[11px] sm:text-sm text-slate-300 mt-0.5 sm:mt-1">Students Certified</p>
            </div>
            <div>
              <p className="text-xl sm:text-3xl font-extrabold aurora-text">5 / 15 / 30</p>
              <p className="text-[11px] sm:text-sm text-slate-300 mt-0.5 sm:mt-1">Flexible Day Tracks</p>
            </div>
            <div>
              <p className="text-xl sm:text-3xl font-extrabold aurora-text">100%</p>
              <p className="text-[11px] sm:text-sm text-slate-300 mt-0.5 sm:mt-1">Hands-On Live Builds</p>
            </div>
            <div>
              <p className="text-xl sm:text-3xl font-extrabold aurora-text">QR Seal</p>
              <p className="text-[11px] sm:text-sm text-slate-300 mt-0.5 sm:mt-1">Verified MSME Cert</p>
            </div>
          </div>
        </ScrollReveal>

        {/* 4 Clean Track Cards */}
        <div id="internship-tracks" className="mb-8 sm:mb-12">
          <ScrollReveal direction="up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 mb-6 sm:mb-10">
            <div>
              <p className="text-[11px] sm:text-xs font-semibold text-[#00F2FE] tracking-widest uppercase mb-1.5 sm:mb-2">
                Choose Your Track
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
                Live Engineering <span className="aurora-text">Programs</span>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-300/80 max-w-md">
              Tap any track to inspect the full day-by-day syllabus or apply in 30 seconds.
            </p>
          </ScrollReveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-6">
            {MODULAR_TRACKS.map((track) => {
              const trackImg = getTrackImage(track.id);
              return (
                <StaggerItem key={track.id}>
                  <div className="aurora-card aurora-border-glow relative rounded-2xl sm:rounded-3xl flex flex-col justify-between overflow-hidden h-full group">
                    {/* Edge-to-edge Visual Header */}
                    <div className="relative w-full aspect-[16/8] sm:aspect-[16/9] overflow-hidden bg-[#03050A]">
                      <img
                        src={trackImg}
                        alt={track.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060B18] via-[#060B18]/15 to-transparent" />
                      <span className="aurora-pill backdrop-blur-md absolute top-2.5 right-2.5 sm:top-4 sm:right-4 text-[9.5px] sm:text-[11px] font-semibold px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full">
                        {track.badge}
                      </span>
                    </div>

                    <div className="relative z-10 p-4 sm:p-6 lg:p-7 pt-2.5 sm:pt-4 flex flex-col flex-grow justify-between">
                      <div>
                        <p className="text-[10.5px] sm:text-xs font-medium text-cyan-300/85 mb-0.5 sm:mb-1">
                          {track.badgeCategory} &middot; {track.metrics.projectsBuilt}
                        </p>
                        <h3 className="text-base sm:text-xl lg:text-2xl font-bold text-white tracking-tight group-hover:text-cyan-200 transition-colors leading-snug">
                          {track.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-300/85 leading-snug sm:leading-relaxed mt-1.5 sm:mt-2 line-clamp-2 sm:line-clamp-none">
                          {track.shortDesc}
                        </p>
                      </div>

                      <div className="mt-4 pt-3.5 sm:mt-6 sm:pt-5 border-t border-white/[0.06] flex flex-row gap-2 sm:gap-3">
                        <button
                          onClick={() => handleOpenSyllabus(track)}
                          className="flex-1 py-2 sm:py-2.5 px-3 sm:px-4 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-[11px] sm:text-sm font-semibold text-white transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                        >
                          <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00F2FE] shrink-0" />
                          <span>Syllabus</span>
                        </button>
                        <button
                          onClick={() => handleOpenFastApply(track)}
                          className="aurora-btn-primary flex-1 py-2 sm:py-2.5 px-3 sm:px-4 rounded-full text-[11px] sm:text-sm font-bold cursor-pointer inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                        >
                          <span>Apply Now</span>
                          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                        </button>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>

        {/* Clean Verification Trust Card */}
        <ScrollReveal direction="up" className="mt-10 sm:mt-16">
          <div className="aurora-card aurora-border-glow rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300 shrink-0">
                <QrCode className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white">Verified MSME Credentials</h3>
                <p className="text-xs sm:text-sm text-slate-300/80 mt-1 max-w-xl">
                  Every intern receives a Govt. MSME registered certificate with QR verification accepted by universities and recruiters.
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsMSMEModalOpen(true)}
              className="w-full sm:w-auto shrink-0 px-6 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/12 text-xs sm:text-sm font-semibold text-white transition-all cursor-pointer"
            >
              View Credentials
            </button>
          </div>
        </ScrollReveal>
      </div>

      {/* SYLLABUS MODAL */}
      <AnimatePresence>
        {isSyllabusOpen && selectedTrack && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSyllabusOpen(false)}
              className="fixed inset-0 bg-[#03050A]/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-2xl sm:rounded-3xl aurora-card aurora-border-glow p-5 sm:p-8"
            >
              <button
                onClick={() => setIsSyllabusOpen(false)}
                aria-label="Close syllabus"
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.14] flex items-center justify-center text-slate-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="aurora-pill text-[11px] font-semibold px-3 py-1 rounded-full inline-block mb-3">
                {selectedTrack.badgeCategory}
              </span>
              <h3 className="text-2xl font-bold text-white pr-8">{selectedTrack.title}</h3>
              <p className="text-sm text-slate-300/80 mt-1.5">{selectedTrack.shortDesc}</p>

              {/* Duration Tabs */}
              <div className="mt-6 inline-flex gap-1.5 p-1 rounded-full bg-[#03050A]/80 border border-white/10">
                {([5, 15, 30] as const).map((d) => (
                  <button
                    key={d}
                    onClick={() => setSelectedDurationTab(d)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                      selectedDurationTab === d ? 'aurora-btn-primary' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {d} Days
                  </button>
                ))}
              </div>

              {(() => {
                const cur = getActiveCurriculum(selectedTrack);
                return (
                  <div className="mt-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-cyan-200">
                      <span className="font-semibold text-sm text-white">{cur.title}</span>
                      <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{cur.hours}</span>
                    </div>

                    <div className="space-y-2.5">
                      {cur.modules.map((m) => (
                        <div key={m.day} className="p-4 rounded-2xl bg-[#03050A]/60 border border-white/[0.07]">
                          <div className="flex items-center gap-2.5 mb-1">
                            <span className="text-[11px] font-bold text-[#00F2FE]">{m.day}</span>
                            <h4 className="text-sm font-semibold text-white">{m.title}</h4>
                          </div>
                          <p className="text-xs text-slate-300/80">{m.desc}</p>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-400/25 text-xs text-emerald-200 flex items-start gap-2">
                      <Award className="w-4 h-4 shrink-0 mt-0.5 text-emerald-300" />
                      <span><strong>Outcome:</strong> {cur.deliverable}</span>
                    </div>
                  </div>
                );
              })()}

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setIsSyllabusOpen(false)}
                  className="px-5 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-xs font-semibold text-slate-200 cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const tr = selectedTrack;
                    setIsSyllabusOpen(false);
                    setApplyForm((prev) => ({ ...prev, duration: `${selectedDurationTab} Days Track` }));
                    handleOpenFastApply(tr);
                  }}
                  className="aurora-btn-primary px-6 py-2.5 rounded-full text-xs font-bold cursor-pointer inline-flex items-center gap-1.5"
                >
                  <span>Apply for {selectedDurationTab}-Day Track</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FAST APPLY MODAL */}
      <AnimatePresence>
        {isFastApplyOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFastApplyOpen(false)}
              className="fixed inset-0 bg-[#03050A]/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-2xl sm:rounded-3xl aurora-card aurora-border-glow p-5 sm:p-8"
            >
              <button
                onClick={() => setIsFastApplyOpen(false)}
                aria-label="Close application form"
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.14] flex items-center justify-center text-slate-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {applyStatus === 'success' ? (
                <div className="py-4 text-center space-y-5">
                  <div className="w-14 h-14 rounded-2xl bg-cyan-400/15 border border-[#00F2FE]/35 flex items-center justify-center text-[#00F2FE] mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Application Received!</h3>
                    <p className="text-sm text-slate-300/80 mt-1.5">
                      We&apos;ll reach out to <strong className="text-white">{applyForm.email}</strong> with your batch schedule.
                    </p>
                  </div>

                  {applyDispatch && !applyDispatch.telegramSent && (
                    <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-200 text-xs flex items-start gap-2 text-left">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" />
                      <span>Instant Telegram alert is offline right now — click Email Directly below to confirm instantly.</span>
                    </div>
                  )}

                  <div className="p-3.5 rounded-2xl bg-[#03050A]/70 border border-white/10 flex items-center justify-between font-mono text-sm">
                    <span className="text-white font-bold">{applyTicket}</span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(applyTicket);
                        setCopiedTicket(true);
                        setTimeout(() => setCopiedTicket(false), 2000);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-white/10 text-xs text-cyan-200 cursor-pointer inline-flex items-center gap-1"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{copiedTicket ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href={`mailto:monixsoftwaresolutions@gmail.com?subject=${encodeURIComponent(`Internship ${applyTicket} — ${applyTrack.title}`)}&body=${encodeURIComponent(`Name: ${applyForm.name}\nEmail: ${applyForm.email}\nPhone: ${applyForm.phone}\nDuration: ${applyForm.duration}\nCollege: ${applyForm.collegeOrOrg}`)}`}
                      className="aurora-btn-primary px-6 py-2.5 rounded-full text-xs font-bold inline-flex items-center justify-center gap-2"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Email Directly</span>
                    </a>
                    <button
                      onClick={() => setIsFastApplyOpen(false)}
                      className="px-6 py-2.5 rounded-full bg-white/10 text-xs font-semibold text-white cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFastApplySubmit} className="space-y-4">
                  <div className="pr-8">
                    <span className="aurora-pill text-[11px] font-semibold px-3 py-1 rounded-full inline-flex items-center gap-1.5 mb-2">
                      <Sparkles className="w-3 h-3" />
                      <span>Fast Application</span>
                    </span>
                    <h3 className="text-xl font-bold text-white">{applyTrack.title}</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      required
                      type="text"
                      placeholder="Full Name"
                      value={applyForm.name}
                      onChange={(e) => setApplyForm({ ...applyForm, name: e.target.value })}
                      className="px-4 py-3 rounded-xl bg-[#03050A]/75 border border-white/10 text-base sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00F2FE]/60"
                    />
                    <input
                      required
                      type="tel"
                      placeholder="Phone / WhatsApp"
                      value={applyForm.phone}
                      onChange={(e) => setApplyForm({ ...applyForm, phone: e.target.value })}
                      className="px-4 py-3 rounded-xl bg-[#03050A]/75 border border-white/10 text-base sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00F2FE]/60"
                    />
                  </div>
                  <input
                    required
                    type="email"
                    placeholder="Email Address"
                    value={applyForm.email}
                    onChange={(e) => setApplyForm({ ...applyForm, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#03050A]/75 border border-white/10 text-base sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00F2FE]/60"
                  />
                  <input
                    type="text"
                    placeholder="College / Organization (optional)"
                    value={applyForm.collegeOrOrg}
                    onChange={(e) => setApplyForm({ ...applyForm, collegeOrOrg: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#03050A]/75 border border-white/10 text-base sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00F2FE]/60"
                  />
                  <select
                    value={applyForm.duration}
                    onChange={(e) => setApplyForm({ ...applyForm, duration: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#03050A]/90 border border-white/10 text-base sm:text-sm text-white focus:outline-none focus:border-[#00F2FE]/60"
                  >
                    <option value="5 Days Track">5-Day Fast-Track</option>
                    <option value="15 Days Track">15-Day Bootcamp (Popular)</option>
                    <option value="30 Days Track">30-Day Master Track + LOR</option>
                  </select>

                  <button
                    type="submit"
                    disabled={applyStatus === 'submitting'}
                    className="aurora-btn-primary w-full py-3.5 rounded-full font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{applyStatus === 'submitting' ? 'Submitting...' : 'Submit Application'}</span>
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MSME VERIFICATION MODAL */}
      <AnimatePresence>
        {isMSMEModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMSMEModalOpen(false)}
              className="fixed inset-0 bg-[#03050A]/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 w-full max-w-md rounded-3xl aurora-card aurora-border-glow p-7 text-center space-y-5"
            >
              <button
                onClick={() => setIsMSMEModalOpen(false)}
                aria-label="Close modal"
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/[0.06] flex items-center justify-center text-slate-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300 mx-auto">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Govt. of India MSME Registered</h3>
                <p className="text-sm text-slate-300/80 mt-1.5">
                  MONIX Software Solutions is registered under the Ministry of MSME (UDYAM). All internship certificates carry a unique verifiable ID &amp; QR seal.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#03050A]/70 border border-white/10 font-mono text-xs text-emerald-300">
                Reg: UDYAM-TN-02-0198421
              </div>
              <button
                onClick={() => setIsMSMEModalOpen(false)}
                className="aurora-btn-primary w-full py-2.5 rounded-full text-xs font-bold cursor-pointer"
              >
                Got it
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default InternshipsDeepDive;
