import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TRANSLATIONS } from '../translations';

interface SplashLoaderProps {
  lang: 'en' | 'fr';
  onComplete: () => void;
}

export const SplashLoader: React.FC<SplashLoaderProps> = ({ lang, onComplete }) => {
  const [isFading, setIsFading] = useState(false);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    // Safety auto-fade after 5.5 seconds in case video ended event doesn't trigger
    const timer = setTimeout(() => {
      triggerFade();
    }, 5500);

    return () => clearTimeout(timer);
  }, []);

  const triggerFade = () => {
    setIsFading(true);
    setTimeout(() => {
      onComplete();
    }, 800);
  };

  return (
    <AnimatePresence>
      {!isFading && (
        <motion.div
          id="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 bg-[#020202] flex items-center justify-center select-none"
        >
          {/* Subtle Ambient Glow */}
          <div className="absolute inset-0 bg-radial-[circle_at_center,rgba(197,168,128,0.03)_0%,transparent_70%] pointer-events-none" />

          {/* Cinematic Loading Video */}
          <div className="relative w-[320px] sm:w-[390px] md:w-[650px] lg:w-[750px] aspect-video flex items-center justify-center">
            <video
              id="splash-video"
              src="/assets/videos/splash.mp4"
              autoPlay
              muted
              playsInline
              onEnded={triggerFade}
              className="w-full h-full object-contain filter brightness-95 contrast-105"
            />
          </div>

          {/* Luxury Minimalist Indicators */}
          <div className="absolute bottom-12 flex flex-col items-center gap-3">
            <div className="text-[10px] sm:text-xs tracking-[0.3em] font-geist text-neutral-500 uppercase font-light animate-pulse">
              {t.enteringVelora}
            </div>
            
            {/* Elegant Bypass button */}
            <button
              onClick={triggerFade}
              className="px-4 py-1.5 rounded-full border border-neutral-800 hover:border-neutral-700 bg-black/40 text-[9px] sm:text-[10px] tracking-widest text-neutral-400 hover:text-white transition-all uppercase"
            >
              {t.skipIntro}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
