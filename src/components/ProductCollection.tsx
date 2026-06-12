'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingCart, Star, Sparkles, Filter, ChevronRight, SlidersHorizontal, Info, X } from 'lucide-react';
import { useStore, PRODUCTS, Product } from '@/store/useStore';
import MagneticButton from './MagneticButton';

const CATEGORIES = ['All', 'Cleanser', 'Toner', 'Essence', 'Serum', 'Moisturizer', 'Cream', 'Patch'];
const CONCERNS = ['All Concerns', 'Dryness', 'Acne', 'Redness', 'Sensitivity', 'Dullness', 'Enlarged Pores'];

export default function ProductCollection() {
  const [selectedCat, setSelectedCat] = useState('All');
  const [selectedConcern, setSelectedConcern] = useState('All Concerns');
  
  // Quick view drawer state
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const addToCart = useStore((state) => state.addToCart);
  const wishlist = useStore((state) => state.wishlist);
  const toggleWishlist = useStore((state) => state.toggleWishlist);

  // Filtering Logic
  const filteredProducts = PRODUCTS.filter((prod) => {
    const matchesCat = selectedCat === 'All' || prod.category.toLowerCase() === selectedCat.toLowerCase();
    const matchesConcern =
      selectedConcern === 'All Concerns' ||
      prod.skinConcerns.some((concern) => concern.toLowerCase().includes(selectedConcern.toLowerCase().split(' ')[0]));
    return matchesCat && matchesConcern;
  });

  return (
    <section id="collection-section" className="relative min-h-screen w-full py-28 px-6 md:px-12 bg-white overflow-hidden select-none">
      
      {/* Editorial backdrop circles */}
      <div className="absolute left-[10%] top-[20%] w-[300px] h-[300px] rounded-full bg-[#7c8b74]/5 blur-[60px] pointer-events-none" />
      <div className="absolute right-[5%] bottom-[15%] w-[450px] h-[450px] rounded-full bg-[#e7e0d7]/30 blur-[80px] pointer-events-none animate-pulse duration-[10000ms]" />

      <div className="max-w-6xl w-full mx-auto z-20 relative">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-4 font-mono text-[10px] tracking-[0.25em] text-[#7c8b74] uppercase font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Science-Backed Formulation Catalog</span>
          </div>

          <h2 className="text-[36px] md:text-[52px] font-serif font-light tracking-tight text-[#111111] leading-tight mb-6">
            Prescriptive Skincare
          </h2>
          <p className="text-[14px] text-[#555555] font-light leading-relaxed font-sans">
            Explore our curated Korean formulations. Each product is engineered with clinical active percentages to rapidly target cellular inflammation and support total skin barrier regeneration.
          </p>
        </div>

        {/* Filters Panel */}
        <div className="flex flex-col gap-6 mb-12 border-b border-[#e7e0d7]/50 pb-8">
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] tracking-[0.2em] font-mono font-bold uppercase text-[#777777] mr-3 flex items-center gap-1">
              <Filter className="w-3 h-3 text-[#7c8b74]" /> Categories:
            </span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-5 py-2.5 rounded-full text-[11px] font-mono uppercase tracking-wider transition-all duration-300 ${
                  selectedCat === cat
                    ? 'bg-[#111111] text-white shadow-sm'
                    : 'bg-[#F8F6F2] text-[#555555] hover:bg-[#e7e0d7]/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Concerns Filter Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] tracking-[0.2em] font-mono font-bold uppercase text-[#777777] mr-3 flex items-center gap-1">
              <SlidersHorizontal className="w-3 h-3 text-[#7c8b74]" /> Skin Concerns:
            </span>
            {CONCERNS.map((concern) => (
              <button
                key={concern}
                onClick={() => setSelectedConcern(concern)}
                className={`px-4 py-2 rounded-lg text-[11px] font-sans font-medium transition-all duration-300 border ${
                  selectedConcern === concern
                    ? 'border-[#7c8b74] bg-[#7c8b74]/10 text-[#7c8b74]'
                    : 'border-transparent bg-[#F8F6F2]/60 text-[#777777] hover:bg-[#F8F6F2]'
                }`}
              >
                {concern}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((prod) => {
              const inWishlist = wishlist.includes(prod.id);
              return (
                <motion.div
                  key={prod.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="group rounded-3xl glass-premium shadow-sm hover:shadow-xl hover:border-[#7c8b74]/40 hover:-translate-y-2 transition-all duration-500 p-6 flex flex-col justify-between relative overflow-hidden sheen-container"
                >
                  {/* Heart Wishlist button */}
                  <button
                    onClick={() => toggleWishlist(prod.id)}
                    className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white border border-[#e7e0d7] flex items-center justify-center text-[#999999] hover:text-[#c25d4e] transition-colors shadow-sm z-10"
                  >
                    <Heart className={`w-4 h-4 transition-transform duration-300 ${
                      inWishlist ? 'fill-[#c25d4e] text-[#c25d4e] scale-110' : 'hover:scale-110'
                    }`} />
                  </button>

                  {/* Active concentration badge */}
                  <div className="absolute top-6 left-6 px-3 py-1 rounded-full bg-white/80 border border-[#e7e0d7] backdrop-blur-sm font-mono text-[9px] font-bold text-[#7c8b74] uppercase tracking-wider">
                    {prod.activeIngredient} {prod.concentration}
                  </div>

                  {/* Premium Product Image Container */}
                  <div className="w-full h-[220px] rounded-2xl bg-white/70 border border-[#e7e0d7]/40 flex items-center justify-center relative mt-6 mb-6 overflow-hidden shadow-inner group-hover:bg-white transition-colors duration-500">
                    <img
                      src={prod.imageUrl}
                      alt={prod.name}
                      className="max-h-[85%] max-w-[85%] object-contain transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.2),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  </div>

                  {/* Title & Review Details */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono tracking-widest text-[#777777] uppercase font-bold">
                        {prod.category}
                      </span>
                      <div className="flex items-center gap-1 text-[11px] text-[#7c8b74] font-mono">
                        <Star className="w-3 h-3 fill-[#7c8b74] text-transparent" />
                        <span>{prod.rating}</span>
                        <span className="text-[10px] text-[#aaaaaa]">({prod.reviewsCount})</span>
                      </div>
                    </div>

                    <h3 className="text-[16px] font-medium text-[#111111] leading-tight line-clamp-1 group-hover:text-[#7c8b74] transition-colors">
                      {prod.name}
                    </h3>
                    <p className="text-[12px] text-[#666666] leading-relaxed line-clamp-2 font-sans font-light">
                      {prod.description}
                    </p>
                  </div>

                  {/* Pricing and Action Buttons */}
                  <div className="mt-6 pt-4 border-t border-[#e7e0d7]/40 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] text-[#777777] font-mono uppercase block leading-none mb-1">MSRP Dose</span>
                      <span className="text-[18px] font-bold text-[#111111] font-mono">${prod.price}.00</span>
                    </div>

                    <div className="flex gap-2">
                      {/* Info Button: Quick view */}
                      <button
                        onClick={() => setQuickViewProduct(prod)}
                        className="w-10 h-10 rounded-full border border-[#e7e0d7] flex items-center justify-center text-[#555555] bg-white hover:bg-[#111111] hover:text-white transition-all duration-300"
                      >
                        <Info className="w-4 h-4" />
                      </button>

                      {/* Add to Cart button */}
                      <MagneticButton
                        onClick={() => addToCart(prod, 1)}
                        className="px-4 py-2.5 bg-[#111111] text-white text-[10px] font-bold tracking-[0.2em] uppercase rounded-full hover:shadow-lg transition-all flex items-center gap-1.5"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        Add
                      </MagneticButton>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Quick View Drawer Modal */}
        <AnimatePresence>
          {quickViewProduct && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="max-w-xl w-full bg-[#F8F6F2] rounded-3xl border border-[#e7e0d7] shadow-2xl p-6 md:p-8 relative overflow-hidden"
              >
                <button
                  onClick={() => setQuickViewProduct(null)}
                  className="absolute top-6 right-6 w-8 h-8 rounded-full border border-[#e7e0d7] bg-white flex items-center justify-center text-[#222222] hover:bg-[#111111] hover:text-white transition-all shadow-sm"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="space-y-6">
                  {/* Category Details */}
                  <div>
                    <span className="px-3 py-1 rounded bg-[#7c8b74]/10 text-[#7c8b74] font-mono text-[9px] uppercase tracking-wider font-bold">
                      {quickViewProduct.activeIngredient} {quickViewProduct.concentration}
                    </span>
                    <h3 className="text-[20px] md:text-[24px] font-serif font-light text-[#111111] mt-3">
                      {quickViewProduct.name}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-[13px] text-[#555555] font-sans leading-relaxed font-light">
                    {quickViewProduct.description}
                  </p>

                  {/* Benefits */}
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono text-[#7c8b74] uppercase tracking-widest font-bold block">
                      Targeted Clinical Benefits:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[12px] text-[#444444]">
                      {quickViewProduct.benefits.map((b, idx) => (
                        <div key={idx} className="flex gap-2 items-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#7c8b74]" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Application instructions */}
                  <div className="p-4 rounded-xl bg-white border border-[#e7e0d7] space-y-1">
                    <span className="text-[9px] font-mono text-[#111111] uppercase tracking-widest font-bold block">
                      Application Guidelines:
                    </span>
                    <p className="text-[11px] text-[#666666] leading-relaxed font-sans">
                      {quickViewProduct.usage}
                    </p>
                  </div>

                  {/* Pricing Actions */}
                  <div className="pt-4 border-t border-[#e7e0d7]/40 flex justify-between items-center">
                    <div>
                      <span className="text-[10px] text-[#777777] font-mono uppercase block mb-0.5">Dose Price</span>
                      <span className="text-[22px] font-bold text-[#111111] font-mono">${quickViewProduct.price}.00</span>
                    </div>

                    <MagneticButton
                      onClick={() => {
                        addToCart(quickViewProduct, 1);
                        setQuickViewProduct(null);
                      }}
                      className="px-8 py-4 bg-[#111111] text-white text-[11px] font-bold tracking-[0.2em] uppercase rounded-full shadow-lg hover:bg-[#222222] transition-all flex items-center gap-2"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Add to Shopping Bag
                    </MagneticButton>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
