'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, Eye, Play } from 'lucide-react';

export default function VideoSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Hook scroll progress relative to the container element
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Smoothly interpolate the width from 45% to 100% based on scroll progress
  const containerWidth = useTransform(scrollYProgress, [0, 0.85], ['45%', '100%']);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[120vh] w-full flex items-center justify-center bg-[#111111] overflow-hidden select-none"
    >
      {/* Background soft lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,139,116,0.06)_0%,rgba(17,17,17,1)_70%)] pointer-events-none" />

      {/* Grid overlay for cinematic precision */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Floating molecules */}
      <div className="absolute top-[10%] left-[15%] w-[2px] h-[150px] bg-[linear-gradient(to_bottom,transparent,rgba(255,255,255,0.15),transparent)]" />
      <div className="absolute bottom-[10%] right-[15%] w-[2px] h-[200px] bg-[linear-gradient(to_bottom,transparent,rgba(124,139,116,0.2),transparent)]" />

      {/* Masked Expansion Container */}
      <motion.div
        className="relative h-[80vh] rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex items-center justify-center bg-[#181818]"
        style={{
          width: containerWidth,
          maxWidth: '1200px',
        }}
      >
        
        {/* SIMULATED ULTRA-PREMIUM COSMETIC VIDEO LOOP (Pure High-End CSS/SVG) */}
        {/* Soft flowing golden cream fluid backgrounds */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#111111] via-[#1a1b19] to-[#262824] w-full h-full" />
        
        {/* Floating dewy particle waves */}
        <div className="absolute inset-0 opacity-40 pointer-events-none overflow-hidden">
          <div className="absolute -top-[20%] -left-[20%] w-[140%] h-[140%] bg-[radial-gradient(circle_at_center,rgba(124,139,116,0.1)_0%,transparent_50%)] animate-pulse duration-[6000ms]" />
          
          {/* Animated laboratory fluid currents */}
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[300px] rounded-full bg-[#e7e0d7]/5 blur-[80px] animate-bounce duration-[12000ms] ease-in-out" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#7c8b74]/8 blur-[90px] animate-pulse duration-[8000ms]" />
        </div>

        {/* Ambient floating laboratory micro-dots */}
        <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
          <div className="w-[300px] h-[300px] rounded-full border border-white/5 relative animate-spin duration-[20000ms] linear">
            <div className="absolute top-0 left-1/2 w-1.5 h-1.5 rounded-full bg-[#7c8b74]" />
            <div className="absolute bottom-1/2 left-0 w-1 h-1 rounded-full bg-white" />
          </div>
        </div>

        {/* Center overlay details (Editorial quote) */}
        <div className="relative text-center px-6 max-w-2xl z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-sm">
            <Play className="w-3 h-3 text-[#7c8b74] fill-[#7c8b74]" />
            <span className="text-[9px] tracking-[0.25em] font-medium text-white/80 uppercase font-mono">
              Clinical Campaign / Ambient Reel
            </span>
          </div>

          <h3 className="text-[32px] md:text-[50px] font-serif font-light tracking-tight text-white leading-tight">
            &ldquo;A harmony of molecular biology <br className="hidden md:inline" />
            and K-beauty elegance.&rdquo;
          </h3>

          <div className="flex flex-col items-center">
            <div className="w-12 h-[1px] bg-white/20 mb-4" />
            <span className="text-[10px] tracking-[0.2em] font-mono text-white/40 uppercase">
              COSRX Scientific Editorial / 2026
            </span>
          </div>
        </div>

        {/* Cinematic frame parameters */}
        <div className="absolute bottom-6 left-8 right-8 flex justify-between items-center text-[8px] font-mono text-white/40 tracking-[0.2em] uppercase">
          <span>FPS 60.00 / FIXED RATIO</span>
          <span>ISO 100 / D65 LUMINESCENCE</span>
        </div>

      </motion.div>
    </section>
  );
}
