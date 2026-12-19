import React, { useState } from 'react';
import { Check, ShieldCheck, Clock, ArrowRight, Sparkles } from 'lucide-react';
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
}

interface CategoryConfig {
  name: string;
  starter: { price: number; label: string };
  pro: { price: number; label: string };
  enterprise: { price: number; label: string };
  features: FeatureItem[];
}

const CATEGORY_CONFIGS: Record<ServiceCategoryKey, CategoryConfig> = {
  web: {
    name: 'Website Development',
    starter: { price: 4999, label: 'Starter Business Website' },
    pro: { price: 11999, label: 'Professional Company Portal' },
    enterprise: { price: 24999, label: 'Custom SaaS / Web Platform' },
    features: [
      { id: 'ecommerce', name: 'Online Store & Payments', price: 3500 },
      { id: 'ai', name: 'AI Chatbot Assistant', price: 4000 },
      { id: 'admin', name: 'Admin Dashboard (CMS)', price: 2500 },
      { id: 'multilang', name: 'Multi-Language (EN / TA)', price: 1500 },
      { id: 'seo', name: 'Google SEO Optimization', price: 1500 },
      { id: 'express', name: '48-Hour Express Delivery', price: 3000 },
    ],
  },
  mobile: {
    name: 'Mobile Applications',
    starter: { price: 7999, label: 'Starter Android / iOS App' },
    pro: { price: 17999, label: 'Full iOS & Android App' },
    enterprise: { price: 34999, label: 'Enterprise App + Cloud API' },
    features: [
      { id: 'push', name: 'Push Notifications', price: 2500 },
      { id: 'offline', name: 'Offline Mode & Sync', price: 2000 },
      { id: 'maps', name: 'Google Maps & Live GPS', price: 3500 },
      { id: 'store', name: 'Play Store & App Store Setup', price: 3000 },
      { id: 'biometric', name: 'Fingerprint / Face Login', price: 2000 },
      { id: 'analytics', name: 'Usage Analytics Dashboard', price: 1800 },
    ],
  },
  internship: {
    name: 'AI Internship',
    starter: { price: 1499, label: '1-Month Fast-Track Program' },
    pro: { price: 2999, label: '2-Month Full-Stack AI Program' },
    enterprise: { price: 4999, label: '3-Month Master + LOR & Cert' },
    features: [
      { id: 'cert', name: 'Govt. MSME Verified Certificate', price: 500 },
      { id: 'lor', name: 'Letter of Recommendation (LOR)', price: 600 },
      { id: 'mentor', name: '1-on-1 Senior Mentorship', price: 1000 },
      { id: 'paper', name: 'IEEE Paper Writing Guidance', price: 1200 },
      { id: 'resume', name: 'Resume & GitHub Review', price: 700 },
      { id: 'hosting', name: 'Live Cloud Deployment', price: 800 },
    ],
  },
  project: {
    name: 'IEEE & Academic Projects',
    starter: { price: 2999, label: 'Mini Project + Abstract + PPT' },
    pro: { price: 5999, label: 'Major IEEE Project + Full Report' },
    enterprise: { price: 12999, label: 'Custom Research + Paper Support' },
    features: [
      { id: 'synopsis', name: 'Synopsis & Viva PPT', price: 1000 },
      { id: 'execution', name: 'Live Code Walkthrough', price: 1500 },
      { id: 'paper_pub', name: 'IEEE Paper Writing Support', price: 2500 },
      { id: 'hardware', name: 'IoT / Sensor Integration', price: 3000 },
      { id: 'express_proj', name: 'Urgent 48-Hour Delivery', price: 2000 },
      { id: 'plagiarism', name: 'Plagiarism-Free Report', price: 1200 },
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

  const handleCategoryChange = (newType: ServiceCategoryKey) => {
    setServiceType(newType);
    setSelectedFeatures(CATEGORY_CONFIGS[newType].features.slice(0, 2).map((f) => f.id));
  };

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const totalEstimate =
    currentConfig[scale].price +
    selectedFeatures.reduce((acc, featId) => {
      const feat = currentConfig.features.find((f) => f.id === featId);
      return acc + (feat ? feat.price : 0);
    }, 0);

  const handleRequestQuote = () => {
    const featNames = selectedFeatures
      .map((fId) => currentConfig.features.find((item) => item.id === fId)?.name)
      .filter(Boolean)
      .join(', ');

    const tierObj = currentConfig[scale];
    const details = `Estimated Budget: ~ ₹${totalEstimate.toLocaleString('en-IN')} | Tier: ${scale.toUpperCase()} (${tierObj.label}) | Add-ons: ${featNames || 'None'}`;

    if (onOpenInquiryWithEstimate) {
      onOpenInquiryWithEstimate(currentConfig.name, details);
    }
  };

  return (
    <section id="pricing-calculator" className="relative w-full text-[#F0F6FC] py-20 sm:py-28">
      <div className="relative max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="max-w-2xl mb-10 sm:mb-14">
          <span className="aurora-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Transparent Pricing</span>
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#F0F6FC] tracking-tight">
            Estimate your project cost <span className="aurora-text">in seconds.</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300/80 mt-3 leading-relaxed">
            Pick what you need below to see an instant estimate before we talk.
          </p>
        </ScrollReveal>

        <ScrollReveal direction="scale" delay={0.08}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 space-y-6 p-6 sm:p-8 rounded-3xl aurora-card aurora-border-glow">
              <div>
                <label className="text-xs font-semibold text-cyan-200 uppercase tracking-wider block mb-3">
                  1. What are you looking for?
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { id: 'web', name: 'Website' },
                    { id: 'mobile', name: 'Mobile App' },
                    { id: 'internship', name: 'AI Internship' },
                    { id: 'project', name: 'IEEE Project' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleCategoryChange(item.id as ServiceCategoryKey)}
                      className={`px-3 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer text-center ${
                        serviceType === item.id
                          ? 'aurora-btn-primary'
                          : 'bg-[#03050A]/55 text-slate-300 border border-white/10 hover:border-cyan-400/35 hover:text-white'
                      }`}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-cyan-200 uppercase tracking-wider block mb-3">
                  2. Choose a plan
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'starter', title: 'Starter', cfg: currentConfig.starter },
                    { id: 'pro', title: 'Recommended', cfg: currentConfig.pro },
                    { id: 'enterprise', title: 'Custom Scale', cfg: currentConfig.enterprise },
                  ].map((tier) => (
                    <button
                      key={tier.id}
                      onClick={() => setScale(tier.id as ScaleTierKey)}
                      className={`p-4 rounded-2xl text-left transition-all border cursor-pointer flex flex-col justify-between ${
                        scale === tier.id
                          ? 'bg-gradient-to-br from-cyan-400/15 to-indigo-500/15 border-[#00F2FE]/55 shadow-[0_10px_28px_-12px_rgba(0,242,254,0.35)]'
                          : 'bg-[#03050A]/50 border-white/10 hover:border-white/25'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-bold text-white">{tier.title}</span>
                          {scale === tier.id && <Check className="w-4 h-4 text-[#00F2FE] shrink-0" />}
                        </div>
                        <p className="text-xs text-slate-300/80 leading-snug">{tier.cfg.label}</p>
                      </div>
                      <div className="mt-3 pt-2.5 border-t border-white/[0.08] text-[#00F2FE] text-sm font-bold">
                        ₹{tier.cfg.price.toLocaleString('en-IN')}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-cyan-200 uppercase tracking-wider block mb-3">
                  3. Optional add-ons
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {currentConfig.features.map((feat) => {
                    const isChecked = selectedFeatures.includes(feat.id);
                    return (
                      <button
                        key={feat.id}
                        onClick={() => toggleFeature(feat.id)}
                        className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                          isChecked
                            ? 'bg-gradient-to-r from-cyan-400/12 to-indigo-500/10 border-[#00F2FE]/45 text-white'
                            : 'bg-[#03050A]/45 border-white/[0.08] text-slate-300/80 hover:border-white/20 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center space-x-2.5 min-w-0">
                          <div
                            className={`w-4 h-4 rounded flex items-center justify-center shrink-0 transition-colors ${
                              isChecked ? 'bg-[#00F2FE] text-[#03050A]' : 'border border-slate-500'
                            }`}
                          >
                            {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <span className="text-xs sm:text-sm font-medium truncate">{feat.name}</span>
                        </div>
                        <span className="text-xs font-semibold text-cyan-200 shrink-0">
                          +₹{feat.price.toLocaleString('en-IN')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="p-6 sm:p-8 rounded-3xl aurora-card aurora-border-glow space-y-5 lg:sticky lg:top-24">
                <div>
                  <p className="text-xs font-semibold text-[#00F2FE] uppercase tracking-wider">
                    Estimated Total
                  </p>
                  <div className="mt-2 flex items-baseline space-x-2">
                    <span className="text-3xl sm:text-4xl font-extrabold aurora-text tracking-tight">
                      ₹{totalEstimate.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-slate-400">approx.</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#03050A]/65 border border-white/[0.08] space-y-2 text-xs">
                  <div className="flex justify-between text-slate-300 pb-2 border-b border-white/[0.06]">
                    <span className="truncate pr-2">{currentConfig.name}</span>
                    <span className="text-white font-semibold shrink-0">₹{currentConfig[scale].price.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Add-ons ({selectedFeatures.length})</span>
                    <span className="text-cyan-200 font-semibold">
                      +₹{selectedFeatures
                        .reduce((acc, fId) => acc + (currentConfig.features.find((f) => f.id === fId)?.price || 0), 0)
                        .toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-slate-300/90">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>No hidden fees • 100% code ownership</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-[#00F2FE] shrink-0" />
                    <span>Detailed quote sent within 2 hours</span>
                  </div>
                </div>

                <button
                  onClick={handleRequestQuote}
                  className="aurora-btn-primary w-full py-3.5 px-5 rounded-full font-bold text-sm flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>Get Exact Quote</span>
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
