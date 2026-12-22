import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowRight, Terminal, Check } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { MetricsBentoStrip } from './MetricsBentoStrip';

export interface HeroSectionProps {
  lang?: Language;
  onExploreServices?: () => void;
  onOpenInquiry?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang = 'en',
  onExploreServices,
  onOpenInquiry,
}) => {
  const t = translations[lang] || translations.en;

  // Local responsive background video paths + offline-safe local Cache Storage download
  const mobileVideoSrc = '/assets/bg-mob.mp4';
  const desktopVideoSrc = '/assets/bg-pc.mp4';
  const [cachedMobileSrc, setCachedMobileSrc] = useState<string | null>(null);
  const [cachedDesktopSrc, setCachedDesktopSrc] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let createdObjectUrl: string | null = null;
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const targetSrc = isMobile ? mobileVideoSrc : desktopVideoSrc;

    const cacheLocally = async () => {
      if (typeof window === 'undefined' || !('caches' in window)) return;
      try {
        const cache = await caches.open('monix-media-v1');
        let res = await cache.match(targetSrc);
        if (!res && navigator.onLine) {
          const networkRes = await fetch(targetSrc, { credentials: 'same-origin' });
          if (networkRes.ok) {
            await cache.put(targetSrc, networkRes.clone());
            res = networkRes;
          }
        }
        if (res && !cancelled) {
          const blob = await res.blob();
          if (cancelled) return;
          createdObjectUrl = URL.createObjectURL(blob);
          if (isMobile) setCachedMobileSrc(createdObjectUrl);
          else setCachedDesktopSrc(createdObjectUrl);
        }
      } catch {
        // Streaming fallback continues uninterrupted
      }
    };

    // Delay background download slightly so first paint & interactivity stay lightning fast
    const t = setTimeout(cacheLocally, 800);
    return () => {
      cancelled = true;
      clearTimeout(t);
      if (createdObjectUrl) URL.revokeObjectURL(createdObjectUrl);
    };
  }, []);

  // Magnetic cursor interaction physics for the Primary CTA button
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const magneticX = useSpring(mouseX, springConfig);
  const magneticY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ctaRef.current) return;
    const { left, top, width, height } = ctaRef.current.getBoundingClientRect();
    const x = e.clientX - (left + width / 2);
    const y = e.clientY - (top + height / 2);
    mouseX.set(x * 0.35);
    mouseY.set(y * 0.35);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handlePrimaryCTAClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onOpenInquiry) {
      onOpenInquiry();
    } else {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.href = '#contact';
      }
    }
  };

  const handleSecondaryClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (onExploreServices) {
      onExploreServices();
    } else {
      const servicesEl = document.getElementById('services');
      if (servicesEl) {
        servicesEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] lg:h-[100dvh] w-full flex flex-col justify-center items-center overflow-hidden bg-[#03050A] text-white pt-16 sm:pt-20 pb-8 sm:pb-10"
    >
      {/* =========================================================================
          1. RESPONSIVE BACKGROUND VIDEOS (Native Hardware-Accelerated Looping)
          ========================================================================= */}

      {/* Mobile Video: screens < 768px (md:hidden) preserves portrait 9:16 perspective */}
      <video
        src={cachedMobileSrc || mobileVideoSrc}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/assets/hero-portrait.webp"
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none opacity-75 md:hidden"
      />

      {/* Desktop Video: screens >= 768px (hidden md:block) preserves cinematic 16:9 widescreen perspective */}
      <video
        src={cachedDesktopSrc || desktopVideoSrc}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/assets/hero-landscape.webp"
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none opacity-80 hidden md:block"
      />

      {/* =========================================================================
          2. VIGNETTE & CONTRAST OVERLAY (Extra Center Readability on Mobile!)
          ========================================================================= */}
      <div 
        className="absolute inset-0 bg-gradient-to-b from-[#03050A]/80 via-[#03050A]/45 md:via-[#03050A]/25 to-[#03050A]/95 z-10 pointer-events-none" 
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_50%,rgba(3,5,10,0.72),rgba(3,5,10,0.28)_60%,transparent_90%)] md:hidden z-10 pointer-events-none"
      />

      {/* Subtle Matrix Ambient Mesh Layer */}
      <div 
        className="absolute inset-0 bg-[radial-gradient(rgba(0,242,254,0.05)_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none opacity-30 z-10" 
      />

      {/* Ambient Cyber Glow Orbs (clamped smoothly to viewport width) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[min(46rem,115vw)] h-[22rem] sm:h-[26rem] rounded-full bg-[#00F2FE]/10 blur-[120px] sm:blur-[150px] pointer-events-none z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[min(34rem,95vw)] h-[18rem] sm:h-[22rem] rounded-full bg-[#6366F1]/10 blur-[110px] sm:blur-[140px] pointer-events-none z-10" />

      {/* =========================================================================
          3. CENTER-ALIGNED HERO TYPOGRAPHY (Fluid Across 320px -> 4K)
          ========================================================================= */}
      <div className="relative z-20 w-full max-w-5xl mx-auto flex flex-col justify-center items-center text-center px-5 sm:px-6 lg:px-8 py-3 sm:py-6 my-auto">
        
        {/* Eyebrow Badge: Blinking Emerald Status Dot */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/12 bg-[#0B0F19]/85 backdrop-blur-md mb-4 sm:mb-6 shadow-[0_0_20px_rgba(16,185,129,0.15)]"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]"></span>
          </span>
          <span className="font-mono text-[9.5px] sm:text-xs font-bold tracking-widest text-[#10B981] uppercase">
            MODERN. FAST. RELIABLE.
          </span>
        </motion.div>

        {/* Fluid Headline — scales dynamically across EVERY display width */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-full text-[clamp(1.65rem,7.2vw,2.75rem)] font-extrabold leading-[1.1] tracking-tight max-w-4xl mx-auto select-none"
        >
          <span className="text-[#F8FAFC] block drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
            WE BUILD DIGITAL
          </span>
          <span className="text-[#00F2FE] block drop-shadow-[0_0_24px_rgba(0,242,254,0.4)]">
            EXPERIENCES THAT
          </span>
          <span className="text-[#00F2FE] block drop-shadow-[0_0_24px_rgba(0,242,254,0.4)]">
            MATTER.
          </span>
        </motion.h1>

        {/* Service Tags — zero dangling bullets on mobile, crisp clarity on all screens */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 max-w-[330px] sm:max-w-2xl mx-auto mt-4 sm:mt-5"
        >
          {['Custom Software', 'Websites', 'Mobile Apps', 'AI Automation', 'Internships', 'IEEE Projects'].map((item) => (
            <span
              key={item}
              className="px-2.5 py-1 rounded-full bg-[#070C1A]/75 border border-cyan-300/20 backdrop-blur-md text-[11px] sm:text-xs font-medium text-slate-100/95 shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
            >
              {item}
            </span>
          ))}
        </motion.div>

        {/* Action Buttons: Balanced Mobile Width & Side-by-Side Desktop */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4 mt-5 sm:mt-7 w-full max-w-[290px] sm:max-w-none sm:w-auto"
        >
          {/* Primary Glowing Cyan CTA with Magnetic Cursor Effect */}
          <motion.a
            ref={ctaRef}
            href="#contact"
            onClick={handlePrimaryCTAClick}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x: magneticX, y: magneticY }}
            className="group relative inline-flex p-[1.5px] rounded-xl overflow-hidden cursor-pointer shadow-[0_0_25px_rgba(0,242,254,0.35)] hover:shadow-[0_0_35px_rgba(0,242,254,0.6)] transition-shadow duration-300 w-full sm:w-auto"
          >
            {/* Liquid Light Rotating Gradient Border */}
            <span className="absolute inset-0 bg-gradient-to-r from-[#00F2FE] via-[#6366F1] to-[#00F2FE] rounded-xl group-hover:rotate-180 transition-transform duration-1000" />
            
            {/* Button Inner Body */}
            <span className="relative flex items-center justify-center space-x-2 py-2.5 sm:py-3 px-5 sm:px-6 rounded-[10.5px] bg-[#07090E] group-hover:bg-[#0B0F19] transition-colors text-white font-bold text-xs sm:text-sm tracking-wider uppercase font-sans overflow-hidden w-full sm:w-auto">
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />
              <span className="tracking-wider sm:tracking-widest whitespace-nowrap">LET&apos;S WORK TOGETHER</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#00F2FE] group-hover:translate-x-1 transition-transform shrink-0" />
            </span>
          </motion.a>

          {/* Secondary Glass Border Button */}
          <button
            onClick={handleSecondaryClick}
            className="inline-flex items-center justify-center space-x-1.5 py-2.5 sm:py-3 px-5 sm:px-6 rounded-xl bg-[#0B0F19]/85 hover:bg-white/10 border border-white/15 hover:border-[#00F2FE]/50 text-slate-200 hover:text-white font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-200 w-full sm:w-auto cursor-pointer shadow-sm backdrop-blur-md whitespace-nowrap"
          >
            <span>&gt; EXPLORE SERVICES</span>
          </button>
        </motion.div>

        {/* Assurance Badges — crisp single/balanced wrap without awkward orphans */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-x-3.5 sm:gap-x-7 gap-y-1.5 mt-5 sm:mt-7 text-[10.5px] sm:text-xs font-medium text-slate-200/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]"
        >
          <div className="flex items-center gap-1 whitespace-nowrap">
            <Check className="w-3.5 h-3.5 text-[#00F2FE] shrink-0" />
            <span>MSME Registered</span>
          </div>
          <div className="flex items-center gap-1 whitespace-nowrap">
            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Fast Delivery</span>
          </div>
          <div className="flex items-center gap-1 whitespace-nowrap">
            <Check className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <span>100% Code Ownership</span>
          </div>
        </motion.div>

      </div>

      {/* Bottom Vignette Fade — melts seamlessly into #03050A canvas */}
      <div className="absolute bottom-0 left-0 right-0 h-28 sm:h-40 bg-gradient-to-t from-[#03050A] via-[#03050A]/80 to-transparent pointer-events-none z-10" />
    </section>
  );
};

export default HeroSection;
