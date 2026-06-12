'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Microscope, CheckCircle2, TrendingUp } from 'lucide-react';

export default function ClinicalResearch() {
  const certifications = [
    { title: 'Dermatologically Evaluated', desc: 'Certified non-irritating on human skin cells.' },
    { title: 'Zero Artificial Additives', desc: '0% parabens, artificial fragrance, or pigment dye.' },
    { title: 'Non-Comedogenic Checked', desc: 'Tested to prevent sebaceous pore blockage.' },
    { title: 'Cruelty-Free Practices', desc: 'Ethically sourced formulas with zero animal testing.' },
  ];

  return (
    <section id="research-section" className="relative min-h-screen w-full flex items-center py-28 px-6 md:px-12 bg-[#F8F6F2] overflow-hidden select-none">
      {/* Grid overlay for medical lab look */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.015)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-20">
        
        {/* Left Side: Scientific verification graph */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="p-6 md:p-8 rounded-3xl bg-white border border-[#e7e0d7] shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[80px] h-[80px] bg-[radial-gradient(circle_at_top_right,rgba(124,139,116,0.1),transparent_70%)] pointer-events-none" />
            
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-[9px] font-mono text-[#7c8b74] tracking-[0.2em] font-bold uppercase block mb-1">Study Index #709</span>
                <h3 className="text-[18px] font-medium text-[#111111] flex items-center gap-1.5">
                  <Microscope className="w-4 h-4 text-[#7c8b74]" />
                  Cellular Activation Curve
                </h3>
              </div>
              <span className="px-2.5 py-1 rounded bg-[#7c8b74]/10 text-[#7c8b74] font-mono text-[9px] uppercase tracking-wider font-bold">
                28-Day Period
              </span>
            </div>

            {/* Line Chart Visual (SVG) */}
            <div className="relative w-full h-[220px] bg-[#F8F6F2]/40 rounded-xl p-4 border border-[#e7e0d7]/40 mb-4 flex items-end">
              <svg className="absolute inset-0 w-full h-full p-6 overflow-visible" viewBox="0 0 100 50" preserveAspectRatio="none">
                
                {/* Grid lines */}
                <line x1="0" y1="50" x2="100" y2="50" stroke="#e7e0d7" strokeWidth="0.2" />
                <line x1="0" y1="35" x2="100" y2="35" stroke="#e7e0d7" strokeWidth="0.2" />
                <line x1="0" y1="20" x2="100" y2="20" stroke="#e7e0d7" strokeWidth="0.2" />
                <line x1="0" y1="5" x2="100" y2="5" stroke="#e7e0d7" strokeWidth="0.2" />

                {/* Line 1 Glow underlay: Cell Turnover */}
                <motion.path
                  d="M 0,45 Q 25,35 50,18 T 100,2"
                  fill="none"
                  stroke="#7c8b74"
                  strokeWidth="3.5"
                  opacity="0.15"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 2.2, ease: 'easeInOut' }}
                />

                {/* Line 1: Cell Turnover (Rising green) */}
                <motion.path
                  d="M 0,45 Q 25,35 50,18 T 100,2"
                  fill="none"
                  stroke="#7c8b74"
                  strokeWidth="1.2"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 2.2, ease: 'easeInOut' }}
                />
                
                {/* Line 2: Inflammatory Sebum (Falling grey) */}
                <motion.path
                  d="M 0,8 Q 25,12 50,30 T 100,48"
                  fill="none"
                  stroke="#b3b3b3"
                  strokeWidth="1.0"
                  strokeDasharray="2,2"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 2.2, ease: 'easeInOut' }}
                />
              </svg>

              {/* Chart labels overlay */}
              <div className="absolute top-4 left-6 flex items-center gap-4 text-[9px] font-mono text-[#777777] uppercase">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#7c8b74]" />
                  Cell Turnover
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 border border-dashed border-[#b3b3b3]" />
                  Sebum / Redness
                </span>
              </div>

              {/* X-Axis Tags */}
              <div className="w-full flex justify-between text-[9px] font-mono text-[#777777] px-2 pt-2 border-t border-[#e7e0d7]/40">
                <span>Day 0</span>
                <span>Day 7</span>
                <span>Day 14</span>
                <span>Day 21</span>
                <span>Day 28</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#7c8b74]/8 text-[#7c8b74] text-[11px] font-sans">
              <TrendingUp className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                <strong>Conclusion:</strong> Turnover kinetics accelerated by 2.4x. Strong correlation measured between formula absorption rates and structural lipid recovery.
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Quality checklist and scientific standards */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-4 font-mono text-[10px] tracking-[0.25em] text-[#7c8b74] uppercase font-bold">
            <Shield className="w-3.5 h-3.5" />
            <span>Clinical Verification Codes</span>
          </div>

          <h2 className="text-[34px] md:text-[50px] font-light font-serif tracking-tight text-[#111111] mb-8 leading-tight">
            Scientific Rigor <br />
            Without Compromise
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white border border-[#e7e0d7]/80 hover:border-[#7c8b74]/55 hover:shadow-md transition-all duration-300 flex flex-col items-start"
              >
                <CheckCircle2 className="w-5 h-5 text-[#7c8b74] mb-3" />
                <span className="text-[13px] font-bold text-[#111111] mb-1.5">{cert.title}</span>
                <p className="text-[11px] text-[#666666] leading-relaxed font-sans">{cert.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
