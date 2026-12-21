import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Send,
  CheckCircle2,
  User,
  Mail,
  Phone,
  MessageSquare,
  ArrowRight,
  Copy,
  AlertTriangle,
  Sparkles,
  Home,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Language } from '../types';
import { dispatchInquiry, DispatchResult } from '../config/contact';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReturnHome?: () => void;
  lang?: Language;
  preselectedService?: string;
  preselectedCategory?: string;
}

const TOPICS = [
  'Website',
  'Mobile App',
  'PC / Business Software',
  'AI System',
  'AI Internship',
  'IEEE Project',
];

function mapPreselectedTopic(service?: string): string {
  const s = (service || '').toLowerCase();
  if (s.includes('mobile') || s.includes('app')) return 'Mobile App';
  if (s.includes('intern')) return 'AI Internship';
  if (s.includes('academic') || s.includes('ieee') || s.includes('project')) return 'IEEE Project';
  if (s.includes('ai') || s.includes('chat') || s.includes('rag') || s.includes('voice')) return 'AI System';
  if (s.includes('pos') || s.includes('crm') || s.includes('erp') || s.includes('billing') || s.includes('inventory') || s.includes('payroll') || s.includes('software')) return 'PC / Business Software';
  return 'Website';
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  onClose,
  onReturnHome,
  preselectedService = '',
  preselectedCategory = '',
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Website');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState('');
  const [copied, setCopied] = useState(false);
  const [dispatchResult, setDispatchResult] = useState<DispatchResult | null>(null);
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (isOpen) {
      setTopic(mapPreselectedTopic(preselectedService || preselectedCategory));
      if (preselectedCategory && !message) {
        setMessage(preselectedCategory);
      }
      setSubmitted(false);
      setErrors({});
      setCountdown(5);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, preselectedService, preselectedCategory]);

  // Smooth auto-return to home countdown after successful submission
  useEffect(() => {
    if (!submitted || !isOpen) return;
    setCountdown(5);
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleReturnHome();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [submitted, isOpen]);

  const handleReturnHome = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setDispatchResult(null);
    onClose();
    if (onReturnHome) {
      onReturnHome();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Enter your name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Enter a valid email';
    if (phone.replace(/\D/g, '').length < 8) next.phone = 'Enter a valid phone number';
    if (message.trim().length < 5) next.message = 'Add a short note about what you need';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const fireCelebration = () => {
    try {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.55 },
        colors: ['#00F2FE', '#38BDF8', '#4F7CFF', '#6366F1', '#FFFFFF'],
      });
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0.15, y: 0.6 },
          colors: ['#00F2FE', '#4F7CFF', '#FFFFFF'],
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 0.85, y: 0.6 },
          colors: ['#00F2FE', '#6366F1', '#FFFFFF'],
        });
      }, 180);
    } catch {}
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim()) return;
    if (!validate()) return;

    setSubmitting(true);
    const ticket = `MNX-${Math.floor(100000 + Math.random() * 900000)}`;
    setRefId(ticket);

    const res = await dispatchInquiry({
      ticketId: ticket,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      category: topic,
      message: message.trim(),
      source: 'Contact or Enquiry Popup',
    });

    setDispatchResult(res);
    setSubmitting(false);
    setSubmitted(true);
    fireCelebration();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          {/* Cinematic blurred backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#03050A]/80 backdrop-blur-xl"
          />

          {/* Glassmorphism Aurora Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl max-h-[90dvh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0A1326]/95 via-[#060C1A]/95 to-[#0B102B]/95 border border-cyan-300/20 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.9),0_0_60px_-20px_rgba(0,242,254,0.22)] p-4 sm:p-8 font-sans"
          >
            {/* Subtle top ambient light */}
            <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[360px] h-[140px] bg-[radial-gradient(ellipse_at_center,rgba(0,242,254,0.20),rgba(79,124,255,0.12)_55%,transparent_80%)] blur-2xl" />

            {/* Close button */}
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-5 right-5 z-20 w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.15] border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 py-6 text-center space-y-6"
                >
                  {/* Animated glowing checkmark ring */}
                  <motion.div
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.05 }}
                    className="relative w-20 h-20 mx-auto"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.35, 1], opacity: [0.45, 0, 0.45] }}
                      transition={{ duration: 2.2, repeat: Infinity }}
                      className="absolute inset-0 rounded-full bg-[#00F2FE]/30 blur-md"
                    />
                    <div className="relative w-full h-full rounded-full bg-gradient-to-br from-[#00F2FE]/25 to-[#4F7CFF]/25 border border-[#00F2FE]/50 flex items-center justify-center shadow-[0_0_35px_rgba(0,242,254,0.4)]">
                      <CheckCircle2 className="w-10 h-10 text-[#00F2FE]" />
                    </div>
                  </motion.div>

                  <div className="space-y-2">
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                      Enquiry Sent!
                    </h3>
                    <p className="text-sm text-slate-300/85 max-w-sm mx-auto leading-relaxed">
                      Thank you, <strong className="text-white">{name}</strong>. We&apos;ll reach out to <strong className="text-cyan-200">{phone}</strong> / <strong className="text-cyan-200">{email}</strong> very soon.
                    </p>
                  </div>

                  {/* Delivery status pill */}
                  <div className="flex flex-col items-center gap-2">
                    {dispatchResult?.telegramSent && (
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/12 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Delivered to Telegram &amp; Google Sheets</span>
                      </span>
                    )}
                    {dispatchResult && !dispatchResult.telegramSent && (
                      <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-200 text-xs max-w-sm flex items-start gap-2 text-left">
                        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" />
                        <span>
                          Saved via Sheets dispatch. Telegram alert needs a refreshed bot token ({dispatchResult.telegramError || 'offline'}).
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Reference ticket */}
                  <div className="max-w-xs mx-auto p-3.5 rounded-2xl bg-[#03050A]/70 border border-white/10 flex items-center justify-between text-sm">
                    <span className="text-slate-400 text-xs">Ref ID</span>
                    <span className="font-bold text-white tracking-wide">{refId}</span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(refId);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 1800);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-xs text-cyan-200 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  {/* Auto-return progress bar */}
                  <div className="space-y-3 pt-1">
                    <div className="w-full max-w-xs mx-auto h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: '100%' }}
                        animate={{ width: '0%' }}
                        transition={{ duration: 5, ease: 'linear' }}
                        className="h-full bg-gradient-to-r from-[#00F2FE] via-[#38BDF8] to-[#6366F1]"
                      />
                    </div>
                    <p className="text-xs text-slate-400">
                      Returning to Home in <strong className="text-white">{countdown}s</strong>...
                    </p>
                    <button
                      onClick={handleReturnHome}
                      className="aurora-btn-primary px-7 py-3 rounded-full font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Home className="w-4 h-4" />
                      <span>Back to Home Now</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  onSubmit={handleSubmit}
                  className="relative z-10 space-y-5"
                >
                  <input type="text" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} className="hidden" tabIndex={-1} autoComplete="off" />

                  {/* Clean Header */}
                  <div className="pr-10">
                    <span className="aurora-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold mb-3">
                      <Sparkles className="w-3 h-3" />
                      <span>Replies within 2 hours</span>
                    </span>
                    <h2 id="enquiry-modal-title" className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                      Contact or <span className="aurora-text">Enquiry</span>
                    </h2>
                    <p className="text-sm text-slate-300/80 mt-1">
                      Share your details and what you&apos;re looking for — we&apos;ll get back right away.
                    </p>
                  </div>

                  {/* Topic Selector Pills */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-200 block">
                      What is this about?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {TOPICS.map((t) => {
                        const active = topic === t;
                        return (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setTopic(t)}
                            className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                              active
                                ? 'aurora-btn-primary shadow-md'
                                : 'bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/35'
                            }`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-300 flex justify-between">
                      <span className="inline-flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#00F2FE]" />
                        <span>Full Name</span>
                      </span>
                      {errors.name && <span className="text-rose-400">{errors.name}</span>}
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                      }}
                      placeholder="Your full name"
                      className={`w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-[#03050A]/75 border text-base sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-colors ${
                        errors.name ? 'border-rose-500/70' : 'border-white/10 focus:border-[#00F2FE]/60'
                      }`}
                    />
                  </div>

                  {/* Email + Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300 flex justify-between">
                        <span className="inline-flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-[#00F2FE]" />
                          <span>Email</span>
                        </span>
                        {errors.email && <span className="text-rose-400">{errors.email}</span>}
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                        }}
                        placeholder="you@email.com"
                        className={`w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-[#03050A]/75 border text-base sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-colors ${
                          errors.email ? 'border-rose-500/70' : 'border-white/10 focus:border-[#00F2FE]/60'
                        }`}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300 flex justify-between">
                        <span className="inline-flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-[#00F2FE]" />
                          <span>Phone / WhatsApp</span>
                        </span>
                        {errors.phone && <span className="text-rose-400">{errors.phone}</span>}
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                        }}
                        placeholder="+91 98765 43210"
                        className={`w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-[#03050A]/75 border text-base sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-colors ${
                          errors.phone ? 'border-rose-500/70' : 'border-white/10 focus:border-[#00F2FE]/60'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-300 flex justify-between">
                      <span className="inline-flex items-center gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5 text-[#00F2FE]" />
                        <span>Enquiry Details</span>
                      </span>
                      {errors.message && <span className="text-rose-400">{errors.message}</span>}
                    </label>
                    <textarea
                      rows={3}
                      maxLength={1000}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((p) => ({ ...p, message: '' }));
                      }}
                      placeholder="Briefly describe your project, software need, or internship goal..."
                      className={`w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-[#03050A]/75 border text-base sm:text-sm text-white placeholder-slate-500 focus:outline-none resize-none transition-colors ${
                        errors.message ? 'border-rose-500/70' : 'border-white/10 focus:border-[#00F2FE]/60'
                      }`}
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="aurora-btn-primary w-full py-3.5 px-6 rounded-full font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-[#03050A] border-t-transparent rounded-full animate-spin" />
                        <span>Sending Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Enquiry</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
