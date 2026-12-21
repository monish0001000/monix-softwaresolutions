import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, RotateCcw, ArrowRight } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { Language } from '../types';

interface FloatingAURAButtonProps {
  lang?: Language;
  onOpenInquiry?: (service?: string) => void;
}

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time: string;
  ctaLabel?: string;
  ctaService?: string;
}

const SYSTEM_KNOWLEDGE = `
MONIX Software Solutions — Govt. of India MSME Registered software & AI studio in Tiruvannamalai, Tamil Nadu.
Founded by Monish (B.E. CSE — Cybersecurity, Arunai Engineering College 2023–2027). Portfolio: https://monishsrmportfolio.vercel.app

Core Offerings (21 solutions):
- Websites & Design: Business Websites (from ₹4,999), E-Commerce Stores (from ₹9,999), Booking Sites (from ₹6,999), Portfolios (from ₹3,999), UI/UX Design Systems.
- Mobile Apps (Android & iOS): Shopping App, Food & Delivery App, Appointment & Health App, On-Demand/Taxi App, Fitness App (starting ₹7,999).
- PC & Business Software: GST Billing & POS (₹8,999), CRM (₹11,999), Inventory Manager (₹11,999), Hospital ERP (₹19,999), School/College ERP (₹19,999), HR & Payroll (₹12,999).
- AI Systems: Customer Support Chatbots (₹7,999), Private Document Search / RAG, AI Voice & Workflow Agents.
- Cloud & APIs: Custom SaaS Platforms (₹24,999), REST/GraphQL APIs, Razorpay/Stripe/UPI integrations.

Project Domains (16 CS/software-only domains):
AI & ML, GenAI Agents, Document Search/RAG, Voice AI/NLP, Data Science, Cybersecurity/SOC, Phishing Simulator, Full-Stack Web/SaaS, Cloud OS/P2P, UI/UX Portals, Flutter Apps, GPS Delivery Apps, FinTech/Billing, Healthcare/EHR, EdTech/ERP, Smart Retail.
Deliverables: Working code, 50+ page report, viva PPT, IEEE abstract, remote setup & viva Q&A support.

AI Internships (4 tracks — 5, 15, or 30 days):
Generative AI & LLM Agents, Cybersecurity & Ethical Hacking, Full-Stack Web Engineering, Cloud/Docker/DevOps.
Includes live mentorship, deployed capstone project, and QR-verified Govt. MSME certificate (1,420+ certified).

Real Shipped Work:
Sentinel SOC, MONIX Web-OS, Awareness Simulator, Aura AI Assistant, Sangeetha Makeover, Moni-Aari Embroidery.

Timelines & Terms:
Websites launch in 5–10 days. Apps/AI/custom software in 2–4 weeks. 100% client source code & IP ownership. 30 days free post-launch support.

Contact:
Email: monixsoftwaresolutions@gmail.com | Location: Tiruvannamalai, Tamil Nadu, India | Replies within 2 hours.
`;

const STARTER_PROMPTS = [
  'Websites & pricing',
  'PC & business software',
  'AI internships',
  'IEEE project domains',
  'Real shipped work',
];

function getCurrentTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

interface SmartReply {
  text: string;
  ctaLabel?: string;
  ctaService?: string;
}

