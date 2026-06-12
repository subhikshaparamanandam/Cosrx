'use client';

import React from 'react';
import { Star, Quote, Heart, CheckCircle2 } from 'lucide-react';

interface Review {
  id: string;
  name: string;
  location: string;
  concern: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
}

const REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Seo-yeon Park',
    location: 'Seoul, KR',
    concern: 'Acne-Prone & Sensitivity',
    rating: 5,
    text: 'The Niacinamide 15 Serum completely changed my oily skin within 2 weeks. The blemishes shrunk and my redness is almost gone. Best formulation I have ever tried!',
    date: 'May 24, 2026',
    verified: true,
  },
  {
    id: '2',
    name: 'Emily Henderson',
    location: 'Los Angeles, US',
    concern: 'Severe Dryness & Fine Lines',
    rating: 5,
    text: 'I layer the Snail Mucin under the Hyaluronic Cream and my skin stays dewy all day long. My dry, tight skin finally feels flexible and healthy again.',
    date: 'May 18, 2026',
    verified: true,
  },
  {
    id: '3',
    name: 'Ji-hoon Kim',
    location: 'Busan, KR',
    concern: 'Enlarged Pores & Texture',
    rating: 5,
    text: 'Highly recommend the AI skin quiz. The routine it suggested is absolute magic. Pores look significantly tighter and sebum levels are fully balanced.',
    date: 'May 12, 2026',
    verified: true,
  },
  {
    id: '4',
    name: 'Clara Dubois',
    location: 'Paris, FR',
    concern: 'Rosacea Redness & Burn',
    rating: 5,
    text: 'The Centella balm cools my active red spots immediately. Whenever my barrier is compromised or windburned, this is the only product that repairs it safely.',
    date: 'May 04, 2026',
    verified: true,
  },
  {
    id: '5',
    name: 'Marcus Vance',
    location: 'New York, US',
    concern: 'Melasma & Hyperpigmentation',
    rating: 5,
    text: 'I was highly skeptical of high-dose Vit C, but this L-Ascorbic Acid works beautifully. Dark spots from years of sun exposure are visibly fading away.',
    date: 'April 28, 2026',
    verified: true,
  },
];

export default function CommunitySection() {
  return (
    <section className="relative py-28 bg-[#F8F6F2] overflow-hidden select-none">
      
      {/* Editorial aesthetic grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto px-6 md:px-12 mb-16 relative z-10">
        <div className="max-w-xl">
          <div className="flex items-center gap-2 mb-4 font-mono text-[10px] tracking-[0.25em] text-[#7c8b74] uppercase font-bold">
            <Heart className="w-3.5 h-3.5" />
            <span>Customer Success Ledger</span>
          </div>

          <h2 className="text-[34px] md:text-[50px] font-serif font-light tracking-tight text-[#111111] leading-tight">
            The Barrier <br />
            Community
          </h2>
        </div>
      </div>

      {/* Infinite Horizontal Testimonials Marquee (CSS Driven) */}
      <div className="relative w-full overflow-hidden flex flex-col gap-4 z-10">
        
        {/* Track 1: Moving Left */}
        <div className="flex w-[200%] md:w-[150%] animate-marquee-left">
          
          {/* Double map list to ensure seamless endless wrap loop */}
          {[...REVIEWS, ...REVIEWS].map((rev, idx) => (
            <div
              key={`${rev.id}-${idx}`}
              className="w-[280px] md:w-[350px] shrink-0 p-6 rounded-2xl bg-white border border-[#e7e0d7] mx-2 flex flex-col justify-between shadow-sm relative overflow-hidden"
            >
              <Quote className="absolute -bottom-2 right-4 w-16 h-16 text-[#7c8b74]/5 pointer-events-none" />

              <div>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-0.5 text-[#7c8b74]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#7c8b74] text-transparent" />
                    ))}
                  </div>
                  <span className="text-[9px] font-mono text-[#777777] uppercase tracking-wide">
                    {rev.date}
                  </span>
                </div>

                <p className="text-[12px] text-[#555555] font-sans leading-relaxed mb-4 italic">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#F8F6F2] flex items-center justify-between">
                <div>
                  <h4 className="text-[12px] font-bold text-[#111111] flex items-center gap-1">
                    {rev.name}
                    {rev.verified && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#7c8b74]" />
                    )}
                  </h4>
                  <span className="text-[9px] font-mono text-[#777777] uppercase">{rev.location}</span>
                </div>

                <span className="px-2.5 py-1 rounded bg-[#7c8b74]/10 text-[#7c8b74] font-mono text-[9px] uppercase tracking-wider font-bold">
                  {rev.concern}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Embedded CSS custom animation keyframes directly inside component to ensure styles exist */}
      <style jsx global>{`
        @keyframes marquee-left {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .animate-marquee-left {
          animation: marquee-left 25s linear infinite;
        }
      `}</style>

    </section>
  );
}
