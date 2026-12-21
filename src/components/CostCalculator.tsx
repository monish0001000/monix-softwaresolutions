import React, { useState } from 'react';
import {
  Check,
  ShieldCheck,
  Clock,
  ArrowRight,
  Globe,
  Smartphone,
  GraduationCap,
  FileText,
  Sparkles,
  ShoppingCart,
  Bot,
  LayoutDashboard,
  Languages,
  Search,
  Zap,
  Bell,
  WifiOff,
  MapPin,
  Store,
  Fingerprint,
  BarChart3,
  Award,
  FileBadge,
  Users,
  BookOpen,
  Github,
  Cloud,
  Presentation,
  PlayCircle,
  Cpu,
  Shield,
} from 'lucide-react';
import { Language } from '../types';
import { ScrollReveal } from './ScrollReveal';

interface CostCalculatorProps {
  lang?: Language;
  onOpenInquiryWithEstimate?: (service: string, details: string) => void;
}

type ServiceCategoryKey = 'web' | 'mobile' | 'internship' | 'project';
type ScaleTierKey = 'starter' | 'pro' | 'enterprise';

interface FeatureItem {
  id: string;
  name: string;
  price: number;
  icon: React.ComponentType<{ className?: string }>;
}

interface TierInfo {
  title: string;
  price: number;
  label: string;
  timeline: string;
  perks: string[];
  popular?: boolean;
}

interface CategoryConfig {
  name: string;
  shortName: string;
  tagline: string;
  icon: React.ComponentType<{ className?: string }>;
  tiers: Record<ScaleTierKey, TierInfo>;
  features: FeatureItem[];
}

