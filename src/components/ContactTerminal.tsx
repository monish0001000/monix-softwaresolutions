import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Send,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  RefreshCw,
  ArrowRight,
  Clock,
  AlertTriangle,
  Linkedin,
  Github,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Language, ExecutiveContactFormData, InquiryCategory } from '../types';
import { InteractiveGlobe } from './InteractiveGlobe';
import { ScrollReveal } from './ScrollReveal';
import { dispatchInquiry, DispatchResult } from '../config/contact';

interface ContactTerminalProps {
  lang?: Language;
}

const TOPICS: { label: InquiryCategory; short: string }[] = [
  { label: 'Enterprise Project', short: 'Website / Software' },
  { label: 'Consultation', short: 'Mobile App / AI' },
  { label: 'Internship', short: 'AI Internship' },
  { label: 'Security Audit', short: 'IEEE Project' },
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
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [ticketId, setTicketId] = useState('');
  const [dispatchResult, setDispatchResult] = useState<DispatchResult | null>(null);
  const [copiedTicket, setCopiedTicket] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (formData.name.trim().length < 2) errs.name = 'Please enter your name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) errs.email = 'Enter a valid email';
    if (formData.message.trim().length < 8) errs.message = 'Share a few words about your project';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (field: keyof ExecutiveContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim() !== '') {
      setStatus('success');
      return;
    }
    if (!validate()) return;

    setStatus('submitting');
    const id = `MNX-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketId(id);

    const res = await dispatchInquiry({
      ticketId: id,
      name: formData.name.trim(),
      email: formData.email.trim(),
      category: formData.category,
      message: formData.message.trim(),
      source: 'Contact Form',
    });

    setDispatchResult(res);

    try {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#00F2FE', '#4F7CFF', '#6366F1', '#F0F6FC'],
      });
    } catch {}

    setStatus('success');
  };

  return (
    <section id="contact" className="relative w-full text-[#F0F6FC] py-20 sm:py-28">
      <div id="executive-contact" className="absolute -top-24 left-0 pointer-events-none" />

      <div className="relative max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="max-w-2xl mb-12">
          <p className="text-xs font-semibold text-[#00F2FE] tracking-widest uppercase mb-2">
            Contact Us
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight leading-tight">
            Let&apos;s talk about <span className="aurora-text">your project.</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300/80 mt-3 leading-relaxed">
            Have an idea, need a website or custom software, or want to join an internship? Drop a quick message — Monish and the team usually reply within 2 hours.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Clean Human Contact Form */}
          <ScrollReveal direction="right" className="lg:col-span-7">
            <div className="rounded-3xl aurora-card aurora-border-glow p-6 sm:p-9">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-6 text-center space-y-5"
                >
                  <div className="w-14 h-14 rounded-2xl bg-cyan-400/15 border border-[#00F2FE]/35 flex items-center justify-center text-[#00F2FE] mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Thanks, {formData.name}!</h3>
                    <p className="text-sm text-slate-300/85 mt-1.5 max-w-md mx-auto">
                      We&apos;ve logged your note and will reply to <strong className="text-white">{formData.email}</strong> shortly.
                    </p>
                  </div>

                  {dispatchResult?.telegramSent ? (
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Sent directly to our Telegram team</span>
                    </div>
                  ) : (
                    <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-200 text-xs max-w-md mx-auto flex items-start gap-2.5 text-left">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" />
                      <span>
                        Instant Telegram alert isn&apos;t connected yet ({dispatchResult?.telegramError || 'token needed'}). Tap <strong>Email Directly</strong> below to reach us right now!
                      </span>
                    </div>
                  )}

                  <div className="p-3.5 rounded-2xl bg-[#03050A]/70 border border-white/10 max-w-xs mx-auto flex items-center justify-between font-mono text-sm">
                    <span className="text-white font-bold">{ticketId}</span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(ticketId);
                        setCopiedTicket(true);
                        setTimeout(() => setCopiedTicket(false), 2000);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-white/10 text-xs text-cyan-200 cursor-pointer inline-flex items-center gap-1"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{copiedTicket ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center pt-1">
                    <a
                      href={`mailto:monixsoftwaresolutions@gmail.com?subject=${encodeURIComponent(`Project Inquiry ${ticketId}`)}&body=${encodeURIComponent(`Hi Monish,\n\nName: ${formData.name}\nEmail: ${formData.email}\nTopic: ${formData.category}\n\n${formData.message}`)}`}
                      className="aurora-btn-primary px-6 py-2.5 rounded-full text-xs font-bold inline-flex items-center justify-center gap-2"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Email Directly</span>
                    </a>
                    <button
                      onClick={() => {
                        setFormData({ name: '', email: '', category: 'Enterprise Project', message: '' });
                        setDispatchResult(null);
                        setStatus('idle');
                      }}
                      className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-xs font-semibold text-white inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Send another</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <input type="text" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} className="hidden" tabIndex={-1} autoComplete="off" />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300 flex justify-between">
                        <span>Name</span>
                        {errors.name && <span className="text-rose-400">{errors.name}</span>}
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Your name"
                        className={`w-full px-4 py-3 rounded-xl bg-[#03050A]/70 border text-sm text-white placeholder-slate-500 focus:outline-none transition-colors ${errors.name ? 'border-rose-500/70' : 'border-white/10 focus:border-[#00F2FE]/60'}`}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300 flex justify-between">
                        <span>Email</span>
                        {errors.email && <span className="text-rose-400">{errors.email}</span>}
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="you@example.com"
                        className={`w-full px-4 py-3 rounded-xl bg-[#03050A]/70 border text-sm text-white placeholder-slate-500 focus:outline-none transition-colors ${errors.email ? 'border-rose-500/70' : 'border-white/10 focus:border-[#00F2FE]/60'}`}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-medium text-slate-300 block">I&apos;m interested in</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {TOPICS.map((t) => {
                        const active = formData.category === t.label;
                        return (
                          <button
                            key={t.label}
                            type="button"
                            onClick={() => handleChange('category', t.label)}
                            className={`px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                              active ? 'aurora-btn-primary' : 'bg-[#03050A]/55 border border-white/10 text-slate-300 hover:text-white'
                            }`}
                          >
                            {t.short}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-300 flex justify-between">
                      <span>How can we help?</span>
                      {errors.message && <span className="text-rose-400">{errors.message}</span>}
                    </label>
                    <textarea
                      rows={4}
                      maxLength={1000}
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Tell us a little about what you want to build or learn..."
                      className={`w-full px-4 py-3 rounded-xl bg-[#03050A]/70 border text-sm text-white placeholder-slate-500 focus:outline-none resize-none transition-colors ${errors.message ? 'border-rose-500/70' : 'border-white/10 focus:border-[#00F2FE]/60'}`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="aurora-btn-primary w-full py-3.5 px-6 rounded-full font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>

          {/* Right Column: Clean Globe + Direct Contact Info */}
          <ScrollReveal direction="left" delay={0.06} className="lg:col-span-5 space-y-5">
            <InteractiveGlobe
              onSelectCity={(city) => {
                if (!formData.message.includes(city.name)) {
                  setFormData((prev) => ({
                    ...prev,
                    message: prev.message ? `${prev.message} (${city.name})` : `Hi! Reaching out from ${city.name}, ${city.country}. `,
                  }));
                }
              }}
            />

            <div className="p-6 rounded-3xl aurora-card space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#00F2FE] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Direct Email</p>
                    <a href="mailto:monixsoftwaresolutions@gmail.com" className="text-sm font-semibold text-white hover:text-[#00F2FE] truncate block">
                      monixsoftwaresolutions@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText('monixsoftwaresolutions@gmail.com');
                    setCopiedEmail(true);
                    setTimeout(() => setCopiedEmail(false), 2000);
                  }}
                  aria-label="Copy email"
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 cursor-pointer shrink-0"
                >
                  {copiedEmail ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-white/[0.06]">
                <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#00F2FE] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Tiruvannamalai, Tamil Nadu</p>
                  <p className="text-xs text-slate-400 inline-flex items-center gap-1.5 mt-0.5">
                    <Clock className="w-3 h-3 text-[#00F2FE]" />
                    <span>Usually replies within 2 hours</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-3 border-t border-white/[0.06]">
                <a href="https://github.com/monish0001000" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-xs font-medium text-slate-200 transition-colors">
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a href="https://www.linkedin.com/in/monish-srm" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-xs font-medium text-slate-200 transition-colors">
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
