import React, { useState } from 'react';
import {
  ArrowUpRight,
  Sparkles,
  ArrowRight,
  Globe,
  ShoppingBag,
  Calendar,
  UserCheck,
  Palette,
  Smartphone,
  Truck,
  HeartPulse,
  Wrench,
  Dumbbell,
  Receipt,
  Users,
  Boxes,
  Hospital,
  GraduationCap,
  Calculator,
  Bot,
  FileSearch,
  Mic,
  Cloud,
  Server,
  BarChart3,
  CreditCard,
} from 'lucide-react';
import { Language } from '../types';
import { ScrollReveal, StaggerGrid, StaggerItem } from './ScrollReveal';

export interface SoftwareDeepDiveProps {
  lang?: Language;
  onOpenInquiry?: (solutionTitle: string) => void;
  onBackToHome?: () => void;
}

type CategoryKey = 'all' | 'web' | 'mobile' | 'desktop' | 'ai' | 'cloud';

interface CatalogItem {
  id: string;
  title: string;
  category: Exclude<CategoryKey, 'all'>;
  categoryLabel: string;
  desc: string;
  priceHint: string;
  icon: React.ComponentType<{ className?: string }>;
  image?: string;
  accent: string;
}

const CATALOG: CatalogItem[] = [
  // Websites & Design (5)
  { id: 'ecommerce', title: 'E-Commerce Storefront', category: 'web', categoryLabel: 'Websites & Design', desc: 'Complete online store with cart, UPI/card payments, order tracking & admin panel.', priceHint: 'From ₹9,999', icon: ShoppingBag, image: '/assets/showcase-web.webp', accent: 'from-cyan-500/20 to-blue-500/10' },
  { id: 'business-site', title: 'Business & Company Website', category: 'web', categoryLabel: 'Websites & Design', desc: 'Clean, SEO-ready website that builds instant trust on both phone and laptop.', priceHint: 'From ₹4,999', icon: Globe, image: '/assets/service-web.webp', accent: 'from-sky-500/20 to-indigo-500/10' },
  { id: 'booking-site', title: 'Salon, Clinic & Booking Site', category: 'web', categoryLabel: 'Websites & Design', desc: 'Service gallery with instant appointment booking and WhatsApp confirmation.', priceHint: 'From ₹6,999', icon: Calendar, image: '/assets/portfolio/sangeetha-makeover.webp', accent: 'from-emerald-500/20 to-cyan-500/10' },
  { id: 'portfolio-site', title: 'Portfolio & Brand Showcase', category: 'web', categoryLabel: 'Websites & Design', desc: 'Custom visual storytelling site with galleries and order/inquiry forms.', priceHint: 'From ₹3,999', icon: UserCheck, image: '/assets/portfolio/aari-works.webp', accent: 'from-amber-500/15 to-cyan-500/10' },
  { id: 'uiux-design', title: 'UI / UX & Design Systems', category: 'web', categoryLabel: 'Websites & Design', desc: 'Modern Figma prototypes, wireframes, and reusable component libraries.', priceHint: 'Custom Scope', icon: Palette, image: '/assets/service-uiux.webp', accent: 'from-indigo-500/20 to-cyan-500/10' },

  // Mobile Apps (4)
  { id: 'shopping-app', title: 'E-Commerce Mobile App', category: 'mobile', categoryLabel: 'Mobile Apps', desc: 'Smooth Android & iOS shopping app with payments, wishlist & push alerts.', priceHint: 'From ₹14,999', icon: Smartphone, image: '/assets/service-mobile.webp', accent: 'from-cyan-500/20 to-indigo-500/10' },
  { id: 'delivery-app', title: 'Food & Delivery App', category: 'mobile', categoryLabel: 'Mobile Apps', desc: 'Customer ordering, rider GPS tracking, and restaurant partner app suite.', priceHint: 'From ₹19,999', icon: Truck, accent: 'from-blue-500/20 to-cyan-500/10' },
  { id: 'clinic-app', title: 'Appointment & Health App', category: 'mobile', categoryLabel: 'Mobile Apps', desc: 'Book doctors, store prescriptions, and send automated reminders.', priceHint: 'From ₹14,999', icon: HeartPulse, accent: 'from-emerald-500/20 to-blue-500/10' },
  { id: 'ondemand-app', title: 'On-Demand Service App', category: 'mobile', categoryLabel: 'Mobile Apps', desc: 'Home repair, taxi, salon, or tutoring booking app with live status.', priceHint: 'From ₹17,999', icon: Wrench, accent: 'from-indigo-500/20 to-blue-500/10' },
  { id: 'fitness-app', title: 'Fitness & Habit Tracker App', category: 'mobile', categoryLabel: 'Mobile Apps', desc: 'Daily goals, streaks, workout logs, and subscription-ready mobile UX.', priceHint: 'From ₹7,999', icon: Dumbbell, accent: 'from-sky-500/20 to-emerald-500/10' },

  // PC & Business Software (6 — NEW!)
  { id: 'billing-pos', title: 'GST Billing & POS Software', category: 'desktop', categoryLabel: 'PC & Business Software', desc: 'Fast retail billing, barcode scanning, GST invoices, and daily profit reports.', priceHint: 'From ₹8,999', icon: Receipt, accent: 'from-cyan-500/22 to-emerald-500/10' },
  { id: 'crm-system', title: 'CRM & Customer Manager', category: 'desktop', categoryLabel: 'PC & Business Software', desc: 'Track leads, follow-ups, call notes, invoices, and team sales pipelines.', priceHint: 'From ₹11,999', icon: Users, accent: 'from-blue-500/22 to-indigo-500/10' },
  { id: 'inventory', title: 'Inventory & Warehouse Manager', category: 'desktop', categoryLabel: 'PC & Business Software', desc: 'Real-time stock alerts, supplier orders, batch tracking & warehouse reports.', priceHint: 'From ₹11,999', icon: Boxes, accent: 'from-indigo-500/22 to-cyan-500/10' },
  { id: 'hospital-erp', title: 'Hospital & Clinic Management', category: 'desktop', categoryLabel: 'PC & Business Software', desc: 'OPD tokens, patient records, pharmacy stock, lab reports & billing in one app.', priceHint: 'From ₹19,999', icon: Hospital, accent: 'from-emerald-500/22 to-sky-500/10' },
  { id: 'school-erp', title: 'School & College ERP', category: 'desktop', categoryLabel: 'PC & Business Software', desc: 'Attendance, fee collection, exam results, timetables & parent alerts.', priceHint: 'From ₹19,999', icon: GraduationCap, accent: 'from-sky-500/22 to-indigo-500/10' },
  { id: 'hr-payroll', title: 'HR, Attendance & Payroll', category: 'desktop', categoryLabel: 'PC & Business Software', desc: 'Employee database, leave approvals, biometric sync & automated payslips.', priceHint: 'From ₹12,999', icon: Calculator, accent: 'from-cyan-500/20 to-blue-500/10' },

  // AI Systems (3)
  { id: 'ai-chatbot', title: 'AI Customer Support Chatbot', category: 'ai', categoryLabel: 'AI Systems', desc: '24/7 smart assistant trained on your business FAQs, products & WhatsApp.', priceHint: 'From ₹7,999', icon: Bot, image: '/assets/service-ai.webp', accent: 'from-cyan-500/22 to-indigo-500/12' },
  { id: 'ai-rag', title: 'Private Document Search (RAG)', category: 'ai', categoryLabel: 'AI Systems', desc: 'Chat with thousands of PDFs, contracts & company docs with instant citations.', priceHint: 'Custom Scope', icon: FileSearch, accent: 'from-indigo-500/22 to-cyan-500/10' },
  { id: 'ai-voice', title: 'AI Voice & Workflow Agents', category: 'ai', categoryLabel: 'AI Systems', desc: 'Automate lead calls, email replies, summaries & CRM updates automatically.', priceHint: 'Custom Scope', icon: Mic, accent: 'from-sky-500/22 to-blue-500/12' },

  // Cloud & APIs (4)
  { id: 'saas-platform', title: 'Custom SaaS Platform', category: 'cloud', categoryLabel: 'Cloud & APIs', desc: 'Multi-tenant subscription software with auth, billing & analytics dashboard.', priceHint: 'From ₹24,999', icon: Cloud, image: '/assets/service-cloud.webp', accent: 'from-blue-500/22 to-indigo-500/10' },
  { id: 'fullstack-api', title: 'REST / GraphQL Backend APIs', category: 'cloud', categoryLabel: 'Cloud & APIs', desc: 'Fast, secure backend services powering web apps, mobile apps & partners.', priceHint: 'Custom Scope', icon: Server, image: '/assets/intern-fullstack.webp', accent: 'from-cyan-500/20 to-indigo-500/10' },
  { id: 'analytics-hub', title: 'Real-Time Analytics Dashboard', category: 'cloud', categoryLabel: 'Cloud & APIs', desc: 'Live KPI monitoring, sales charts, user activity & exportable PDF reports.', priceHint: 'From ₹9,999', icon: BarChart3, accent: 'from-emerald-500/20 to-cyan-500/10' },
  { id: 'payment-hub', title: 'Payment & Webhook Gateway', category: 'cloud', categoryLabel: 'Cloud & APIs', desc: 'Razorpay, Stripe, UPI subscriptions, auto-receipts & invoicing pipelines.', priceHint: 'From ₹4,999', icon: CreditCard, accent: 'from-indigo-500/20 to-sky-500/10' },
];

