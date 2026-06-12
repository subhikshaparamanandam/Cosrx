'use client';

import React, { useState } from 'react';
import { ShoppingBag, Terminal, Heart, Sparkles, Menu, X, ShieldAlert } from 'lucide-react';
import { useStore } from '@/store/useStore';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const cart = useStore((state) => state.cart);
  const wishlist = useStore((state) => state.wishlist);
  
  const setCartOpen = useStore((state) => state.setCartOpen);
  const setQuizOpen = useStore((state) => state.setQuizOpen);
  const setAssistantOpen = useStore((state) => state.setAssistantOpen);

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleScrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-white/75 backdrop-blur-md border-b border-[#e7e0d7]/40 px-6 md:px-12 py-4 flex items-center justify-between transition-all duration-300 select-none">
      
      {/* Brand Logo branding (Left) */}
      <div className="flex flex-col items-start leading-none cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <span className="text-[17px] md:text-[20px] font-serif font-light tracking-[0.2em] text-[#111111] uppercase">
          C O S R X
        </span>
        <span className="text-[7px] tracking-[0.35em] font-mono text-[#7c8b74] uppercase font-bold mt-1.5">
          Clinical Science
        </span>
      </div>

      {/* Desktop Menu links (Center) */}
      <nav className="hidden md:flex items-center gap-8 text-[10.5px] tracking-[0.2em] font-mono uppercase text-[#555555]">
        <button onClick={() => handleScrollTo('collection-section')} className="relative group py-1 hover:text-[#111111] transition-colors">
          Catalog
          <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#7c8b74] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
        </button>
        <button onClick={() => handleScrollTo('science-section')} className="relative group py-1 hover:text-[#111111] transition-colors">
          Ingredients
          <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#7c8b74] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
        </button>
        <button onClick={() => handleScrollTo('results-section')} className="relative group py-1 hover:text-[#111111] transition-colors">
          Transformation
          <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#7c8b74] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
        </button>
        <button onClick={() => setQuizOpen(true)} className="relative group py-1 flex items-center gap-1.5 text-[#7c8b74] font-bold hover:text-[#7c8b74]/80 transition-colors">
          <Sparkles className="w-3 h-3" />
          Skin Quiz
          <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#7c8b74] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
        </button>
      </nav>

      {/* Utility Actions (Right) */}
      <div className="flex items-center gap-3.5 md:gap-5">
        
        {/* Wishlist Icon Counter */}
        <div className="relative flex items-center text-[#555555] hover:text-[#111111] transition-colors cursor-pointer" onClick={() => handleScrollTo('collection-section')}>
          <Heart className="w-[18px] h-[18px]" />
          {wishlist.length > 0 && (
            <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-[#c25d4e] rounded-full text-white font-mono text-[7.5px] font-bold flex items-center justify-center">
              {wishlist.length}
            </span>
          )}
        </div>

        {/* AI Assistant drawer trigger */}
        <button
          onClick={() => setAssistantOpen(true)}
          className="relative flex items-center text-[#555555] hover:text-[#7c8b74] transition-colors"
        >
          <Terminal className="w-[18px] h-[18px]" />
          {/* Active glowing green indicator dot */}
          <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-[#7c8b74] rounded-full animate-ping pointer-events-none" />
          <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-[#7c8b74] rounded-full pointer-events-none" />
        </button>

        {/* E-Commerce Bag trigger */}
        <button
          onClick={() => setCartOpen(true)}
          className="relative flex items-center text-[#555555] hover:text-[#111111] transition-colors"
        >
          <ShoppingBag className="w-[18px] h-[18px]" />
          {cartItemsCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#111111] rounded-full text-white font-mono text-[8px] font-bold flex items-center justify-center border border-white">
              {cartItemsCount}
            </span>
          )}
        </button>

        {/* Mobile Menu trigger */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden flex items-center text-[#111111] hover:opacity-80 transition-opacity"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

      </div>

      {/* Mobile Menu slide down panel */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-[#e7e0d7] shadow-lg flex flex-col p-6 space-y-4 text-[11px] tracking-[0.2em] font-mono uppercase text-[#555555] z-30 md:hidden animate-fade-in">
          <button onClick={() => handleScrollTo('collection-section')} className="text-left py-2 hover:text-[#111111] transition-colors">
            Catalog Explore
          </button>
          <button onClick={() => handleScrollTo('science-section')} className="text-left py-2 hover:text-[#111111] transition-colors">
            Active Ingredients
          </button>
          <button onClick={() => handleScrollTo('results-section')} className="text-left py-2 hover:text-[#111111] transition-colors">
            Proven Results
          </button>
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              setQuizOpen(true);
            }}
            className="text-left py-2 text-[#7c8b74] font-bold flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Skin Diagnostic Quiz
          </button>
        </div>
      )}

    </header>
  );
}