function getSmartReply(query: string, isTa: boolean): SmartReply {
  const q = query.toLowerCase().trim();

  if (/^(hi|hello|hey|hai|hii|yo|gm|good morning|good evening|vanakkam|வணக்கம்|ஹலோ|macha)\b/.test(q)) {
    return {
      text: isTa
        ? 'வணக்கம்! வெப்சைட், மொபைல் ஆப், பிசினஸ் சாஃப்ட்வேர், AI இன்டர்ன்ஷிப் அல்லது IEEE ப்ராஜெக்ட் — எதைப் பற்றி தெரிந்துகொள்ள விரும்புகிறீர்கள்?'
        : 'Hey there! Ask me anything about our websites, mobile apps, business software, AI systems, internships, or IEEE projects.',
    };
  }

  if (/\b(monish|founder|about|who are you|sentinel|web-os|webos|sangeetha|aari|shipped|past work|real work|built|made)\b|projects.*(built|done|made)|your portfolio/.test(q)) {
    return {
      text: 'MONIX Software Solutions was founded by Monish (B.E. CSE — Cybersecurity, Tiruvannamalai).\n\nReal shipped projects:\n• Sentinel SOC (threat monitoring)\n• MONIX Web-OS (browser cloud OS)\n• Awareness Simulator\n• Aura AI Assistant\n• Sangeetha Makeover & Moni-Aari Embroidery\n\nExplore more at monishsrmportfolio.vercel.app.',
      ctaLabel: 'Work With Us',
      ctaService: 'Website',
    };
  }

  if (/\b(billing|pos|crm|erp|hospital|school|college|inventory|warehouse|payroll|hr|desktop)\b|pc app|pc software|business software/.test(q)) {
    return {
      text: isTa
        ? 'நாம் கஸ்டம் PC & பிசினஸ் சாஃப்ட்வேர் உருவாக்குகிறோம்:\n• GST Billing & POS — ₹8,999+\n• CRM & Customer Manager — ₹11,999+\n• Inventory & Warehouse — ₹11,999+\n• HR, Attendance & Payroll — ₹12,999+\n• Hospital & School ERP — ₹19,999+\n100% சோர்ஸ் கோடு உங்களுக்கே சொந்தம்.'
        : 'We build custom PC & business software tailored to your workflow:\n• GST Billing & POS — from ₹8,999\n• CRM & Customer Manager — from ₹11,999\n• Inventory & Warehouse — from ₹11,999\n• HR, Attendance & Payroll — from ₹12,999\n• Hospital & School ERP — from ₹19,999\nAll include 100% code ownership and post-launch support.',
      ctaLabel: 'Request Software Quote',
      ctaService: 'PC / Business Software',
    };
  }

  if (/intern|syllabus|batch|cert|msme|lor|student|training|course/.test(q)) {
    return {
      text: isTa
        ? 'MONIX AI & Software இன்டர்ன்ஷிப்கள் (5 / 15 / 30 நாட்கள்):\n• Generative AI & LLM Agents\n• Cybersecurity & Ethical Hacking\n• Full-Stack Web Engineering\n• Cloud, Docker & DevOps\n1,420+ மாணவர்கள் சான்றிதழ் பெற்றுள்ளனர். நேரடி மென்டர்ஷிப் + QR-verified MSME சான்றிதழ் வழங்கப்படும்.'
        : 'Our live internships run in 5, 15, or 30-day tracks:\n• Generative AI & LLM Agents\n• Cybersecurity & Ethical Hacking\n• Full-Stack Web Engineering\n• Cloud, Docker & DevOps\nIncludes hands-on builds, live mentorship, and a QR-verified Govt. MSME certificate (1,420+ certified).',
      ctaLabel: 'Apply for Internship',
      ctaService: 'AI Internship',
    };
  }

  if (/ieee|domain|academic|final year|college project|capstone|viva|report|ppt/.test(q)) {
    return {
      text: isTa
        ? '16+ சாஃப்ட்வேர் & CS ப்ராஜெக்ட் டொமைன்கள்:\n• AI/ML, GenAI Agents, RAG & Voice AI\n• Cybersecurity SOC & Phishing Simulator\n• Full-Stack Web, Cloud OS & Flutter Apps\n• FinTech, Healthcare, EdTech & Retail\nமுழு சோர்ஸ் கோடு, 50+ பக்க அறிக்கை, PPT & ரிமோட் செட்டப் அடங்கும்.'
        : 'We offer 16 CS & software-only project domains:\n• AI/ML, GenAI Agents, RAG & Voice AI\n• Cybersecurity SOC & Attack Simulator\n• Full-Stack Web, Cloud OS & Mobile Apps\n• FinTech, Healthcare, EdTech & Retail\nEvery project includes working code, 50+ page report, viva PPT, IEEE abstract, and live remote setup.',
      ctaLabel: 'Get Project Topics',
      ctaService: 'IEEE Project',
    };
  }

  if (/mobile|android|ios|flutter|delivery|taxi|fitness|app/.test(q)) {
    return {
      text: isTa
        ? 'மொபைல் ஆப் சேவைகள் (Android & iOS):\n• Starter / Fitness App — ₹7,999+\n• E-Commerce / Clinic App — ₹14,999+\n• On-Demand / Taxi App — ₹17,999+\n• Food & Delivery GPS App — ₹19,999+\nPlay Store & App Store வெளியீட்டு உதவியும் உண்டு.'
        : 'We build smooth Android & iOS apps:\n• Starter / Fitness App — from ₹7,999\n• E-Commerce & Clinic Apps — from ₹14,999\n• On-Demand & Taxi Apps — from ₹17,999\n• Food & Delivery GPS Apps — from ₹19,999\nWe also handle Play Store & App Store launch setup.',
      ctaLabel: 'Start a Mobile App',
      ctaService: 'Mobile App',
    };
  }

  if (/\b(web|website|websites|site|ecommerce|e-commerce|store|shop|portfolio|booking|ui|ux|design)\b/.test(q)) {
    return {
      text: isTa
        ? 'வெப்சைட் & டிசைன் (5–10 நாட்களில் லான்ச்):\n• Portfolio / Showcase — ₹3,999+\n• Business Website — ₹4,999+\n• Booking / Salon Site — ₹6,999+\n• E-Commerce Store — ₹9,999+\nமொபைல் & லேப்டாப் இரண்டிலும் வேகமாக இயங்கும்.'
        : 'Websites & Design (launched in 5–10 days):\n• Portfolio & Brand Site — from ₹3,999\n• Business Website — from ₹4,999\n• Salon & Booking Site — from ₹6,999\n• E-Commerce Store — from ₹9,999\nMobile-first, SEO-ready, and blazing fast.',
      ctaLabel: 'Get Website Quote',
      ctaService: 'Website',
    };
  }

  if (/\b(chatbot|rag|voice|automation|agent|llm|gemini|ai)\b/.test(q)) {
    return {
      text: isTa
        ? 'AI & ஆட்டோமேஷன் தீர்வுகள்:\n• 24/7 AI Customer Support Chatbot (₹7,999+)\n• Private Document Search / RAG (PDFs & docs)\n• Voice AI & Workflow Automation Agents\nஉங்கள் வணிகத் தேவைகளுக்கு ஏற்ப கஸ்டமாக உருவாக்கப்படும்.'
        : 'Custom AI & automation solutions:\n• 24/7 AI Support Chatbots (from ₹7,999)\n• Private Document Search / RAG for PDFs & docs\n• Voice AI & Workflow Automation Agents\nBuilt specifically around your data and tools.',
      ctaLabel: 'Build an AI System',
      ctaService: 'AI System',
    };
  }

  if (/price|pricing|cost|budget|quote|rate|fee|how much|charge|timeline|time|fast|days/.test(q)) {
    return {
      text: 'Starting ranges:\n• Websites — from ₹4,999 (5–10 days)\n• Mobile Apps — from ₹7,999 (2–4 weeks)\n• PC / Business Software — from ₹8,999\n• AI Chatbots — from ₹7,999\n• Internships — 5, 15, or 30 days\n\nAll projects include 100% source code ownership and 30 days free support.',
      ctaLabel: 'Get Exact Quote',
      ctaService: 'Website',
    };
  }

  if (/contact|email|phone|call|reach|hire|location|address|where|whatsapp/.test(q)) {
    return {
      text: 'You can reach Monish & the MONIX team directly:\n• Email: monixsoftwaresolutions@gmail.com\n• Location: Tiruvannamalai, Tamil Nadu\n• Reply time: usually under 2 hours\n\nTap below to send a quick enquiry!',
      ctaLabel: 'Contact or Enquiry',
      ctaService: 'Website',
    };
  }

  return {
    text: isTa
      ? 'வெப்சைட், மொபைல் ஆப், PC பிசினஸ் சாஃப்ட்வேர் (Billing/CRM/ERP), AI சிஸ்டம், இன்டர்ன்ஷிப் அல்லது IEEE ப்ராஜெக்ட் பற்றி கேட்கலாம் — அல்லது நேரடியாக எங்களுக்கு மெசேஜ் அனுப்புங்கள்!'
      : 'I can help with MONIX websites, mobile apps, PC business software (Billing/CRM/ERP), AI automation, internships, IEEE projects, pricing, or past work. Feel free to ask or send us a quick enquiry!',
    ctaLabel: 'Contact or Enquiry',
    ctaService: 'Website',
  };
}

