'use client';

import React from 'react';
import { ArrowUpRight, BookOpen, Clock, Award } from 'lucide-react';

interface Article {
  id: string;
  category: string;
  title: string;
  summary: string;
  readTime: string;
  reviewer: string;
  date: string;
}

const ARTICLES: Article[] = [
  {
    id: '1',
    category: 'Ingredient Science',
    title: 'Demystifying Snail Mucin: The Cellular Science of Epidermal Recovery',
    summary: 'An in-depth look at how chondroitin sulfate complexes and biological copper peptides trigger cellular repair and boost collagen density in compromised acne-prone skin.',
    readTime: '6 Min Read',
    reviewer: 'Dr. Seo-jin Han, Dermatologist',
    date: 'June 01, 2026',
  },
  {
    id: '2',
    category: 'Routine Architecture',
    title: 'The Synergy Protocol: Layering Niacinamide & Pure Vitamin C Safely',
    summary: 'Breaking down traditional myths surrounding antioxidant combinations. Discover how to balance Vitamin B3 and L-Ascorbic Acid concentrations to erase spot scars without flushing.',
    readTime: '5 Min Read',
    reviewer: 'Dr. Clara Yoon, Chief Chemist',
    date: 'May 28, 2026',
  },
  {
    id: '3',
    category: 'Acne Solutions',
    title: 'The Inflammation Flush: How Centella Asiatica Quiets Hormonal Breakouts',
    summary: 'A look at Madecassoside extraction methods. How this ancient clinical herb stimulates vascular blood circulation and suppresses inflammatory skin biomarkers.',
    readTime: '4 Min Read',
    reviewer: 'Dr. Min-ho Park, Dermal Therapist',
    date: 'May 15, 2026',
  },
];

export default function BlogSection() {
  return (
    <section className="relative py-28 px-6 md:px-12 bg-white overflow-hidden select-none">
      {/* Editorial aesthetic line grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto z-20 relative">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-[#e7e0d7] pb-8">
          <div>
            <div className="flex items-center gap-2 mb-4 font-mono text-[10px] tracking-[0.25em] text-[#7c8b74] uppercase font-bold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Dermal Education Journal</span>
            </div>

            <h2 className="text-[34px] md:text-[50px] font-serif font-light tracking-tight text-[#111111] leading-tight">
              Science & Education
            </h2>
          </div>

          <p className="text-[14px] text-[#555555] font-light leading-relaxed max-w-sm font-sans">
            Delve into active ingredient pairings, routine structures, and Korean beauty tips approved by chief cosmetic biologists and clinical dermatologists.
          </p>
        </div>

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ARTICLES.map((art) => (
            <div
              key={art.id}
              className="group p-6 rounded-3xl bg-[#F8F6F2]/60 border border-[#e7e0d7] hover:bg-white hover:border-[#7c8b74] hover:shadow-xl hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between"
            >
              <div>
                {/* Premium Editorial Journal Image */}
                <div className="w-full h-[180px] rounded-2xl bg-white border border-[#e7e0d7]/20 mb-6 flex items-center justify-center relative overflow-hidden">
                  <img
                    src="/products/editorial_science.png"
                    alt={art.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.03),transparent)] pointer-events-none" />
                </div>

                {/* Category & Readtime row */}
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-mono text-[#7c8b74] uppercase tracking-wider font-bold">
                    {art.category}
                  </span>
                  <div className="flex items-center gap-1 text-[10px] text-[#777777] font-mono">
                    <Clock className="w-3 h-3" />
                    <span>{art.readTime}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-[16px] font-medium text-[#111111] leading-snug mb-3 group-hover:text-[#7c8b74] transition-colors line-clamp-2">
                  {art.title}
                </h3>

                {/* Summary */}
                <p className="text-[12px] text-[#666666] leading-relaxed mb-6 font-sans font-light line-clamp-3">
                  {art.summary}
                </p>
              </div>

              {/* Bottom reviews review stamping and trigger */}
              <div className="pt-4 border-t border-[#e7e0d7]/40 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[10px] text-[#555555] font-mono">
                  <Award className="w-3.5 h-3.5 text-[#7c8b74]" />
                  <span>Derm-Approved</span>
                </div>

                <div className="w-8 h-8 rounded-full bg-white border border-[#e7e0d7] flex items-center justify-center text-[#111111] group-hover:bg-[#111111] group-hover:text-white transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
