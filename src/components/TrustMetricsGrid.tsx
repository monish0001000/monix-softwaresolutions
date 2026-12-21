import React from 'react';
import { Language } from '../types';
import { StaggerGrid, StaggerItem } from './ScrollReveal';

interface TrustMetricsGridProps {
  lang?: Language;
}

interface MetricItem {
  id: string;
  value: string;
  label: string;
  sublabel: string;
}

export const TrustMetricsGrid: React.FC<TrustMetricsGridProps> = ({ lang = 'en' }) => {
  const isTamil = lang === 'ta';

  const metrics: MetricItem[] = [
    {
      id: 'msme',
      value: 'MSME',
      label: isTamil ? 'அரசு அங்கீகாரம்' : 'Govt. Registered',
      sublabel: isTamil ? 'இந்திய அரசு பதிவு பெற்ற நிறுவனம்' : 'Official Govt. of India UDYAM',
    },
    {
      id: 'stack',
      value: '100/100',
      label: isTamil ? 'மின்னல் வேகம்' : 'Performance Score',
      sublabel: isTamil ? 'நவீன வேகமான கட்டமைப்பு' : 'Built for sub-second load',
    },
    {
      id: 'pricing',
      value: '₹4,999',
      label: isTamil ? 'தொடக்கக் கட்டணம்' : 'Starting Price',
      sublabel: isTamil ? 'வெளிப்படையான விலை' : 'Clear pricing, zero surprises',
    },
    {
      id: 'delivery',
      value: 'Global',
      label: isTamil ? 'நாடு முழுவதும்' : 'Pan-India & Global',
      sublabel: isTamil ? '28+ மாநிலங்கள் மற்றும் வெளிநாடுகள்' : 'Businesses & students worldwide',
    },
    {
      id: 'sla',
      value: '< 2 Hrs',
      label: isTamil ? 'உடனடி பதில்' : 'Fast Response',
      sublabel: isTamil ? 'நேரடி தொழில்நுட்ப ஆலோசனை' : 'Direct engineering reply',
    },
  ];

  return (
    <section className="py-10 sm:py-16">
      <div className="max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="aurora-card aurora-border-glow rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10">
          <StaggerGrid className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 lg:gap-8">
            {metrics.map((item) => (
              <StaggerItem
                key={item.id}
                className="space-y-1 text-center lg:text-left last:col-span-2 sm:last:col-span-1"
              >
                <p className="text-xl sm:text-3xl lg:text-4xl font-extrabold aurora-text tracking-tight">
                  {item.value}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-white">
                  {item.label}
                </p>
                <p className="text-[11px] sm:text-xs text-slate-400 leading-snug sm:leading-relaxed">
                  {item.sublabel}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
};