const FILTERS: { id: CategoryKey; label: string }[] = [
  { id: 'all', label: `All (${CATALOG.length})` },
  { id: 'web', label: 'Websites & Design' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'desktop', label: 'PC & Business Software' },
  { id: 'ai', label: 'AI Systems' },
  { id: 'cloud', label: 'Cloud & APIs' },
];

export const SoftwareDeepDive: React.FC<SoftwareDeepDiveProps> = ({ onOpenInquiry }) => {
  const [filter, setFilter] = useState<CategoryKey>('all');
  const filtered = filter === 'all' ? CATALOG : CATALOG.filter((i) => i.category === filter);

  return (
    <div className="monix-aurora-canvas text-[#F0F6FC] min-h-screen pb-24">
      <div className="relative pt-16 sm:pt-24 pb-10 sm:pb-14">
        <ScrollReveal direction="up" className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <span className="aurora-pill inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Complete Software Catalog</span>
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
            If You Can Imagine It, <span className="aurora-text">We Can Build It.</span>
          </h1>

          <p className="text-sm sm:text-lg text-slate-300/85 max-w-2xl mx-auto leading-relaxed">
            Websites, mobile apps, desktop billing &amp; CRM software, AI assistants, and cloud platforms — built custom for your exact business.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  filter === f.id
                    ? 'aurora-btn-primary'
                    : 'bg-[#080D1C]/80 text-slate-300 border border-white/10 hover:text-white hover:border-cyan-400/35'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </ScrollReveal>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.id}>
                <div
                  onClick={() => onOpenInquiry && onOpenInquiry(item.title)}
                  className="group aurora-card aurora-border-glow rounded-3xl overflow-hidden flex flex-col justify-between cursor-pointer h-full"
                >
                  {item.image ? (
                    <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#03050A]">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060B18] via-[#060B18]/15 to-transparent" />
                      <span className="aurora-pill backdrop-blur-md absolute top-3.5 right-3.5 text-[11px] font-semibold px-3 py-1 rounded-full">
                        {item.priceHint}
                      </span>
                    </div>
                  ) : (
                    <div className={`relative w-full px-6 pt-6 pb-2 flex items-center justify-between bg-gradient-to-br ${item.accent}`}>
                      <div className="w-12 h-12 rounded-2xl bg-[#03050A]/70 border border-white/12 flex items-center justify-center text-[#00F2FE] group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="aurora-pill text-[11px] font-semibold px-3 py-1 rounded-full">
                        {item.priceHint}
                      </span>
                    </div>
                  )}

                  <div className="p-6 pt-4 flex flex-col flex-grow justify-between">
                    <div>
                      <p className="text-[11px] font-semibold text-cyan-300/80 mb-1">
                        {item.categoryLabel}
                      </p>
                      <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-cyan-200 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-300/80 leading-relaxed mt-2">
                        {item.desc}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-semibold text-slate-200 group-hover:text-[#00F2FE] transition-colors">
                      <span>Request quote</span>
                      <div className="w-7 h-7 rounded-full bg-white/[0.06] group-hover:bg-[#00F2FE] group-hover:text-[#03050A] flex items-center justify-center transition-all">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <ScrollReveal direction="scale">
          <div className="aurora-card aurora-border-glow rounded-3xl p-8 sm:p-10 text-center space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Don&apos;t see your exact software listed?
            </h2>
            <p className="text-sm sm:text-base text-slate-300/80 max-w-xl mx-auto">
              Tell us your workflow — we design and build custom PC, web, mobile, and AI software from scratch.
            </p>
            <button
              onClick={() => onOpenInquiry && onOpenInquiry('Custom Software Request')}
              className="aurora-btn-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm cursor-pointer mt-2"
            >
              <span>Request Custom Software</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default SoftwareDeepDive;
