'use client';

import React, { useState, useEffect } from 'react';
import { Microscope, Layers } from 'lucide-react';
import Lenis from 'lenis';

// Component imports
import LoadingScreen from '@/components/LoadingScreen';
import CustomCursor from '@/components/CustomCursor';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import IngredientScience from '@/components/IngredientScience';
import ProductCollection from '@/components/ProductCollection';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import ClinicalResearch from '@/components/ClinicalResearch';
import VideoSection from '@/components/VideoSection';
import CommunitySection from '@/components/CommunitySection';
import BlogSection from '@/components/BlogSection';
import Footer from '@/components/Footer';

// Drawer / Modal imports
import CartDrawer from '@/components/CartDrawer';
import AIAssistant from '@/components/AIAssistant';
import SkinQuiz from '@/components/SkinQuiz';

export default function Home() {
  const [loading, setLoading] = useState(true);

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    if (loading) return;

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [loading]);

  return (
    <>
      {loading ? (
        <LoadingScreen onComplete={() => setLoading(false)} />
      ) : (
        <div className="relative w-full min-h-screen bg-[#F8F6F2] overflow-x-hidden selection:bg-[#7c8b74]/30 selection:text-[#111111]">
          {/* 1. Precision Cursor Follower */}
          <CustomCursor />

          {/* 2. Sticky Glassmorphic Header */}
          <Header />

          {/* 3. Static Editorial Backdrop & Ambient Lights */}
          <div className="grain-overlay" />
          <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {/* Floating dewy mesh lights */}
            <div className="absolute top-[10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#7c8b74]/4 blur-[120px] animate-dewy-drift" />
            <div className="absolute bottom-[20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#e7e0d7]/35 blur-[130px] animate-dewy-drift-slow" />
            <div className="absolute top-[50%] left-[20%] w-[400px] h-[400px] rounded-full bg-[#c7d5c0]/5 blur-[100px] animate-dewy-drift" />
          </div>

          {/* 4. Slide-Out Panels & Modals */}
          <CartDrawer />
          <AIAssistant />
          <SkinQuiz />

          {/* 5. Scrollable Dermal Copy Layers */}
          <main className="relative w-full z-20 pointer-events-none">
            
            {/* Scrollable container blocks need pointer-events-auto for buttons and scrollbars */}
            <div className="pointer-events-auto w-full">
              {/* SECTION 1: Editorial Hero */}
              <Hero />
            </div>

            {/* SECTION 2: 3D Storytelling & Cinematic Commercial (Fixed overlay panels) */}
            <section className="relative min-h-screen w-full flex items-center justify-start px-6 md:px-12 py-24 bg-transparent select-none">
              <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 pointer-events-auto p-8 rounded-3xl bg-white/40 border border-[#e7e0d7]/40 backdrop-blur-md shadow-sm max-w-lg">
                  <div className="flex items-center gap-2 mb-4 font-mono text-[9px] tracking-[0.25em] text-[#7c8b74] uppercase font-bold">
                    <Microscope className="w-3.5 h-3.5" />
                    <span>Dermal Chemistry Focus</span>
                  </div>

                  <h2 className="text-[32px] md:text-[44px] font-serif font-light tracking-tight text-[#111111] leading-tight mb-6">
                    Multi-Depth <br />
                    Cellular Repair
                  </h2>

                  <p className="text-[13px] text-[#555555] font-light leading-relaxed mb-6 font-sans">
                    Ordinary formulas sit on top of the skin. COSRX molecules are synthesized at varying densities, enabling them to slip between cellular lipids, reinforcing the moisture barrier and fading imperfections from within.
                  </p>

                  {/* Micro list data */}
                  <div className="space-y-4 pt-4 border-t border-[#e7e0d7]/40 text-[11px] font-sans text-[#444444]">
                    <div className="flex justify-between">
                      <span className="font-medium text-[#111111]">Absorption Speed</span>
                      <span className="font-mono text-[#7c8b74]">0.08 Seconds / Direct</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-[#111111]">Cellular Density Boost</span>
                      <span className="font-mono text-[#7c8b74]">+94% After 14 Days</span>
                    </div>
                  </div>
                </div>
                {/* Stunning Static Product Image Showcase on Right */}
                <div className="lg:col-span-6 flex items-center justify-center pointer-events-auto">
                  <div className="relative group/img max-w-md w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden bg-white/50 border border-[#e7e0d7] shadow-lg flex items-center justify-center p-8 hover:shadow-2xl hover:bg-white hover:-translate-y-1 transition-all duration-500">
                    <img 
                      src="/products/snail_essence.png" 
                      alt="Advanced Snail 96 Mucin Power Essence"
                      className="max-h-[85%] object-contain transition-transform duration-700 group-hover/img:scale-105"
                    />
                    <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center bg-white/80 border border-[#e7e0d7] backdrop-blur-md px-4 py-2.5 rounded-2xl font-mono text-[9px] uppercase tracking-wider text-[#7c8b74] font-bold">
                      <span>Advanced Snail 96 Essence</span>
                      <span className="text-[#111111]">$25.00</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 3: Exploded View Panel */}
            <section className="relative min-h-screen w-full flex items-center justify-start px-6 md:px-12 py-24 bg-transparent select-none">
              <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 pointer-events-auto p-8 rounded-3xl bg-white/40 border border-[#e7e0d7]/40 backdrop-blur-md shadow-sm max-w-lg">
                  <div className="flex items-center gap-2 mb-4 font-mono text-[9px] tracking-[0.25em] text-[#7c8b74] uppercase font-bold">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Anatomy of a Breakthrough</span>
                  </div>

                  <h2 className="text-[32px] md:text-[44px] font-serif font-light tracking-tight text-[#111111] leading-tight mb-6">
                    Shattering <br />
                    The Formula
                  </h2>

                  <p className="text-[13px] text-[#555555] font-light leading-relaxed mb-6 font-sans">
                    Slide back the layers of premium science. Our custom-designed laboratory bottle houses pure ingredients stabilized against oxidation.
                  </p>

                  {/* Anatomical parameters */}
                  <div className="space-y-4 pt-4 border-t border-[#e7e0d7]/40 text-[11px] font-sans text-[#444444]">
                    <div className="space-y-1">
                      <span className="font-bold text-[#111111] block">1. Silver Metallic Dispenser</span>
                      <p className="text-[10px] text-[#777777]">Blocks ambient air exposure, maintaining pure active potency.</p>
                    </div>
                    <div className="space-y-1">
                      <span className="font-bold text-[#111111] block">2. Double-Walled Borosilicate Glass</span>
                      <p className="text-[10px] text-[#777777]">Filters ultraviolet rays to stop active formula degradation.</p>
                    </div>
                    <div className="space-y-1">
                      <span className="font-bold text-[#111111] block">3. Translucent Viscous Formula</span>
                      <p className="text-[10px] text-[#777777]">A highly concentrated emulsion that repairs the outer lipid shield.</p>
                    </div>
                  </div>
                </div>
                {/* Stunning Static Product Image Showcase on Right */}
                <div className="lg:col-span-6 flex items-center justify-center pointer-events-auto">
                  <div className="relative group/img max-w-md w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden bg-white/50 border border-[#e7e0d7] shadow-lg flex items-center justify-center p-8 hover:shadow-2xl hover:bg-white hover:-translate-y-1 transition-all duration-500">
                    <img 
                      src="/products/niacinamide.png" 
                      alt="The Niacinamide 15 Serum"
                      className="max-h-[85%] object-contain transition-transform duration-700 group-hover/img:scale-105"
                    />
                    <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center bg-white/80 border border-[#e7e0d7] backdrop-blur-md px-4 py-2.5 rounded-2xl font-mono text-[9px] uppercase tracking-wider text-[#7c8b74] font-bold">
                      <span>The Niacinamide 15 Serum</span>
                      <span className="text-[#111111]">$28.00</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 4: Interactive Ingredient Lab (pointer-events-auto required) */}
            <div className="pointer-events-auto w-full">
              <IngredientScience />
            </div>

            {/* SECTION 5: Filterable Product Storefront */}
            <div className="pointer-events-auto w-full">
              <ProductCollection />
            </div>

            {/* SECTION 6: Before & After comparison */}
            <div className="pointer-events-auto w-full">
              <BeforeAfterSlider />
            </div>

            {/* SECTION 7: Clinical Research credentials */}
            <div className="pointer-events-auto w-full">
              <ClinicalResearch />
            </div>

            {/* SECTION 8: Viewport Parallax Mask Video */}
            <div className="pointer-events-auto w-full">
              <VideoSection />
            </div>

            {/* SECTION 9: Testimonials ticker */}
            <div className="pointer-events-auto w-full">
              <CommunitySection />
            </div>

            {/* SECTION 10: Editorial Journals */}
            <div className="pointer-events-auto w-full">
              <BlogSection />
            </div>

            {/* SECTION 11: Premium Footer */}
            <div className="pointer-events-auto w-full">
              <Footer />
            </div>

          </main>
        </div>
      )}
    </>
  );
}
