'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, Award, GitCompare } from 'lucide-react';

export default function BeforeAfterSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const updatePosition = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    containerRef.current.style.setProperty('--slider-pos', `${position}%`);
  };

  useEffect(() => {
    const handleMove = (e: MouseEvent | TouchEvent) => {
      if (!isDraggingRef.current) return;
      const clientX = 'touches' in e ? e.touches[0]?.clientX : (e as MouseEvent).clientX;
      if (clientX !== undefined) {
        updatePosition(clientX);
      }
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('touchmove', handleMove, { passive: true });
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  const handleStartDrag = (e: React.MouseEvent | React.TouchEvent) => {
    isDraggingRef.current = true;
    const clientX = 'touches' in e ? e.touches[0]?.clientX : (e as React.MouseEvent).clientX;
    if (clientX !== undefined) {
      updatePosition(clientX);
    }
  };

  return (
    <section id="results-section" className="relative min-h-screen w-full flex items-center py-28 px-6 md:px-12 bg-white overflow-hidden select-none">
      {/* Editorial aesthetic backdrops */}
      <div className="absolute right-[10%] top-[10%] w-[300px] h-[300px] rounded-full bg-[#e7e0d7]/40 blur-[60px] pointer-events-none" />
      <div className="absolute left-[5%] bottom-[10%] w-[350px] h-[350px] rounded-full bg-[#7c8b74]/5 blur-[70px] pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-20">
        
        {/* Left copy text: Scientific verification */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-4 font-mono text-[10px] tracking-[0.25em] text-[#7c8b74] uppercase font-bold">
            <Calendar className="w-3.5 h-3.5" />
            <span>Clinical Transformation Study</span>
          </div>

          <h2 className="text-[34px] md:text-[50px] font-light font-serif tracking-tight text-[#111111] mb-8 leading-tight">
            Proven Results <br />
            In 28 Days
          </h2>

          <p className="text-[14px] text-[#555555] font-light leading-relaxed mb-8 max-w-md font-sans">
            Independent clinical evaluation monitored across 150 subjects. By applying our biocompatible active ingredients daily, dermatologists verified severe reduction in redness and instant restoration of hydration density.
          </p>

          {/* Metric list */}
          <div className="grid grid-cols-3 gap-4 border-t border-[#e7e0d7] pt-8">
            <div className="space-y-1">
              <span className="block text-[28px] font-light font-serif text-[#7c8b74]">+94%</span>
              <span className="block text-[9px] tracking-wider text-[#777777] uppercase font-mono">Dermal Hydration</span>
            </div>
            <div className="space-y-1">
              <span className="block text-[28px] font-light font-serif text-[#7c8b74]">-82%</span>
              <span className="block text-[9px] tracking-wider text-[#777777] uppercase font-mono">Sebum / Redness</span>
            </div>
            <div className="space-y-1">
              <span className="block text-[28px] font-light font-serif text-[#7c8b74]">+88%</span>
              <span className="block text-[9px] tracking-wider text-[#777777] uppercase font-mono">Elasticity Rise</span>
            </div>
          </div>
        </div>

        {/* Right Slider: Interactive canvas representation */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="max-w-xl w-full flex flex-col items-center">
            
            {/* Slider Container */}
            <div
              ref={containerRef}
              onMouseDown={handleStartDrag}
              onTouchStart={handleStartDrag}
              style={{ '--slider-pos': '50%' } as React.CSSProperties}
              className="relative w-full h-[380px] md:h-[440px] rounded-3xl overflow-hidden border border-[#e7e0d7] shadow-2xl cursor-ew-resize bg-[#F8F6F2]"
            >
              
              {/* SIDE A: Untreated Skin (Background image) */}
              <div className="absolute inset-0 w-full h-full">
                <img
                  src="/products/before_skin.png"
                  alt="Untreated compromised skin macro photograph"
                  className="w-full h-full object-cover select-none"
                />
                
                {/* Visual Text overlay on bottom left */}
                <div className="absolute bottom-6 left-6 p-4 rounded-2xl glass-premium text-left max-w-[240px] z-10 shadow-lg">
                  <span className="inline-block px-2 py-0.5 rounded bg-[#eb9385]/20 border border-[#eb9385]/40 text-[#eb9385] font-mono text-[8px] uppercase tracking-widest font-bold mb-1.5">
                    Day 0: Textured
                  </span>
                  <h4 className="text-[12px] font-bold text-[#111111] mb-0.5 leading-none">Compromised Epidermis</h4>
                  <p className="text-[10px] text-[#555555] font-sans leading-relaxed mt-1">
                    Persistent moisture leaks, micro-scaling patches, and active red inflammation flush.
                  </p>
                </div>
              </div>

              {/* SIDE B: Treated Glass Skin (Clipped foreground image) */}
              <div
                className="absolute inset-y-0 right-0 left-0 overflow-hidden"
                style={{ clipPath: 'polygon(var(--slider-pos, 50%) 0, 100% 0, 100% 100%, var(--slider-pos, 50%) 100%)' }}
              >
                <img
                  src="/products/after_skin.png"
                  alt="Treated glass skin macro photograph"
                  className="w-full h-full object-cover select-none"
                />
                
                {/* Visual Text overlay on bottom right */}
                <div className="absolute bottom-6 right-6 p-4 rounded-2xl glass-premium text-left max-w-[240px] z-10 shadow-lg">
                  <span className="inline-block px-2 py-0.5 rounded bg-[#7c8b74]/20 border border-[#7c8b74]/40 text-[#7c8b74] font-mono text-[8px] uppercase tracking-widest font-bold mb-1.5">
                    Day 28: Glass Glow
                  </span>
                  <h4 className="text-[12px] font-bold text-[#111111] mb-0.5 leading-none">Fortified Integrity</h4>
                  <p className="text-[10px] text-[#555555] font-sans leading-relaxed mt-1">
                    Dewy micro-resilience, fully refined pore spaces, and 72-hour deep moisture lock.
                  </p>
                </div>
              </div>

              {/* Slider Split line handle */}
              <div
                className="absolute inset-y-0 w-[2px] bg-[#7c8b74] pointer-events-none"
                style={{ left: 'var(--slider-pos, 50%)' }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border border-[#7c8b74]/30 shadow-xl flex items-center justify-center pointer-events-auto cursor-ew-resize hover:scale-110 active:scale-95 transition-transform duration-300">
                  <div className="absolute inset-1 rounded-full bg-white border-2 border-[#7c8b74] flex items-center justify-center">
                    <GitCompare className="w-3.5 h-3.5 text-[#7c8b74]" />
                  </div>
                  {/* Subtle pulsing outer ring */}
                  <div className="absolute -inset-2 rounded-full border border-[#7c8b74]/20 animate-ping pointer-events-none" />
                </div>
              </div>

            </div>

            {/* Instruction tooltip */}
            <div className="mt-4 flex items-center gap-1.5 text-[10px] tracking-wider text-[#777777] uppercase font-mono">
              <Award className="w-3.5 h-3.5 text-[#7c8b74]" />
              <span>Interactive: Drag handle to compare results</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