const CATEGORY_CONFIGS: Record<ServiceCategoryKey, CategoryConfig> = {
  web: {
    name: 'Website Development',
    shortName: 'Website',
    tagline: 'Launch a fast, mobile-first website that turns visitors into clients.',
    icon: Globe,
    tiers: {
      starter: {
        title: 'Launch',
        price: 4999,
        label: 'Clean business website',
        timeline: '5–7 days',
        perks: ['Up to 5 polished pages', 'Mobile & desktop responsive', 'WhatsApp & contact form'],
      },
      pro: {
        title: 'Growth',
        price: 11999,
        label: 'Brand site + dynamic features',
        timeline: '10–14 days',
        popular: true,
        perks: ['Custom UI & animations', 'Admin dashboard / CMS', 'SEO & speed optimization'],
      },
      enterprise: {
        title: 'Platform',
        price: 24999,
        label: 'Full-scale SaaS / web app',
        timeline: '3–4 weeks',
        perks: ['User auth & role portals', 'Cloud APIs & database', 'Dedicated post-launch SLA'],
      },
    },
    features: [
      { id: 'ecommerce', name: 'Online Store & Payments', price: 3500, icon: ShoppingCart },
      { id: 'ai', name: 'AI Chatbot Assistant', price: 4000, icon: Bot },
      { id: 'admin', name: 'Admin Panel (CMS)', price: 2500, icon: LayoutDashboard },
      { id: 'multilang', name: 'English + Tamil Toggle', price: 1500, icon: Languages },
      { id: 'seo', name: 'Advanced Google SEO', price: 1500, icon: Search },
      { id: 'express', name: '48-Hour Express Launch', price: 3000, icon: Zap },
    ],
  },
  mobile: {
    name: 'Mobile Applications',
    shortName: 'Mobile App',
    tagline: 'Smooth Android & iOS apps built for real customers and daily use.',
    icon: Smartphone,
    tiers: {
      starter: {
        title: 'MVP App',
        price: 7999,
        label: 'Core Android / iOS build',
        timeline: '10–14 days',
        perks: ['Clean native UI flows', 'Backend API integration', 'APK / TestFlight ready'],
      },
      pro: {
        title: 'Full App',
        price: 17999,
        label: 'Android & iOS with admin panel',
        timeline: '3–4 weeks',
        popular: true,
        perks: ['Cross-platform iOS + Android', 'Push alerts & user accounts', 'Admin web dashboard'],
      },
      enterprise: {
        title: 'Suite',
        price: 34999,
        label: 'Multi-role app ecosystem',
        timeline: '4–6 weeks',
        perks: ['Customer + Partner apps', 'Real-time tracking & chat', 'Cloud scaling & SLA'],
      },
    },
    features: [
      { id: 'push', name: 'Push Notifications', price: 2500, icon: Bell },
      { id: 'offline', name: 'Offline Mode & Sync', price: 2000, icon: WifiOff },
      { id: 'maps', name: 'Maps & Live GPS', price: 3500, icon: MapPin },
      { id: 'store', name: 'Play & App Store Launch', price: 3000, icon: Store },
      { id: 'biometric', name: 'Biometric Login', price: 2000, icon: Fingerprint },
      { id: 'analytics', name: 'Usage Analytics', price: 1800, icon: BarChart3 },
    ],
  },
  internship: {
    name: 'AI Internship',
    shortName: 'AI Internship',
    tagline: 'Learn by building real AI apps with live mentorship & MSME certification.',
    icon: GraduationCap,
    tiers: {
      starter: {
        title: '1-Month Track',
        price: 1499,
        label: 'Hands-on AI fundamentals',
        timeline: '4 weeks',
        perks: ['Live weekend workshops', '1 deployed mini project', 'Participation certificate'],
      },
      pro: {
        title: '2-Month Track',
        price: 2999,
        label: 'Full-stack AI & LLM systems',
        timeline: '8 weeks',
        popular: true,
        perks: ['2 live production projects', 'Code reviews & Git workflow', 'MSME verified certificate'],
      },
      enterprise: {
        title: '3-Month Master',
        price: 4999,
        label: 'Career-ready AI engineering',
        timeline: '12 weeks',
        perks: ['Capstone SaaS AI build', 'Official LOR + portfolio', '1-on-1 interview prep'],
      },
    },
    features: [
      { id: 'cert', name: 'MSME Verified Cert', price: 500, icon: Award },
      { id: 'lor', name: 'Recommendation Letter', price: 600, icon: FileBadge },
      { id: 'mentor', name: '1-on-1 Mentorship', price: 1000, icon: Users },
      { id: 'paper', name: 'IEEE Paper Guidance', price: 1200, icon: BookOpen },
      { id: 'resume', name: 'Resume & GitHub Review', price: 700, icon: Github },
      { id: 'hosting', name: 'Live Cloud Deployment', price: 800, icon: Cloud },
    ],
  },
  project: {
    name: 'IEEE & Academic Projects',
    shortName: 'IEEE Project',
    tagline: 'Complete final-year project packages ready for demo, viva & publication.',
    icon: FileText,
    tiers: {
      starter: {
        title: 'Mini Project',
        price: 2999,
        label: 'Working demo + PPT',
        timeline: '3–5 days',
        perks: ['Tested source code', 'Abstract & slide deck', 'Remote setup help'],
      },
      pro: {
        title: 'Major IEEE',
        price: 5999,
        label: 'Full build + 50-page report',
        timeline: '5–10 days',
        popular: true,
        perks: ['Complete full-stack / ML code', 'University format report', 'Viva Q&A + live demo'],
      },
      enterprise: {
        title: 'Research Pack',
        price: 12999,
        label: 'Custom R&D + IEEE paper',
        timeline: '2–3 weeks',
        perks: ['Novel architecture & dataset', 'IEEE paper drafting support', 'Priority mentorship'],
      },
    },
    features: [
      { id: 'synopsis', name: 'Synopsis & Viva PPT', price: 1000, icon: Presentation },
      { id: 'execution', name: 'Live Code Walkthrough', price: 1500, icon: PlayCircle },
      { id: 'paper_pub', name: 'IEEE Paper Support', price: 2500, icon: BookOpen },
      { id: 'hardware', name: 'IoT / Sensor Setup', price: 3000, icon: Cpu },
      { id: 'express_proj', name: 'Urgent 48h Delivery', price: 2000, icon: Zap },
      { id: 'plagiarism', name: 'Plagiarism-Free Report', price: 1200, icon: Shield },
    ],
  },
};

