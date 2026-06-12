'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Phase 1: Logo appears letter-by-letter
    const t1 = setTimeout(() => setStep(1), 800);
    // Phase 2: Sweep light across logo
    const t2 = setTimeout(() => setStep(2), 2000);
    // Phase 3: Reveal soft silhouette
    const t3 = setTimeout(() => setStep(3), 3200);
    // Phase 4: Fade loading screen out
    const t4 = setTimeout(() => {
      onComplete();
    }, 4600);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 w-full h-full bg-[#111111] z-50 flex flex-col items-center justify-center select-none overflow-hidden">
        {/* Subtle glowing vignette background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,139,116,0.08)_0%,rgba(17,17,17,1)_70%)] pointer-events-none" />

        {/* Ambient floating laboratory particle grids */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-[20%] left-[10%] w-[1px] h-[300px] bg-[linear-gradient(to_bottom,transparent,rgba(255,255,255,0.2),transparent)]" />
          <div className="absolute top-[40%] right-[15%] w-[1px] h-[250px] bg-[linear-gradient(to_bottom,transparent,rgba(124,139,116,0.3),transparent)]" />
        </div>

        {/* Product Silhouette emerging softly */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ 
              opacity: step >= 3 ? 0.22 : 0, 
              scale: step >= 3 ? 1.05 : 0.85 
            }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="w-[180px] h-[360px] rounded-full border border-white/20 blur-[15px] bg-white/5 relative flex items-center justify-center"
          >
            {/* Inner liquid formula silhouette */}
            <div className="w-[120px] h-[260px] rounded-full bg-[#7c8b74]/15 blur-[25px]" />
          </motion.div>
        </div>

        {/* Cinematic Logo Branding */}
        <div className="relative flex flex-col items-center justify-center text-center px-4">
          {/* Scientific credentials header */}
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: step >= 1 ? 0.4 : 0, y: step >= 1 ? 0 : 15 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-[10px] tracking-[0.4em] text-white/80 font-mono mb-4 uppercase"
          >
            Dermatological Science / Formula 96
          </motion.span>

          {/* Master brand logo */}
          <h1 className="relative overflow-hidden py-2 px-6">
            <motion.span
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: step >= 1 ? 0 : 80, opacity: step >= 1 ? 1 : 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="block text-[44px] md:text-[68px] font-light tracking-[0.25em] text-[#ffffff] font-serif leading-none"
            >
              C O S R X
            </motion.span>

            {/* Sweep light reflection line */}
            <motion.div
              initial={{ left: '-150%' }}
              animate={{ left: step >= 2 ? '150%' : '-150%' }}
              transition={{ duration: 1.5, ease: [0.42, 0, 0.58, 1] }}
              className="absolute inset-0 top-0 h-full w-[80px] bg-[linear-gradient(to_right,transparent,rgba(255,255,255,0.7),transparent)] skew-x-[-25deg] pointer-events-none mix-blend-overlay"
            />
          </h1>

          {/* Slogan details */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: step >= 1 ? 0.35 : 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-6 flex flex-col items-center"
          >
            <div className="w-[40px] h-[1px] bg-white/40 mb-3" />
            <p className="text-[11px] tracking-[0.3em] font-light text-white uppercase">
              Healthy Skin Starts With Better Ingredients
            </p>
          </motion.div>

          {/* Luxury loading status loader */}
          <div className="mt-16 w-[120px] h-[2px] bg-white/10 relative rounded-full overflow-hidden">
            <motion.div
              initial={{ left: '-100%' }}
              animate={{ left: '0%' }}
              transition={{ duration: 4.2, ease: 'easeInOut' }}
              className="absolute inset-y-0 w-full bg-gradient-to-r from-[#7c8b74] to-[#f8f6f2] rounded-full"
            />
          </div>
        </div>
      </div>
    </AnimatePresence>
  );
}