async function tryGeminiReply(userPrompt: string): Promise<string> {
  try {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) return '';
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction: `You are AURA, the friendly, concise assistant for MONIX Software Solutions.\n${SYSTEM_KNOWLEDGE}\nKeep replies crisp (max 4–6 lines), helpful, plain English, and never robotic. Point users to monixsoftwaresolutions@gmail.com or the Contact or Enquiry button for quotes.`,
      },
    });
    return response?.text?.trim() || '';
  } catch {
    return '';
  }
}

export const FloatingAURAButton: React.FC<FloatingAURAButtonProps> = ({
  lang = 'en',
  onOpenInquiry,
}) => {
  const isTa = lang === 'ta';
  const [isOpen, setIsOpen] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const welcomeMessage = (): Message => ({
    id: 'welcome',
    sender: 'ai',
    text: isTa
      ? 'வணக்கம்! நான் AURA. வெப்சைட், ஆப், சாஃப்ட்வேர், AI இன்டர்ன்ஷிப் அல்லது ப்ராஜெக்ட் பற்றி எது வேண்டுமானாலும் கேளுங்கள்.'
      : 'Hi! I’m AURA. Ask me about websites, apps, custom software, AI internships, or pricing.',
    time: getCurrentTime(),
  });

  const [messages, setMessages] = useState<Message[]>([welcomeMessage()]);

  useEffect(() => {
    if (!isOpen) return;
    const tFocus = setTimeout(() => inputRef.current?.focus(), 260);
    return () => clearTimeout(tFocus);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const el = scrollContainerRef.current;
    if (!el) return;
    const t = setTimeout(() => {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }, 90);
    return () => clearTimeout(t);
  }, [messages, isOpen, isTyping]);

  const handleToggle = () => {
    setBurstKey((k) => k + 1);
    setIsOpen((v) => !v);
  };

  const handleReset = () => {
    setMessages([welcomeMessage()]);
    setInputText('');
  };

  const handleSend = async (customText?: string) => {
    const raw = (customText ?? inputText).trim();
    if (!raw || isTyping) return;

    setInputText('');
    setMessages((prev) => [
      ...prev,
      { id: `${Date.now()}-u`, sender: 'user', text: raw, time: getCurrentTime() },
    ]);
    setIsTyping(true);

    const llmText = await tryGeminiReply(raw);
    const smart = getSmartReply(raw, isTa);

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-a`,
          sender: 'ai',
          text: llmText || smart.text,
          time: getCurrentTime(),
          ctaLabel: smart.ctaLabel,
          ctaService: smart.ctaService,
        },
      ]);
    }, llmText ? 80 : 420);
  };

  const handleCta = (service?: string) => {
    setIsOpen(false);
    if (onOpenInquiry) onOpenInquiry(service || 'Website');
  };

  return (
    <>
      {/* Polar Aurora Borealis Icon-Only Floating Launcher */}
      <div className="fixed bottom-3.5 right-3.5 sm:bottom-6 sm:right-6 z-40">
        {/* Soft breathing aurora glow aura behind orb */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 rounded-full bg-[radial-gradient(circle,rgba(0,242,254,0.42),rgba(79,124,255,0.22)_50%,transparent_75%)] blur-lg aura-glow-breath"
        />

        {/* One-shot click shockwave ripple */}
        {burstKey > 0 && (
          <motion.span
            key={burstKey}
            aria-hidden="true"
            initial={{ scale: 0.9, opacity: 0.85 }}
            animate={{ scale: 1.9, opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#00F2FE]"
          />
        )}

        <motion.button
          type="button"
          onClick={handleToggle}
          whileHover={{ scale: 1.09 }}
          whileTap={{ scale: 0.92 }}
          aria-label={isOpen ? 'Close AURA chat' : 'Open AURA chat'}
          className="relative w-11 h-11 sm:w-14 sm:h-14 rounded-full p-[2px] overflow-hidden cursor-pointer shadow-[0_12px_34px_-8px_rgba(0,0,0,0.9),0_0_24px_-4px_rgba(0,242,254,0.5)]"
        >
          {/* Rotating luminous Aurora conic ring */}
          <span
            aria-hidden="true"
            className="aura-orbit-ring pointer-events-none absolute inset-[-45%] bg-[conic-gradient(from_0deg,#00F2FE,#4F7CFF,#6366F1,#10B981,#00F2FE)]"
          />

          {/* Circular Polar Aurora Borealis Artwork / Close X */}
          <span className="relative flex w-full h-full rounded-full overflow-hidden bg-[#03050A] items-center justify-center">
            <img
              src="/assets/aura-icon.webp"
              alt="AURA"
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-300 ${
                isOpen ? 'scale-125 opacity-35 blur-[2px]' : 'scale-105 opacity-100'
              }`}
            />
            <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/25" />

            <AnimatePresence mode="wait" initial={false}>
              {isOpen && (
                <motion.span
                  key="close-x"
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.2 }}
                  className="relative z-10 text-white drop-shadow-[0_0_10px_rgba(0,242,254,0.9)]"
                >
                  <X className="w-5 h-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </span>
        </motion.button>
      </div>

      {/* Luminous Neon-Glass Aurora Chat Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.84 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26, mass: 0.85 }}
            style={{ transformOrigin: 'bottom right' }}
            role="dialog"
            aria-label="AURA Assistant"
            className="fixed bottom-[68px] right-2.5 sm:bottom-[92px] sm:right-6 z-50 w-[calc(100vw-20px)] sm:w-[392px] h-[min(540px,calc(100dvh-88px))] rounded-[24px] sm:rounded-[28px] p-[1.5px] bg-gradient-to-br from-[#00F2FE]/65 via-[#4F7CFF]/45 to-[#6366F1]/65 shadow-[0_30px_90px_-14px_rgba(0,0,0,0.95),0_0_55px_-14px_rgba(0,242,254,0.42),0_0_40px_-16px_rgba(99,102,241,0.35)]"
          >
            <div className="relative w-full h-full rounded-[26.5px] bg-gradient-to-b from-[#070F22] via-[#040814] to-[#060D20] overflow-hidden flex flex-col font-sans">
              {/* Header with Polar Aurora Northern Lights Backdrop */}
              <div className="relative px-5 py-4 flex items-center justify-between shrink-0 overflow-hidden border-b border-cyan-300/20">
                <img
                  src="/assets/aura-icon.webp"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-35 blur-[2px] scale-110"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#040814]/88 via-[#06122A]/72 to-[#0A0E2C]/88"
                />

                <div className="relative z-10 flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full p-[1.5px] bg-gradient-to-tr from-[#00F2FE] via-[#4F7CFF] to-[#10B981] shadow-[0_0_20px_-2px_rgba(0,242,254,0.65)] shrink-0">
                    <img
                      src="/assets/aura-icon.webp"
                      alt="AURA"
                      className="w-full h-full rounded-full object-cover"
                    />
                    <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-[#040814] shadow-[0_0_10px_#34D399]" />
                  </div>
                  <div>
                    <h3 className="text-[15px] font-extrabold tracking-wide text-[#00F2FE] drop-shadow-[0_0_14px_rgba(0,242,254,0.55)] leading-none">
                      AURA
                    </h3>
                    <p className="text-[11px] text-cyan-100/75 mt-1 leading-none">
                      MONIX Assistant &middot; Ready to help
                    </p>
                  </div>
                </div>

                <div className="relative z-10 flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Restart chat"
                    title="Restart chat"
                    className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-cyan-400/20 border border-white/10 hover:border-cyan-300/40 text-slate-200 hover:text-[#00F2FE] flex items-center justify-center transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close chat"
                    className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-cyan-400/20 border border-white/10 hover:border-cyan-300/40 text-slate-200 hover:text-[#00F2FE] flex items-center justify-center transition-all cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Ambient subtle interior glows */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-24 -left-16 w-48 h-48 rounded-full bg-cyan-400/10 blur-[60px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-20 -right-16 w-48 h-48 rounded-full bg-indigo-500/14 blur-[65px]"
              />

              {/* Messages Container */}
              <div
                ref={scrollContainerRef}
                className="relative z-10 flex-1 px-4 pt-5 pb-6 overflow-y-auto space-y-4 scroll-smooth"
              >
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 12, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[88%] flex items-end gap-2 ${
                        msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
                      }`}
                    >
                      {msg.sender === 'ai' && (
                        <img
                          src="/assets/aura-icon.webp"
                          alt=""
                          aria-hidden="true"
                          className="w-6 h-6 rounded-full object-cover ring-1 ring-cyan-300/45 shadow-[0_0_12px_rgba(0,242,254,0.45)] shrink-0 mb-0.5"
                        />
                      )}

                      <div
                        className={`rounded-2xl px-4 py-3 text-[13px] leading-relaxed ${
                          msg.sender === 'user'
                            ? 'bg-gradient-to-r from-[#00F2FE] via-[#38BDF8] to-[#4F7CFF] text-[#03050A] font-semibold rounded-br-sm shadow-[0_8px_24px_-8px_rgba(0,242,254,0.65)]'
                            : 'bg-[#0C162C]/85 border border-cyan-300/18 border-l-2 border-l-[#00F2FE] text-slate-100 rounded-bl-sm shadow-[0_10px_28px_-14px_rgba(0,0,0,0.85)] backdrop-blur-md'
                        }`}
                      >
                        <p className="whitespace-pre-line">{msg.text}</p>

                        {msg.sender === 'ai' && msg.ctaLabel && (
                          <button
                            type="button"
                            onClick={() => handleCta(msg.ctaService)}
                            className="mt-3.5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#00F2FE]/20 to-[#4F7CFF]/25 hover:from-[#00F2FE] hover:to-[#4F7CFF] border border-[#00F2FE]/45 text-[11px] font-bold text-cyan-100 hover:text-[#03050A] shadow-[0_0_18px_-6px_rgba(0,242,254,0.55)] transition-all duration-200 cursor-pointer"
                          >
                            <span>{msg.ctaLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                    <span
                      className={`text-[10px] text-slate-500 mt-1.5 ${
                        msg.sender === 'ai' ? 'pl-9' : 'pr-1'
                      }`}
                    >
                      {msg.time}
                    </span>
                  </motion.div>
                ))}

                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-end gap-2"
                  >
                    <img
                      src="/assets/aura-icon.webp"
                      alt=""
                      aria-hidden="true"
                      className="w-6 h-6 rounded-full object-cover ring-1 ring-cyan-300/45 shadow-[0_0_12px_rgba(0,242,254,0.45)] shrink-0"
                    />
                    <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-[#0C162C]/85 border border-cyan-300/20 flex items-center gap-1.5">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          animate={{ opacity: [0.3, 1, 0.3], y: [0, -3.5, 0] }}
                          transition={{ duration: 0.85, repeat: Infinity, delay: i * 0.15 }}
                          className="w-1.5 h-1.5 rounded-full bg-[#00F2FE] shadow-[0_0_8px_#00F2FE]"
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Quick Starter Chips with Subtle Neon Glow */}
              {messages.length <= 2 && (
                <div className="relative z-10 px-4 pb-2.5 flex flex-wrap gap-1.5 shrink-0">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => handleSend(prompt)}
                      className="px-3 py-1.5 rounded-full bg-[#0B152A]/85 hover:bg-gradient-to-r hover:from-[#00F2FE]/20 hover:to-[#4F7CFF]/20 border border-cyan-300/20 hover:border-[#00F2FE]/60 text-[11px] font-medium text-cyan-100/85 hover:text-white hover:shadow-[0_0_16px_-6px_rgba(0,242,254,0.6)] transition-all cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              {/* Elevated Neon Pill Composer */}
              <div className="relative z-10 p-3.5 pt-2 shrink-0 bg-gradient-to-t from-[#03060F] via-[#040917]/90 to-transparent">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend();
                  }}
                  className="flex items-center gap-2 p-1.5 pl-4 rounded-full bg-[#0A1428]/90 border border-cyan-300/22 focus-within:border-[#00F2FE]/70 focus-within:shadow-[0_0_24px_-6px_rgba(0,242,254,0.5)] transition-all"
                >
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Ask AURA anything..."
                    className="flex-1 bg-transparent text-base sm:text-[13px] text-white placeholder-slate-400 focus:outline-none min-w-0"
                  />
                  <button
                    type="submit"
                    disabled={!inputText.trim() || isTyping}
                    aria-label="Send message"
                    className="w-9 h-9 rounded-full bg-gradient-to-br from-[#00F2FE] via-[#38BDF8] to-[#4F7CFF] text-[#03050A] flex items-center justify-center shrink-0 hover:brightness-110 hover:scale-105 active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed transition-all cursor-pointer shadow-[0_0_20px_-4px_rgba(0,242,254,0.8)]"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
