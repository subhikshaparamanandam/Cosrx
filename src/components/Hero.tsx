'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Compass, ShieldCheck } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { useStore } from '@/store/useStore';
import Scientific3DBackground from './Scientific3DBackground';

export default function Hero() {
  const setQuizOpen = useStore((state) => state.setQuizOpen);
  const [scrollY, setScrollY] = React.useState(0);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const heroHeight = typeof window !== 'undefined' ? window.innerHeight : 800;
  const opacityFactor = Math.max(0, 1 - scrollY / (heroHeight * 0.85));

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const handleScrollToProducts = () => {
    const section = document.getElementById('collection-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center px-6 md:px-12 py-24 select-none overflow-hidden bg-transparent">
      {/* Editorial backdrop image with brand products - absolute parallax position */}
      <div 
        className="absolute -top-[10%] left-0 w-full h-[120%] bg-cover bg-center bg-no-repeat pointer-events-none z-0 mix-blend-multiply transition-opacity duration-100" 
        style={{ 
          backgroundImage: 'url("/products/brand_bg.png")',
          transform: `translate3d(0, ${scrollY * 0.3}px, 0)`,
          opacity: 0.08 * opacityFactor 
        }}
      />

      {/* Editorial aesthetic: Grid background pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:6rem_6rem] pointer-events-none" />

      {/* Floating scientific circles representing moisture barriers */}
      <div className="absolute right-[10%] top-[25%] w-[350px] h-[350px] rounded-full bg-gradient-to-tr from-[#7c8b74]/5 to-transparent blur-[60px] pointer-events-none animate-pulse duration-[8000ms]" />
      <div className="absolute left-[5%] bottom-[15%] w-[400px] h-[400px] rounded-full bg-gradient-to-br from-[#e7e0d7]/15 to-transparent blur-[80px] pointer-events-none" />

      {/* Interactive 3D Scientific Molecule backdrop - absolute parallax position */}
      <div 
        className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-hidden"
        style={{ transform: `translate3d(0, ${scrollY * 0.18}px, 0)` }}
      >
        <Scientific3DBackground opacity={opacityFactor} />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl w-full mx-auto flex flex-col items-center text-center z-20"
      >
        {/* Centered Editorial Copy Layer */}
        <div className="flex flex-col items-center">
          
          {/* Medical Grade Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 border border-[#e7e0d7] backdrop-blur-md shadow-sm mb-8"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#7c8b74]" />
            <span className="text-[10px] tracking-[0.25em] font-medium text-[#7c8b74] uppercase font-mono">
              Clinical Dermal Integrity / Approved
            </span>
          </motion.div>

          {/* Majestic Serif Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-[44px] md:text-[72px] lg:text-[80px] font-light leading-[1.08] tracking-tight text-[#111111] font-serif mb-8 max-w-4xl"
          >
            Healthy Skin Starts With <br className="hidden md:inline" />
            <span className="relative inline-block">
              Better Ingredients
              {/* Underline accent */}
              <span className="absolute left-0 bottom-1 w-full h-[1px] bg-[#7c8b74] opacity-50" />
            </span>
          </motion.h1>

          {/* Clinical description */}
          <motion.p
            variants={itemVariants}
            className="text-[16px] md:text-[19px] text-[#555555] font-light tracking-wide leading-relaxed max-w-2xl mb-12 font-sans"
          >
            Clean formulas backed by biological research. Formulated with ultra-concentrated Korean active extracts to fortify cellular elasticity and achieve lasting epidermal repair.
          </motion.p>

          {/* Call-to-actions */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          >
            {/* Magnetic Button 1: Skin Quiz */}
            <MagneticButton
              onClick={() => setQuizOpen(true)}
              className="px-8 py-4 bg-[#111111] text-white text-[12px] font-medium tracking-[0.25em] uppercase rounded-full shadow-lg hover:shadow-[0_0_20px_rgba(124,139,116,0.35)] hover:bg-[#7c8b74] hover:border-[#7c8b74] transition-all duration-500 w-full sm:w-auto border border-[#111111] font-mono"
            >
              Take Skin Quiz
            </MagneticButton>

            {/* Magnetic Button 2: Secondary View */}
            <MagneticButton
              onClick={handleScrollToProducts}
              className="px-8 py-4 bg-transparent text-[#111111] text-[12px] font-medium tracking-[0.25em] uppercase rounded-full border border-[#111111] hover:bg-[#111111] hover:text-white hover:shadow-[0_0_15px_rgba(0,0,0,0.1)] transition-all duration-500 w-full sm:w-auto flex items-center justify-center gap-2 font-mono"
            >
              <Compass className="w-4 h-4" />
              Explore Collection
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>

      {/* Hero Bottom Editorial Parameters */}
      <div className="absolute bottom-10 left-6 right-6 md:left-12 md:right-12 z-20 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-t border-[#e7e0d7]/60 pt-6 text-[10px] tracking-[0.2em] uppercase font-mono text-[#777777]">
        <div className="flex items-center gap-6">
          <span>Formula 96.3%</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#7c8b74]" />
          <span>PH Balance 5.5</span>
        </div>
        <div className="flex items-center gap-2">
          <Sparkles className="w-3 h-3 text-[#7c8b74]" />
          <span>Cinematic Product Reveal Below</span>
        </div>
        <div>
          <span>Scroll to Discover</span>
        </div>
      </div>
    </section>
  );
}