export const CostCalculator: React.FC<CostCalculatorProps> = ({
  onOpenInquiryWithEstimate,
}) => {
  const [serviceType, setServiceType] = useState<ServiceCategoryKey>('web');
  const [scale, setScale] = useState<ScaleTierKey>('pro');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['admin', 'seo']);

  const currentConfig = CATEGORY_CONFIGS[serviceType];
  const activeTier = currentConfig.tiers[scale];

  const handleCategoryChange = (newType: ServiceCategoryKey) => {
    setServiceType(newType);
    setSelectedFeatures(CATEGORY_CONFIGS[newType].features.slice(0, 2).map((f) => f.id));
  };

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const addOnTotal = selectedFeatures.reduce((acc, featId) => {
    const feat = currentConfig.features.find((f) => f.id === featId);
    return acc + (feat ? feat.price : 0);
  }, 0);
  const totalEstimate = activeTier.price + addOnTotal;

  const handleRequestQuote = () => {
    const featNames = selectedFeatures
      .map((fId) => currentConfig.features.find((item) => item.id === fId)?.name)
      .filter(Boolean)
      .join(', ');

    const details = `Plan: ${activeTier.title} (${activeTier.label}) | Timeline: ${activeTier.timeline} | Est. Investment: ~₹${totalEstimate.toLocaleString('en-IN')} | Boosts: ${featNames || 'Standard package'}`;

    if (onOpenInquiryWithEstimate) {
      onOpenInquiryWithEstimate(currentConfig.name, details);
    }
  };

  return (
    <section id="pricing-calculator" className="relative w-full text-[#F0F6FC] py-11 sm:py-16 lg:py-24">
      <div className="relative max-w-6xl w-full mx-auto px-3.5 sm:px-6 lg:px-8">
        {/* Centered Header + Clean Segmented Category Switcher */}
        <ScrollReveal direction="up" className="text-center max-w-2xl mx-auto mb-7 sm:mb-11">
          <span className="aurora-pill inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold tracking-wide mb-3 sm:mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Plan Your Build</span>
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight leading-tight">
            Shape your project <span className="aurora-text">in seconds.</span>
          </h2>
          <p className="text-xs sm:text-base text-slate-300/80 mt-2.5 sm:mt-3 leading-relaxed">
            Pick what you&apos;re building and see what&apos;s included, your launch timeline, and a rough budget.
          </p>

          {/* Clean 2x2 Grid on Mobile -> Pill Bar on Tablet/Desktop */}
          <div className="mt-5 sm:mt-7 grid grid-cols-2 sm:inline-flex sm:flex-wrap justify-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-[#080D1C]/85 border border-white/10 backdrop-blur-xl shadow-xl">
            {(['web', 'mobile', 'internship', 'project'] as ServiceCategoryKey[]).map((key) => {
              const cfg = CATEGORY_CONFIGS[key];
              const Icon = cfg.icon;
              const isActive = serviceType === key;
              return (
                <button
                  key={key}
                  onClick={() => handleCategoryChange(key)}
                  className={`justify-center px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-1.5 sm:gap-2 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'aurora-btn-primary shadow-md'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span>{cfg.shortName}</span>
                </button>
              );
            })}
          </div>
          <p className="text-xs sm:text-sm text-cyan-200/75 mt-3 sm:mt-4">
            {currentConfig.tagline}
          </p>
        </ScrollReveal>

        {/* 3 Visual Plan Tier Cards: Swipeable Peek Row on Mobile -> 3-Col Grid on Desktop */}
        <ScrollReveal direction="up" delay={0.05}>
          <p className="md:hidden text-center text-[10.5px] font-medium text-cyan-200/70 mb-2">
            &larr; Swipe to compare plans &rarr;
          </p>
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 -mx-3.5 px-3.5 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible no-scrollbar mb-5 sm:mb-7">
            {(['starter', 'pro', 'enterprise'] as ScaleTierKey[]).map((key) => {
              const tier = currentConfig.tiers[key];
              const isSelected = scale === key;
              return (
                <button
                  key={key}
                  onClick={() => setScale(key)}
                  className={`relative w-[76vw] max-w-[270px] shrink-0 snap-center md:w-auto md:max-w-none rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-7 text-left transition-all duration-300 cursor-pointer flex flex-col justify-between overflow-hidden ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#0A1830]/95 via-[#071124]/95 to-[#0D1030]/95 border border-[#00F2FE]/60 shadow-[0_20px_50px_-20px_rgba(0,242,254,0.35)] md:-translate-y-1'
                      : 'aurora-card md:hover:-translate-y-0.5'
                  }`}
                >
                  {tier.popular && (
                    <span className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-gradient-to-r from-[#00F2FE]/20 to-[#4F7CFF]/25 border border-[#00F2FE]/40 text-cyan-200">
                      Most Chosen
                    </span>
                  )}

                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-slate-400 mb-2 sm:mb-3">
                      <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#00F2FE]" />
                      <span>{tier.timeline}</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                      {tier.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300/80 mt-0.5 sm:mt-1">
                      {tier.label}
                    </p>

                    <ul className="mt-3.5 sm:mt-5 space-y-2 sm:space-y-2.5">
                      {tier.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2 text-[11.5px] sm:text-sm text-slate-200">
                          <span className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${isSelected ? 'bg-[#00F2FE] text-[#03050A]' : 'bg-white/10 text-[#00F2FE]'}`}>
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-white/[0.08] flex items-center justify-between">
                    <span className="text-[11px] sm:text-xs text-slate-400">Starts around</span>
                    <span className={`text-base sm:text-lg font-extrabold ${isSelected ? 'aurora-text' : 'text-white'}`}>
                      ₹{tier.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Optional Boosts + Sleek Summary Action Bar */}
        <ScrollReveal direction="scale" delay={0.1}>
          <div className="rounded-2xl sm:rounded-3xl aurora-card aurora-border-glow p-4 sm:p-6 lg:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-center">
              {/* Compact 2-col Boosts on Mobile -> Flex Pills on Desktop */}
              <div className="lg:col-span-7">
                <p className="text-[11px] sm:text-xs font-semibold text-cyan-200 uppercase tracking-wider mb-3">
                  Optional boosts <span className="text-slate-400 font-normal normal-case">(tap to add)</span>
                </p>
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-2.5">
                  {currentConfig.features.map((feat) => {
                    const Icon = feat.icon;
                    const isChecked = selectedFeatures.includes(feat.id);
                    return (
                      <button
                        key={feat.id}
                        onClick={() => toggleFeature(feat.id)}
                        className={`inline-flex items-center justify-start gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 sm:py-2.5 rounded-xl sm:rounded-full text-[11px] sm:text-sm font-medium transition-all duration-200 cursor-pointer border text-left ${
                          isChecked
                            ? 'bg-gradient-to-r from-[#00F2FE]/20 to-[#4F7CFF]/20 border-[#00F2FE]/55 text-white shadow-[0_6px_18px_-8px_rgba(0,242,254,0.45)]'
                            : 'bg-[#03050A]/55 border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <Icon className={`w-3.5 h-3.5 shrink-0 ${isChecked ? 'text-[#00F2FE]' : 'text-slate-400'}`} />
                        <span className="truncate sm:whitespace-nowrap">{feat.name}</span>
                        {isChecked && <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#00F2FE] shrink-0 ml-auto sm:ml-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Clean Live Summary + CTA */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-3.5 sm:gap-4 p-4 sm:p-6 rounded-2xl bg-[#03050A]/65 border border-white/[0.08]">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Your Build Summary
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-white mt-0.5 truncate">
                      {currentConfig.shortName} &middot; {activeTier.title}
                    </p>
                    <p className="text-[11px] sm:text-xs text-cyan-200/80 mt-0.5 flex items-center gap-1.5">
                      <Clock className="w-3 h-3 shrink-0" />
                      <span>Ready in {activeTier.timeline}</span>
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-[10px] sm:text-[11px] text-slate-400">Est. range</p>
                    <p className="text-xl sm:text-3xl font-extrabold aurora-text tracking-tight leading-none mt-0.5">
                      ~₹{totalEstimate.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10.5px] sm:text-[11px] text-slate-400 pt-2 border-t border-white/[0.06]">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>100% ownership &bull; Free quote</span>
                  </span>
                  <span className="shrink-0">{selectedFeatures.length} boost{selectedFeatures.length === 1 ? '' : 's'}</span>
                </div>

                <button
                  onClick={handleRequestQuote}
                  className="aurora-btn-primary w-full py-3 sm:py-3.5 px-6 rounded-full font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Start This Build</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
