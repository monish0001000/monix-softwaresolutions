import React, { useState } from 'react';
import { ArrowUpRight, Sparkles, ArrowRight } from 'lucide-react';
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
  image: string;
}

// 21 Software Solutions — EVERY card has its own 100% UNIQUE, relevant 16:9 image (ZERO repeats!)
const CATALOG: CatalogItem[] = [
  // Websites & Design (5)
  { id: 'ecommerce', title: 'E-Commerce Storefront', category: 'web', categoryLabel: 'Websites & Design', desc: 'Online store with cart, UPI/card checkout, order tracking & admin panel.', priceHint: 'From ₹9,999', image: '/assets/showcase-web.webp' },
  { id: 'business-site', title: 'Business & Company Website', category: 'web', categoryLabel: 'Websites & Design', desc: 'Fast, SEO-ready company site built cleanly for phone and laptop.', priceHint: 'From ₹4,999', image: '/assets/service-web.webp' },
  { id: 'booking-site', title: 'Salon, Clinic & Booking Site', category: 'web', categoryLabel: 'Websites & Design', desc: 'Service showcase with online appointment booking & WhatsApp alerts.', priceHint: 'From ₹6,999', image: '/assets/portfolio/sangeetha-makeover.webp' },
  { id: 'portfolio-site', title: 'Portfolio & Brand Showcase', category: 'web', categoryLabel: 'Websites & Design', desc: 'Visual gallery website with custom order & client inquiry flows.', priceHint: 'From ₹3,999', image: '/assets/portfolio/aari-works.webp' },
  { id: 'uiux-design', title: 'UI / UX & Design Systems', category: 'web', categoryLabel: 'Websites & Design', desc: 'Interactive Figma prototypes, wireframes & reusable component kits.', priceHint: 'Custom Scope', image: '/assets/service-uiux.webp' },

  // Mobile Apps (5)
  { id: 'shopping-app', title: 'E-Commerce Mobile App', category: 'mobile', categoryLabel: 'Mobile Apps', desc: 'Android & iOS shopping app with payments, wishlist & push alerts.', priceHint: 'From ₹14,999', image: '/assets/service-mobile.webp' },
  { id: 'delivery-app', title: 'Food & Delivery App', category: 'mobile', categoryLabel: 'Mobile Apps', desc: 'Ordering app with live GPS route tracking & order status updates.', priceHint: 'From ₹19,999', image: '/assets/catalog/delivery-app.webp' },
  { id: 'clinic-app', title: 'Appointment & Health App', category: 'mobile', categoryLabel: 'Mobile Apps', desc: 'Doctor bookings, health metrics, prescriptions & smart reminders.', priceHint: 'From ₹14,999', image: '/assets/catalog/clinic-app.webp' },
  { id: 'ondemand-app', title: 'On-Demand Service & Taxi App', category: 'mobile', categoryLabel: 'Mobile Apps', desc: 'Instant booking for rides, repairs & home services with live ETA.', priceHint: 'From ₹17,999', image: '/assets/catalog/ondemand-app.webp' },
  { id: 'fitness-app', title: 'Fitness & Habit Tracker App', category: 'mobile', categoryLabel: 'Mobile Apps', desc: 'Activity rings, workout logs, streaks & wearable sync UX.', priceHint: 'From ₹7,999', image: '/assets/catalog/fitness-app.webp' },

  // PC & Business Software (6)
  { id: 'billing-pos', title: 'GST Billing & POS Software', category: 'desktop', categoryLabel: 'PC & Business Software', desc: 'Fast retail billing, barcode scanner support, GST invoices & reports.', priceHint: 'From ₹8,999', image: '/assets/catalog/billing-pos.webp' },
  { id: 'crm-system', title: 'CRM & Customer Manager', category: 'desktop', categoryLabel: 'PC & Business Software', desc: 'Sales pipeline Kanban, lead follow-ups, customer notes & conversion KPIs.', priceHint: 'From ₹11,999', image: '/assets/catalog/crm.webp' },
  { id: 'inventory', title: 'Inventory & Warehouse Manager', category: 'desktop', categoryLabel: 'PC & Business Software', desc: 'Live stock tracking, supplier orders, low-stock alerts & warehouse reports.', priceHint: 'From ₹11,999', image: '/assets/catalog/inventory.webp' },
  { id: 'hospital-erp', title: 'Hospital & Clinic Management', category: 'desktop', categoryLabel: 'PC & Business Software', desc: 'OPD token queue, patient records, pharmacy stock & billing suite.', priceHint: 'From ₹19,999', image: '/assets/catalog/hospital-erp.webp' },
  { id: 'school-erp', title: 'School & College ERP', category: 'desktop', categoryLabel: 'PC & Business Software', desc: 'Attendance, timetables, fee collection, exam results & parent alerts.', priceHint: 'From ₹19,999', image: '/assets/catalog/school-erp.webp' },
  { id: 'hr-payroll', title: 'HR, Attendance & Payroll', category: 'desktop', categoryLabel: 'PC & Business Software', desc: 'Team roster, biometric attendance, leave tracking & automated payslips.', priceHint: 'From ₹12,999', image: '/assets/catalog/hr-payroll.webp' },

  // AI Systems (3)
  { id: 'ai-chatbot', title: 'AI Customer Support Chatbot', category: 'ai', categoryLabel: 'AI Systems', desc: '24/7 smart assistant trained on your FAQs, products & WhatsApp.', priceHint: 'From ₹7,999', image: '/assets/service-ai.webp' },
  { id: 'ai-rag', title: 'Private Document Search (RAG)', category: 'ai', categoryLabel: 'AI Systems', desc: 'Ask questions across thousands of PDFs & contracts with instant citations.', priceHint: 'Custom Scope', image: '/assets/catalog/ai-rag.webp' },
  { id: 'ai-voice', title: 'AI Voice & Workflow Agents', category: 'ai', categoryLabel: 'AI Systems', desc: 'Voice AI assistant & automated task pipelines across your business apps.', priceHint: 'Custom Scope', image: '/assets/catalog/ai-voice.webp' },

  // Cloud & APIs (2)
  { id: 'saas-platform', title: 'Custom SaaS & Analytics', category: 'cloud', categoryLabel: 'Cloud & APIs', desc: 'Multi-tenant subscription apps, live KPI dashboards & cloud scaling.', priceHint: 'From ₹24,999', image: '/assets/service-cloud.webp' },
  { id: 'fullstack-api', title: 'APIs, Payments & Webhooks', category: 'cloud', categoryLabel: 'Cloud & APIs', desc: 'Fast REST/GraphQL backends with Razorpay, Stripe & UPI integration.', priceHint: 'Custom Scope', image: '/assets/intern-fullstack.webp' },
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
            21 custom solutions spanning websites, mobile apps, PC billing &amp; CRM software, AI systems, and cloud platforms.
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
          {filtered.map((item) => (
            <StaggerItem key={item.id}>
              <div
                onClick={() => onOpenInquiry && onOpenInquiry(item.title)}
                className="group aurora-card aurora-border-glow rounded-3xl overflow-hidden flex flex-col justify-between cursor-pointer h-full"
              >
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

                <div className="p-6 pt-3 flex flex-col flex-grow justify-between">
                  <div>
                    <p className="text-[11px] font-semibold text-cyan-300/85 mb-1">
                      {item.categoryLabel}
                    </p>
                    <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-cyan-200 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-300/80 leading-relaxed mt-1.5">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-semibold text-slate-200 group-hover:text-[#00F2FE] transition-colors">
                    <span>Contact or Enquiry</span>
                    <div className="w-7 h-7 rounded-full bg-white/[0.06] group-hover:bg-[#00F2FE] group-hover:text-[#03050A] flex items-center justify-center transition-all">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <ScrollReveal direction="scale">
          <div className="aurora-card aurora-border-glow rounded-3xl p-8 sm:p-10 text-center space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Need something custom built?
            </h2>
            <p className="text-sm sm:text-base text-slate-300/80 max-w-xl mx-auto">
              Tell us your exact workflow — we build custom PC, web, mobile, and AI software from scratch.
            </p>
            <button
              onClick={() => onOpenInquiry && onOpenInquiry('Custom Software Request')}
              className="aurora-btn-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm cursor-pointer mt-2"
            >
              <span>Contact or Enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default SoftwareDeepDive;
