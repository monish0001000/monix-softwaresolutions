import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Send, CheckCircle2, Copy, User, Mail, MessageSquare, MapPin, RefreshCw, ArrowRight, Clock, ShieldCheck, AlertTriangle, Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Language, ExecutiveContactFormData, InquiryCategory } from '../types';
import { InteractiveGlobe } from './InteractiveGlobe';
import { ScrollReveal } from './ScrollReveal';
import { dispatchInquiry, DispatchResult } from '../config/contact';

interface ContactTerminalProps {
  lang?: Language;
}

const CATEGORY_OPTIONS: { label: InquiryCategory; short: string }[] = [
  { label: 'Enterprise Project', short: 'Website / App' },
  { label: 'Consultation', short: 'AI / Consultation' },
  { label: 'Internship', short: 'AI Internship' },
  { label: 'Security Audit', short: 'IEEE / Audit' },
];

export const ContactTerminal: React.FC<ContactTerminalProps> = () => {
  const [formData, setFormData] = useState<ExecutiveContactFormData>({
    name: '',
    email: '',
    category: 'Enterprise Project',
    message: '',
  });

  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [ticketId, setTicketId] = useState('');
  const [dispatchResult, setDispatchResult] = useState<DispatchResult | null>(null);
  const [copiedTicket, setCopiedTicket] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) {
      errs.name = 'Name or organization is required';
    } else if (formData.name.trim().length < 2) {
      errs.name = 'Please enter at least 2 characters';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      errs.message = 'Please tell us a little about your project';
    } else if (formData.message.trim().length < 8) {
      errs.message = 'Please enter at least 8 characters';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleInputChange = (field: keyof ExecutiveContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleCopyTicket = () => {
    if (ticketId) {
      navigator.clipboard.writeText(ticketId);
      setCopiedTicket(true);
      setTimeout(() => setCopiedTicket(false), 2000);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('monixsoftwaresolutions@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (honeypot.trim() !== '') {
      setStatus('success');
      return;
    }

    if (!validate()) return;

    setStatus('submitting');

    const newTicket = `MNX-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketId(newTicket);

    const result = await dispatchInquiry({
      ticketId: newTicket,
      name: formData.name.trim(),
      email: formData.email.trim(),
      category: formData.category,
      message: formData.message.trim(),
      source: 'Website Contact Section',
    });

    setDispatchResult(result);

    try {
      confetti({
        particleCount: 45,
        spread: 65,
        origin: { y: 0.6 },
        colors: ['#00F2FE', '#4F7CFF', '#6366F1', '#F0F6FC'],
      });
    } catch {}

    setStatus('success');
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      category: 'Enterprise Project',
      message: '',
    });
    setErrors({});
    setDispatchResult(null);
    setStatus('idle');
  };

  return (
    <section
      id="contact"
      className="relative w-full text-[#F0F6FC] py-20 sm:py-28"
    >
      <div id="executive-contact" className="absolute -top-24 left-0 pointer-events-none" />

      <div className="relative max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="max-w-2xl mb-12 sm:mb-14">
          <span className="aurora-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Start a Project</span>
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#F0F6FC] tracking-tight">
            Ready to build <span className="aurora-text">something extraordinary?</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300/80 mt-3 leading-relaxed">
            Tell us what you want to create and our team will get back to you within 2 hours.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Column: Clean Modern Contact Form */}
          <ScrollReveal direction="right" className="lg:col-span-7 order-2 lg:order-1">
            <div className="rounded-3xl aurora-card aurora-border-glow p-6 sm:p-8">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-6 sm:py-8 text-center space-y-6"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 border border-[#00F2FE]/35 flex items-center justify-center text-[#00F2FE] mx-auto shadow-[0_0_30px_rgba(0,242,254,0.25)]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-[#F0F6FC]">
                      Message received!
                    </h3>
                    <p className="text-slate-300/85 text-sm max-w-md mx-auto leading-relaxed">
                      Thank you, <strong className="text-white">{formData.name}</strong>. We&apos;ll reply to <strong className="text-cyan-200">{formData.email}</strong> within 2 hours.
                    </p>
                  </div>

                  {dispatchResult && !dispatchResult.telegramSent && (
                    <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-200 text-xs max-w-md mx-auto flex items-start gap-2.5 text-left">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" />
                      <span>
                        Instant Telegram alert could not be sent ({dispatchResult.telegramError || 'token unavailable'}). Please also click <strong>Email Directly</strong> below so nothing is missed.
                      </span>
                    </div>
                  )}

                  {dispatchResult?.telegramSent && (
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Instant Telegram notification delivered</span>
                    </div>
                  )}

                  <div className="p-4 rounded-2xl bg-[#03050A]/70 border border-white/[0.08] max-w-sm mx-auto text-left space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span>Reference ID</span>
                      <span className="text-[#00F2FE] font-medium">&lt; 2h response</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/90 border border-white/[0.08] font-mono text-sm text-white font-bold">
                      <span>{ticketId}</span>
                      <button
                        onClick={handleCopyTicket}
                        className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-xs transition-colors flex items-center space-x-1 cursor-pointer"
                      >
                        <Copy className="w-3 h-3" />
                        <span>{copiedTicket ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={`mailto:monixsoftwaresolutions@gmail.com?subject=${encodeURIComponent(`Inquiry ${ticketId} — ${formData.category}`)}&body=${encodeURIComponent(`Hello MONIX Team,\n\nReference: ${ticketId}\nName: ${formData.name}\nEmail: ${formData.email}\nCategory: ${formData.category}\nMessage:\n${formData.message}\n\nThank you.`)}`}
                      className="aurora-btn-primary w-full sm:w-auto px-6 py-2.5 rounded-full font-bold text-xs flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Email Directly</span>
                    </a>
                    <button
                      onClick={handleReset}
                      className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-slate-200 text-xs font-semibold transition-colors flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Send Another</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <input
                    type="text"
                    name="terminal_honeypot"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-200 flex items-center justify-between">
                        <span className="flex items-center space-x-1.5">
                          <User className="w-3.5 h-3.5 text-[#00F2FE]" />
                          <span>Your Name</span>
                        </span>
                        {errors.name && <span className="text-xs text-rose-400">{errors.name}</span>}
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="e.g. Karthik Sundaram"
                        className={`w-full px-4 py-3 rounded-xl bg-[#03050A]/75 border text-sm text-[#F0F6FC] placeholder-slate-500 transition-all focus:outline-none ${
                          errors.name
                            ? 'border-rose-500/70 focus:border-rose-500'
                            : 'border-white/10 focus:border-[#00F2FE]/60'
                        }`}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-200 flex items-center justify-between">
                        <span className="flex items-center space-x-1.5">
                          <Mail className="w-3.5 h-3.5 text-[#00F2FE]" />
                          <span>Email Address</span>
                        </span>
                        {errors.email && <span className="text-xs text-rose-400">{errors.email}</span>}
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="you@company.com"
                        className={`w-full px-4 py-3 rounded-xl bg-[#03050A]/75 border text-sm text-[#F0F6FC] placeholder-slate-500 transition-all focus:outline-none ${
                          errors.email
                            ? 'border-rose-500/70 focus:border-rose-500'
                            : 'border-white/10 focus:border-[#00F2FE]/60'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-200 block">
                      What can we help you with?
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {CATEGORY_OPTIONS.map((cat) => {
                        const isSelected = formData.category === cat.label;
                        return (
                          <button
                            key={cat.label}
                            type="button"
                            onClick={() => handleInputChange('category', cat.label)}
                            className={`px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer text-center ${
                              isSelected
                                ? 'aurora-btn-primary'
                                : 'bg-[#03050A]/60 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/30'
                            }`}
                          >
                            {cat.short}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-200">
                      <span className="flex items-center space-x-1.5">
                        <MessageSquare className="w-3.5 h-3.5 text-[#00F2FE]" />
                        <span>Project Details</span>
                      </span>
                      <span className="text-xs font-normal text-slate-500">{formData.message.length}/1000</span>
                    </div>
                    <textarea
                      rows={4}
                      maxLength={1000}
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder="Briefly share what you'd like to build, your timeline, or any questions..."
                      className={`w-full px-4 py-3 rounded-xl bg-[#03050A]/75 border text-sm text-[#F0F6FC] placeholder-slate-500 transition-all resize-none focus:outline-none ${
                        errors.message
                          ? 'border-rose-500/70 focus:border-rose-500'
                          : 'border-white/10 focus:border-[#00F2FE]/60'
                      }`}
                    />
                    {errors.message && <p className="text-xs text-rose-400">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="aurora-btn-primary w-full py-3.5 px-6 rounded-full font-bold text-sm flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                  >
                    {status === 'submitting' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-[#03050A] border-t-transparent rounded-full animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>

          {/* Right Column: Interactive Globe & Direct Contact Info */}
          <ScrollReveal direction="left" delay={0.08} className="lg:col-span-5 order-1 lg:order-2 space-y-5">
            <InteractiveGlobe
              onSelectCity={(city) => {
                if (!formData.message.includes(city.name)) {
                  setFormData((prev) => ({
                    ...prev,
                    message: prev.message
                      ? `${prev.message}\n[Location: ${city.name}, ${city.country}]`
                      : `[Location: ${city.name}, ${city.country}] `,
                  }));
                }
              }}
            />

            <div className="p-6 rounded-3xl aurora-card space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start space-x-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400/15 to-indigo-500/15 border border-white/10 flex items-center justify-center text-[#00F2FE] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Email us directly</p>
                    <a
                      href="mailto:monixsoftwaresolutions@gmail.com"
                      className="text-sm font-semibold text-[#F0F6FC] hover:text-[#00F2FE] transition-colors truncate block"
                    >
                      monixsoftwaresolutions@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="shrink-0 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  title="Copy Email"
                >
                  {copiedEmail ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex items-start space-x-3 pt-3 border-t border-white/[0.06]">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400/15 to-indigo-500/15 border border-white/10 flex items-center justify-center text-[#00F2FE] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Based in</p>
                  <p className="text-sm font-semibold text-[#F0F6FC]">Tiruvannamalai, Tamil Nadu, India</p>
                  <p className="text-xs text-slate-400 mt-0.5">Govt. MSME Registered • Serving clients worldwide</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 border-t border-white/[0.06] text-xs text-slate-300">
                <span className="flex items-center space-x-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#00F2FE]" />
                  <span>&lt; 2h reply time</span>
                </span>
                <span className="flex items-center space-x-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>100% IP Ownership</span>
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
