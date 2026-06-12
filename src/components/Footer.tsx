'use client';

import React, { useState } from 'react';
import { Send, Sparkles, ShieldCheck, Mail } from 'lucide-react';
import MagneticButton from './MagneticButton';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 3000);
  };

  return (
    <footer className="relative bg-[#F8F6F2] border-t border-[#e7e0d7] pt-24 pb-12 px-6 md:px-12 select-none overflow-hidden">
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
        
        {/* Brand Core info (Left) */}
        <div className="md:col-span-5 space-y-6">
          <div className="flex flex-col items-start leading-none">
            <span className="text-[20px] md:text-[24px] font-serif font-light tracking-[0.25em] text-[#111111] uppercase">
              C O S R X
            </span>
            <span className="text-[8px] tracking-[0.35em] font-mono text-[#7c8b74] uppercase font-bold mt-2">
              Clinical Science
            </span>
          </div>

          <p className="text-[13px] text-[#555555] font-light leading-relaxed max-w-sm font-sans">
            Our mission is skin barrier optimization through minimal chemistry, ingredient transparency, and clinically proven biological research. Designed in collaboration with Seoul cosmetic dermatologists.
          </p>

          {/* Interactive Newsletter */}
          <form onSubmit={handleSubscribe} className="space-y-3 max-w-sm pt-2">
            <span className="flex items-center gap-1.5 text-[9px] font-mono text-[#7c8b74] uppercase tracking-wider font-bold">
              <Mail className="w-3.5 h-3.5" />
              Subscribe to Lab Bulletins:
            </span>

            <div className="flex gap-2">
              <input
                type="email"
                placeholder={subscribed ? 'Subscribed successfully' : 'Enter your laboratory email...'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={subscribed}
                className="flex-grow px-4 py-3 rounded-full border border-[#e7e0d7] bg-white focus:outline-none focus:border-[#7c8b74] text-[12px] font-sans disabled:opacity-50"
              />
              <MagneticButton
                type="submit"
                className="px-5 py-3 bg-[#111111] text-white text-[10px] font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#7c8b74] transition-colors shrink-0"
              >
                {subscribed ? 'Done' : 'Join'}
              </MagneticButton>
            </div>
          </form>
        </div>

        {/* Links Col 1 (Product lines) */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="text-[10px] tracking-[0.2em] font-mono text-[#111111] uppercase font-bold">
            Formulations
          </h4>
          <ul className="space-y-2.5 text-[12px] text-[#555555] font-sans font-light">
            <li className="hover:text-[#7c8b74] transition-colors cursor-pointer">Snail Mucin 96</li>
            <li className="hover:text-[#7c8b74] transition-colors cursor-pointer">Niacinamide 15</li>
            <li className="hover:text-[#7c8b74] transition-colors cursor-pointer">Hyaluronic 3% Cream</li>
            <li className="hover:text-[#7c8b74] transition-colors cursor-pointer">Centella Soothing Balm</li>
            <li className="hover:text-[#7c8b74] transition-colors cursor-pointer">Vitamin C 23 Ampoule</li>
          </ul>
        </div>

        {/* Links Col 2 (Research details) */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="text-[10px] tracking-[0.2em] font-mono text-[#111111] uppercase font-bold">
            Dermatology
          </h4>
          <ul className="space-y-2.5 text-[12px] text-[#555555] font-sans font-light">
            <li className="hover:text-[#7c8b74] transition-colors cursor-pointer">Clinical Reports</li>
            <li className="hover:text-[#7c8b74] transition-colors cursor-pointer">Barrier Science</li>
            <li className="hover:text-[#7c8b74] transition-colors cursor-pointer">Efficacy Audits</li>
            <li className="hover:text-[#7c8b74] transition-colors cursor-pointer">Derm-Collabs</li>
            <li className="hover:text-[#7c8b74] transition-colors cursor-pointer">Testing Standards</li>
          </ul>
        </div>

        {/* Links Col 3 (Customer Concierge) */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-[10px] tracking-[0.2em] font-mono text-[#111111] uppercase font-bold">
            Lab Support
          </h4>
          <ul className="space-y-2.5 text-[12px] text-[#555555] font-sans font-light">
            <li className="hover:text-[#7c8b74] transition-colors cursor-pointer">Clinical Consultations</li>
            <li className="hover:text-[#7c8b74] transition-colors cursor-pointer">Secure Track & Trace</li>
            <li className="hover:text-[#7c8b74] transition-colors cursor-pointer">Subscription Support</li>
            <li className="hover:text-[#7c8b74] transition-colors cursor-pointer">Return & Exchange</li>
            <li className="hover:text-[#7c8b74] transition-colors cursor-pointer">FAQs Ledger</li>
          </ul>
        </div>

      </div>

      {/* Footer Bottom Credentials and Disclaimers */}
      <div className="max-w-6xl w-full mx-auto border-t border-[#e7e0d7] pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-[10px] font-mono text-[#777777] uppercase tracking-wider">
        
        <div className="flex flex-wrap items-center gap-6">
          <span>© 2026 COSRX.</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#e7e0d7]" />
          <span>Made in Seoul, South Korea</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#7c8b74]" />
            <span>Derm-Tested Safe</span>
          </div>
          <span className="w-1.5 h-1.5 rounded-full bg-[#e7e0d7]" />
          <span>100% Recyclable Glass</span>
        </div>

      </div>
    </footer>
  );
}
