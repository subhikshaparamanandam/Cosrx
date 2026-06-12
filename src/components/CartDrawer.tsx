'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2, ShieldCheck, Sparkles, Check } from 'lucide-react';
import { useStore, PRODUCTS } from '@/store/useStore';
import MagneticButton from './MagneticButton';

export default function CartDrawer() {
  const cart = useStore((state) => state.cart);
  const isCartOpen = useStore((state) => state.isCartOpen);
  const setCartOpen = useStore((state) => state.setCartOpen);
  const updateQuantity = useStore((state) => state.updateQuantity);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const clearCart = useStore((state) => state.clearCart);

  const [checkoutStep, setCheckoutStep] = useState<'idle' | 'processing' | 'success'>('idle');

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingThreshold = 50;
  const isShippingFree = subtotal >= shippingThreshold;
  const shippingCost = subtotal > 0 && !isShippingFree ? 5.99 : 0;
  const total = subtotal + shippingCost;

  // Free Sample target calculations
  const progressPercent = Math.min(100, (subtotal / shippingThreshold) * 100);
  const amountToFree = shippingThreshold - subtotal;

  const handleCheckout = () => {
    setCheckoutStep('processing');
    setTimeout(() => {
      setCheckoutStep('success');
      setTimeout(() => {
        clearCart();
        setCheckoutStep('idle');
        setCartOpen(false);
      }, 2500);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 w-full h-full z-50 overflow-hidden flex justify-end select-none">
          
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm w-full h-full"
          />

          {/* Sliding Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="relative w-full max-w-md h-full bg-[#F8F6F2] border-l border-[#e7e0d7] shadow-2xl flex flex-col justify-between z-10"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#e7e0d7] bg-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#7c8b74]" />
                <span className="font-serif font-light text-[18px] text-[#111111]">Your Skincare Bag</span>
                <span className="px-2 py-0.5 rounded-full bg-[#7c8b74]/15 text-[#7c8b74] font-mono text-[10px] font-bold">
                  {cart.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="w-8 h-8 rounded-full border border-[#e7e0d7] flex items-center justify-center text-[#222222] hover:bg-[#111111] hover:text-white transition-all duration-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Cart Contents */}
            <div className="flex-grow p-6 overflow-y-auto space-y-4">
              
              {checkoutStep === 'idle' && (
                <>
                  {/* Free Sample Progress Bar */}
                  {subtotal > 0 && (
                    <div className="p-4 rounded-xl bg-white border border-[#e7e0d7] space-y-2">
                      <div className="flex justify-between items-center text-[11px] font-medium text-[#111111]">
                        <span className="flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5 text-[#7c8b74]" />
                          {isShippingFree ? 'Free Shipping & Deluxe Mucin Sample Unlocked!' : 'Clinical Gift Threshold'}
                        </span>
                        {!isShippingFree && (
                          <span className="font-mono text-[#777777]">${amountToFree.toFixed(2)} away</span>
                        )}
                      </div>
                      <div className="w-full h-1.5 bg-[#F8F6F2] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#7c8b74] to-[#a8b7a1] transition-all duration-500"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                      <p className="text-[9px] text-[#777777] leading-relaxed">
                        Unlock free standard shipping and a complimentary travel-size Snail Mucin 30ml on orders above $50.00.
                      </p>
                    </div>
                  )}

                  {/* Items List */}
                  {cart.length === 0 ? (
                    <div className="h-[250px] flex flex-col items-center justify-center text-center space-y-3">
                      <div className="w-12 h-12 rounded-full bg-white border border-[#e7e0d7] flex items-center justify-center text-[#999999]">
                        <ShoppingBag className="w-5 h-5" />
                      </div>
                      <span className="text-[13px] text-[#555555]">Your skincare bag is completely empty.</span>
                      <button
                        onClick={() => setCartOpen(false)}
                        className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#7c8b74] underline"
                      >
                        Return to Catalog
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {cart.map((item) => (
                        <div
                          key={item.product.id}
                          className="p-4 rounded-xl bg-white border border-[#e7e0d7] shadow-sm flex gap-4 items-center relative overflow-hidden"
                        >
                          {/* Soft background shape */}
                          <div className="w-14 h-14 rounded-lg bg-[#F8F6F2] shrink-0 border border-[#e7e0d7]/40 flex items-center justify-center text-center font-mono text-[9px] text-[#7c8b74] font-bold">
                            SERUM
                          </div>

                          {/* Description */}
                          <div className="flex-grow min-w-0">
                            <span className="text-[9px] font-mono text-[#7c8b74] font-bold block uppercase mb-0.5">
                              {item.product.activeIngredient} {item.product.concentration}
                            </span>
                            <h4 className="text-[12px] font-bold text-[#111111] leading-tight truncate">
                              {item.product.name}
                            </h4>
                            <span className="text-[12px] font-mono text-[#111111] block mt-1.5">
                              ${item.product.price}.00
                            </span>
                          </div>

                          {/* Controls */}
                          <div className="flex flex-col items-end gap-2 shrink-0">
                            <button
                              onClick={() => removeFromCart(item.product.id)}
                              className="text-[#aaaaaa] hover:text-[#c25d4e] transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>

                            <div className="flex items-center border border-[#e7e0d7] rounded-md bg-[#F8F6F2] overflow-hidden">
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                className="px-2 py-1 text-[#555555] hover:bg-white transition-all"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2.5 text-[11px] font-bold text-[#111111] font-mono">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                className="px-2 py-1 text-[#555555] hover:bg-white transition-all"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {/* PROCESSING LOADER VIEW */}
              {checkoutStep === 'processing' && (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-12 h-12 rounded-full border-2 border-[#7c8b74]/20 border-t-[#7c8b74] animate-spin" />
                  <span className="text-[10px] font-mono tracking-[0.2em] text-[#7c8b74] uppercase font-bold">
                    Establishing Secure Gateway
                  </span>
                  <p className="text-[12px] text-[#555555] max-w-xs font-sans">
                    Validating bio-order and allocating ingredient inventory from COSRX labs...
                  </p>
                </div>
              )}

              {/* SUCCESS VIEW */}
              {checkoutStep === 'success' && (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#7c8b74]/15 border border-[#7c8b74]/30 flex items-center justify-center text-[#7c8b74]">
                    <Check className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono tracking-[0.2em] text-[#7c8b74] uppercase font-bold">
                    Clinical Order Confirmed
                  </span>
                  <h3 className="text-[18px] font-serif font-light text-[#111111]">Dose Dispatched</h3>
                  <p className="text-[12px] text-[#555555] max-w-xs font-sans">
                    Thank you. Your skincare regimen has been logged. Preparing priority laboratory shipping.
                  </p>
                </div>
              )}
            </div>

            {/* Checkout Footer block */}
            {cart.length > 0 && checkoutStep === 'idle' && (
              <div className="p-6 border-t border-[#e7e0d7] bg-white space-y-4">
                <div className="space-y-2 text-[12px] text-[#555555] font-sans">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-mono text-[#111111] font-medium">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Dermal Shipping</span>
                    <span className="font-mono text-[#111111] font-medium">
                      {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#F8F6F2] text-[14px] text-[#111111] font-bold">
                    <span>Estimated Total</span>
                    <span className="font-mono">${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Secure Checkout button */}
                <MagneticButton
                  onClick={handleCheckout}
                  className="w-full py-4 bg-[#111111] text-white text-[11px] font-bold tracking-[0.2em] uppercase rounded-full shadow-lg hover:bg-[#222222] transition-all flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4 text-[#7c8b74]" />
                  Proceed to Secure Checkout
                </MagneticButton>

                <span className="block text-center text-[9px] font-mono text-[#aaaaaa] uppercase tracking-wider">
                  🔒 SSL Encrypted / Safe Skin Guarantee
                </span>
              </div>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
