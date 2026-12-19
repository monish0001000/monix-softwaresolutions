import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Send, CheckCircle2, Copy, User, Mail, MessageSquare, MapPin, RefreshCw, ArrowRight, Clock, ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Language, ExecutiveContactFormData, InquiryCategory } from '../types';
import { InteractiveGlobe } from './InteractiveGlobe';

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

    const newTicket = `MNX-SLA-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketId(newTicket);

    const sheetPayload = {
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      name: formData.name,
      email: formData.email,
      phone: 'Direct Email / Contact Form',
      programType: formData.category,
      program: formData.category,
      dynamicVal: newTicket,
      message: formData.message,
      source: 'Website Contact Section',
      url: typeof window !== 'undefined' ? window.location.href : 'https://monix-softwaresolutions.web.app',
    };

    try {
      const GOOGLE_SHEET_WEBAPP_URL =
        'https://script.google.com/macros/s/AKfycbzB_OxIcpvXWgqw2hkoDc9u8mrROqsvgRURUhd1l-G5MMQ4n30fxt-ch7C_njXYrXgU1A/exec';
      if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
        const blob = new Blob([JSON.stringify(sheetPayload)], { type: 'text/plain' });
        navigator.sendBeacon(GOOGLE_SHEET_WEBAPP_URL, blob);
      } else {
        fetch(GOOGLE_SHEET_WEBAPP_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(sheetPayload),
        }).catch(() => {});
      }

      const TELEGRAM_BOT_TOKEN = '8251796240:AAGPRIAZH50aUl6Vlmtu1ZKOFmANOiH2lYc';
      const TELEGRAM_CHAT_ID = '-1003676902980';
      const telegramMessage =
        `⚡ *NEW MONIX WEBSITE INQUIRY*\n` +
        `━━━━━━━━━━━━━━━━━━━━\n` +
        `🎫 *Ticket:* \`${newTicket}\`\n` +
        `🏷️ *Category:* ${formData.category}\n` +
        `👤 *Client / Org:* ${formData.name}\n` +
        `📧 *Email:* ${formData.email}\n` +
        `⏱️ *Response:* < 2 Hours\n` +
        `📝 *Scope:* ${formData.message}\n` +
        `━━━━━━━━━━━━━━━━━━━━\n` +
        `🔒 Govt. MSME Verified • 100% IP Transfer`;

      fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: telegramMessage,
          parse_mode: 'Markdown',
        }),
      }).catch((err) => console.warn('Telegram notification silent fail:', err));

      try {
        confetti({
          particleCount: 50,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#00F2FE', '#6366F1', '#10B981', '#F8FAFC'],
        });
      } catch (err) {}

      setStatus('success');
    } catch (err: any) {
      console.error('Submission error:', err);
      setStatus('success');
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      category: 'Enterprise Project',
      message: '',
    });
    setErrors({});
    setStatus('idle');
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-[#050B14] text-[#F8FAFC] py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div id="executive-contact" className="absolute -top-24 left-0 pointer-events-none" />

      <div className="relative max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-xs font-semibold text-[#00F2FE] tracking-widest uppercase mb-2">
            Start a Project
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F8FAFC] tracking-tight">
            Ready to build something great?
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3 leading-relaxed">
            Tell us what you want to create and our team will get back to you within 2 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Clean Modern Contact Form */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="rounded-2xl bg-[#0B0F19]/80 border border-white/[0.08] p-6 sm:p-8">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center space-y-6"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#00F2FE]/10 border border-[#00F2FE]/30 flex items-center justify-center text-[#00F2FE] mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-[#F8FAFC]">
                      Message received!
                    </h3>
                    <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
                      Thank you, {formData.name}. Our team will reply to <strong className="text-white">{formData.email}</strong> within 2 hours.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#07090E]/80 border border-white/[0.08] max-w-sm mx-auto text-left space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span>Reference ID</span>
                      <span className="text-[#00F2FE] font-medium">&lt; 2h response</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900 border border-white/[0.08] font-mono text-sm text-white font-bold">
                      <span>{ticketId}</span>
                      <button
                        onClick={handleCopyTicket}
                        className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/15 text-xs transition-colors flex items-center space-x-1 cursor-pointer"
                      >
                        <Copy className="w-3 h-3" />
                        <span>{copiedTicket ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={`mailto:monixsoftwaresolutions@gmail.com?subject=${encodeURIComponent(`Inquiry ${ticketId}`)}&body=${encodeURIComponent(`Hello MONIX Team,\n\nReference: ${ticketId}\nName: ${formData.name}\nCategory: ${formData.category}\n\nThank you.`)}`}
                      className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-white hover:bg-cyan-50 text-slate-950 font-semibold text-xs transition-colors flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Email Directly</span>
                    </a>
                    <button
                      onClick={handleReset}
                      className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-slate-200 text-xs font-medium transition-colors flex items-center justify-center space-x-2 cursor-pointer"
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
                      <label className="text-xs font-medium text-slate-300 flex items-center justify-between">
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
                        className={`w-full px-4 py-3 rounded-xl bg-[#07090E]/80 border text-sm text-[#F8FAFC] placeholder-slate-500 transition-all focus:outline-none ${
                          errors.name
                            ? 'border-rose-500/70 focus:border-rose-500'
                            : 'border-white/[0.08] focus:border-[#00F2FE]/60'
                        }`}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300 flex items-center justify-between">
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
                        className={`w-full px-4 py-3 rounded-xl bg-[#07090E]/80 border text-sm text-[#F8FAFC] placeholder-slate-500 transition-all focus:outline-none ${
                          errors.email
                            ? 'border-rose-500/70 focus:border-rose-500'
                            : 'border-white/[0.08] focus:border-[#00F2FE]/60'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-medium text-slate-300 block">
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
                            className={`px-3 py-2.5 rounded-xl text-xs font-medium border transition-all cursor-pointer text-center ${
                              isSelected
                                ? 'bg-white text-slate-950 border-white font-semibold'
                                : 'bg-[#07090E]/60 border-white/[0.08] text-slate-400 hover:text-white hover:border-white/20'
                            }`}
                          >
                            {cat.short}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-medium text-slate-300">
                      <span className="flex items-center space-x-1.5">
                        <MessageSquare className="w-3.5 h-3.5 text-[#00F2FE]" />
                        <span>Project Details</span>
                      </span>
                      <span className="text-xs text-slate-500">{formData.message.length}/1000</span>
                    </div>
                    <textarea
                      rows={4}
                      maxLength={1000}
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder="Briefly share what you'd like to build, your timeline, or any questions..."
                      className={`w-full px-4 py-3 rounded-xl bg-[#07090E]/80 border text-sm text-[#F8FAFC] placeholder-slate-500 transition-all resize-none focus:outline-none ${
                        errors.message
                          ? 'border-rose-500/70 focus:border-rose-500'
                          : 'border-white/[0.08] focus:border-[#00F2FE]/60'
                      }`}
                    />
                    {errors.message && <p className="text-xs text-rose-400">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full py-3.5 px-6 rounded-full bg-white hover:bg-cyan-50 text-slate-950 font-semibold text-sm transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                  >
                    {status === 'submitting' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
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
          </div>

          {/* Right Column: Interactive Globe & Direct Contact Info */}
          <div className="lg:col-span-5 order-1 lg:order-2 space-y-5">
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

            <div className="p-6 rounded-2xl bg-[#0B0F19]/80 border border-white/[0.08] space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start space-x-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-[#00F2FE] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Email us directly</p>
                    <a
                      href="mailto:monixsoftwaresolutions@gmail.com"
                      className="text-sm font-semibold text-[#F8FAFC] hover:text-[#00F2FE] transition-colors truncate block"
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
                <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-[#00F2FE] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Based in</p>
                  <p className="text-sm font-semibold text-[#F8FAFC]">Tiruvannamalai, Tamil Nadu, India</p>
                  <p className="text-xs text-slate-400 mt-0.5">Govt. MSME Registered • Serving clients worldwide</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 pt-3 border-t border-white/[0.06] text-xs text-slate-400">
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
          </div>
        </div>
      </div>
    </section>
  );
};
