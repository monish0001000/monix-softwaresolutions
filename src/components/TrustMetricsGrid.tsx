import React from 'react';
import { Language } from '../types';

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
      sublabel: isTamil ? 'இந்திய அரசு பதிவு பெற்ற நிறுவனம்' : 'Official Govt. of India UDYAM enterprise',
    },
    {
      id: 'stack',
      value: '100/100',
      label: isTamil ? 'மின்னல் வேகம்' : 'Performance Score',
      sublabel: isTamil ? 'நவீன வேகமான கட்டமைப்பு' : 'Optimized for sub-second page loads',
    },
    {
      id: 'pricing',
      value: '₹4,999',
      label: isTamil ? 'தொடக்கக் கட்டணம்' : 'Starting Price',
      sublabel: isTamil ? 'வெளிப்படையான விலை' : 'Transparent pricing with zero hidden fees',
    },
    {
      id: 'delivery',
      value: 'Pan-India',
      label: isTamil ? 'நாடு முழுவதும்' : 'Global Delivery',
      sublabel: isTamil ? '28+ மாநிலங்கள் மற்றும் வெளிநாடுகள்' : 'Serving businesses & students worldwide',
    },
    {
      id: 'sla',
      value: '< 2 Hrs',
      label: isTamil ? 'உடனடி பதில்' : 'Fast Response',
      sublabel: isTamil ? 'நேரடி தொழில்நுட்ப ஆலோசனை' : 'Direct reply from our engineering team',
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#07090E] border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8">
          {metrics.map((item) => (
            <div key={item.id} className="space-y-1.5">
              <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                {item.value}
              </p>
              <p className="text-sm font-semibold text-[#00F2FE]">
                {item.label}
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                {item.sublabel}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
