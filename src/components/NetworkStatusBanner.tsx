import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WifiOff, Wifi } from 'lucide-react';

export const NetworkStatusBanner: React.FC = () => {
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [showReconnected, setShowReconnected] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;

    const handleOffline = () => {
      if (timer) clearTimeout(timer);
      setShowReconnected(false);
      setIsOffline(true);
    };

    const handleOnline = () => {
      setIsOffline(false);
      setShowReconnected(true);
      timer = setTimeout(() => setShowReconnected(false), 3200);
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  return (
    <AnimatePresence>
      {isOffline && (
        <motion.div
          key="offline-banner"
          role="alert"
          aria-live="assertive"
          initial={{ opacity: 0, y: -24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -24, scale: 0.96 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-[72px] sm:top-20 left-1/2 -translate-x-1/2 z-[120] w-[calc(100vw-24px)] max-w-md pointer-events-auto"
        >
          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#1A0B12]/95 border border-rose-400/45 shadow-[0_18px_45px_-12px_rgba(0,0,0,0.9),0_0_24px_-8px_rgba(244,63,94,0.45)] backdrop-blur-xl text-rose-100">
            <span className="w-8 h-8 rounded-full bg-rose-500/20 border border-rose-400/40 flex items-center justify-center shrink-0">
              <WifiOff className="w-4 h-4 text-rose-300" />
            </span>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold text-white leading-tight">
                Please connect your internet.
              </p>
              <p className="text-[11px] text-rose-200/80 leading-snug mt-0.5">
                Viewing saved offline mode — reconnect to send enquiries.
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {!isOffline && showReconnected && (
        <motion.div
          key="online-banner"
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: -20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.96 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-[72px] sm:top-20 left-1/2 -translate-x-1/2 z-[120] w-auto max-w-[calc(100vw-24px)] pointer-events-none"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#06181A]/95 border border-emerald-400/45 shadow-[0_14px_32px_-12px_rgba(0,0,0,0.9),0_0_20px_-8px_rgba(16,185,129,0.45)] backdrop-blur-xl text-emerald-200 text-xs font-semibold">
            <Wifi className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Back online — everything is live.</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
