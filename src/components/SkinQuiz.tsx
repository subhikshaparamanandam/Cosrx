'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Check, ArrowRight, ArrowLeft, RefreshCw, ShoppingCart } from 'lucide-react';
import { useStore, PRODUCTS } from '@/store/useStore';
import MagneticButton from './MagneticButton';

interface QuizQuestion {
  key: 'skinType' | 'concern' | 'sensitivity' | 'goal';
  question: string;
  subtitle: string;
  options: { label: string; value: string; desc: string }[];
}

const QUESTIONS: QuizQuestion[] = [
  {
    key: 'skinType',
    question: 'Select your core skin classification',
    subtitle: 'Step 1: Establishing your lipid production baselines',
    options: [
      { label: 'Dry / Alipidic', value: 'Dry', desc: 'Lacks moisture, feels tight, shows flake patches' },
      { label: 'Oily / Seborrheic', value: 'Oily', desc: 'Excess shine, enlarged pores, frequent breakouts' },
      { label: 'Combination', value: 'Combination', desc: 'Oily T-zone, dry cheeks, reactive zones' },
      { label: 'Normal / Eudermic', value: 'Normal', desc: 'Perfectly balanced lipid-moisture harmony' },
    ],
  },
  {
    key: 'concern',
    question: 'What is your primary epidermal concern?',
    subtitle: 'Step 2: Identifying cellular stress catalysts',
    options: [
      { label: 'Acne & Clogged Pores', value: 'Acne & Clogged Pores', desc: 'Congestion, active blemishes, stubborn blackheads' },
      { label: 'Dehydration & Dryness', value: 'Dehydration & Dryness', desc: 'Deep moisture loss, fine lines, tight outer texture' },
      { label: 'Redness & Sensitivity', value: 'Redness & Sensitivity', desc: 'Irritated patches, micro-vascular flush, warm skin' },
      { label: 'Dark Spots & Dullness', value: 'Dark Spots & Dullness', desc: 'Post-acne scars, hyperpigmentation, tired complexion' },
    ],
  },
  {
    key: 'sensitivity',
    question: 'How does your skin respond to new actives?',
    subtitle: 'Step 3: Determining barrier defense thresholds',
    options: [
      { label: 'Extremely Sensitive', value: 'Extremely Sensitive', desc: 'Flushes quickly, reacts to fragrances or changes' },
      { label: 'Mildly Sensitive', value: 'Mildly Sensitive', desc: 'Occasional irritation, slightly reactive to strong acids' },
      { label: 'Non-Reactive / Resilient', value: 'Resilient', desc: 'Tolerates strong active formulations without issue' },
    ],
  },
  {
    key: 'goal',
    question: 'Define your primary skin optimization goal',
    subtitle: 'Step 4: Aligning active concentration targets',
    options: [
      { label: 'Smooth Skin Texture', value: 'Smooth Texture', desc: 'Refining pore walls and correcting micro-bumps' },
      { label: 'Clear Active Blemishes', value: 'Clear Blemishes', desc: 'Purging congestion and stopping acne recurrence' },
      { label: 'Deep Cellular Hydration', value: 'Deep Hydration', desc: 'Plumping inner layers and restoring natural dewiness' },
      { label: 'Anti-Aging & Radiance', value: 'Anti-Aging', desc: 'Erasing spot scars and shielding cellular oxidation' },
    ],
  },
];

export default function SkinQuiz() {
  const isQuizOpen = useStore((state) => state.isQuizOpen);
  const setQuizOpen = useStore((state) => state.setQuizOpen);
  
  const quizStep = useStore((state) => state.quizStep);
  const quizAnswers = useStore((state) => state.quizAnswers);
  const setQuizAnswer = useStore((state) => state.setQuizAnswer);
  const nextQuizStep = useStore((state) => state.nextQuizStep);
  const prevQuizStep = useStore((state) => state.prevQuizStep);
  const resetQuiz = useStore((state) => state.resetQuiz);
  
  const getQuizResult = useStore((state) => state.getQuizResult);
  const addToCart = useStore((state) => state.addToCart);

  const currentQuestion = quizStep < QUESTIONS.length ? QUESTIONS[quizStep] : QUESTIONS[0];
  const isFinished = quizStep >= QUESTIONS.length;
  
  // Custom generated recommendation
  const recommendedProducts = isFinished ? getQuizResult() : [];

  const handleSelectOption = (key: keyof typeof quizAnswers, value: string) => {
    setQuizAnswer(key, value);
    setTimeout(() => {
      nextQuizStep();
    }, 350); // Small fluid delay for visual feedback
  };

  const handleAddRoutineToCart = () => {
    recommendedProducts.forEach((prod) => {
      addToCart(prod, 1);
    });
    setQuizOpen(false);
  };

  return (
    <AnimatePresence>
      {isQuizOpen && (
        <div className="fixed inset-0 w-full h-full z-50 flex items-center justify-center px-4">
          
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => { setQuizOpen(false); resetQuiz(); }}
            className="absolute inset-0 w-full h-full bg-black/60 backdrop-blur-md"
          />

          {/* Main Quiz Sheet */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-2xl w-full bg-[#F8F6F2] rounded-3xl border border-[#e7e0d7] shadow-2xl overflow-hidden min-h-[520px] flex flex-col justify-between z-10"
          >
            {/* Header */}
            <div className="p-6 md:p-8 flex justify-between items-center border-b border-[#e7e0d7]/60 bg-white/40">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#7c8b74]" />
                <span className="font-mono text-[10px] tracking-[0.25em] text-[#7c8b74] uppercase font-bold">
                  Clinical Skin Profiler
                </span>
              </div>
              <button
                onClick={() => { setQuizOpen(false); resetQuiz(); }}
                className="w-8 h-8 rounded-full bg-white border border-[#e7e0d7] flex items-center justify-center text-[#222222] hover:bg-[#111111] hover:text-white transition-all duration-300 shadow-sm"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Progress Indicator */}
            {!isFinished && (
              <div className="w-full h-1 bg-[#e7e0d7]/40 relative">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: `${(quizStep / QUESTIONS.length) * 100}%` }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-y-0 left-0 bg-[#7c8b74]"
                />
              </div>
            )}

            {/* Body Content */}
            <div className="flex-grow p-6 md:p-10 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {!isFinished ? (
                  <motion.div
                    key={quizStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-6"
                  >
                    <div>
                      <span className="text-[10px] font-mono text-[#7c8b74] uppercase tracking-wider block mb-1">
                        {currentQuestion.subtitle}
                      </span>
                      <h3 className="text-[20px] md:text-[24px] font-medium text-[#111111] leading-tight">
                        {currentQuestion.question}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                      {currentQuestion.options.map((opt) => {
                        const isSelected = quizAnswers[currentQuestion.key] === opt.value;
                        return (
                          <button
                            key={opt.value}
                            onClick={() => handleSelectOption(currentQuestion.key, opt.value)}
                            className={`flex flex-col p-4 rounded-xl border text-left transition-all duration-300 relative ${
                              isSelected
                                ? 'bg-white border-[#7c8b74] shadow-md scale-[1.02]'
                                : 'bg-white/50 border-transparent hover:bg-white hover:border-[#e7e0d7] hover:shadow-sm'
                            }`}
                          >
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-[13px] font-bold text-[#111111]">{opt.label}</span>
                              {isSelected && (
                                <div className="w-4 h-4 rounded-full bg-[#7c8b74] flex items-center justify-center text-white">
                                  <Check className="w-2.5 h-2.5" />
                                </div>
                              )}
                            </div>
                            <p className="text-[11px] text-[#666666] leading-relaxed font-sans">{opt.desc}</p>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                ) : (
                  // Output personalized skincare routine
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-6"
                  >
                    <div className="text-center">
                      <span className="text-[10px] font-mono text-[#7c8b74] uppercase tracking-[0.25em] font-bold block mb-1">
                        Diagnostic Profile Complete
                      </span>
                      <h3 className="text-[22px] md:text-[26px] font-serif font-light text-[#111111]">
                        Your Tailored Clinical Routine
                      </h3>
                      <p className="text-[12px] text-[#666666] font-sans mt-2">
                        Designed to target <span className="font-semibold text-[#111111]">{quizAnswers.concern}</span> with optimal active biocompatibility.
                      </p>
                    </div>

                    {/* Recommendation Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                      {recommendedProducts.map((prod, idx) => (
                        <div
                          key={prod.id}
                          className="p-5 rounded-2xl bg-white border border-[#e7e0d7] shadow-sm relative flex flex-col justify-between"
                        >
                          {/* Phase step indicator */}
                          <div className="absolute top-4 right-4 px-2 py-0.5 rounded bg-[#7c8b74]/10 text-[#7c8b74] font-mono text-[9px] uppercase tracking-wider font-bold">
                            Step {idx + 1}: {prod.category}
                          </div>

                          <div>
                            <span className="text-[10px] text-[#7c8b74] font-bold font-mono tracking-wide uppercase">
                              {prod.activeIngredient} {prod.concentration}
                            </span>
                            <h4 className="text-[13px] font-bold text-[#111111] leading-snug mt-1 mb-2">
                              {prod.name}
                            </h4>
                            <p className="text-[11px] text-[#666666] leading-relaxed font-sans line-clamp-2">
                              {prod.description}
                            </p>
                          </div>

                          <div className="mt-4 pt-4 border-t border-[#F8F6F2] flex justify-between items-center">
                            <span className="text-[11px] text-[#777777] font-mono uppercase">Clinical Dose</span>
                            <span className="text-[13px] font-bold text-[#111111]">${prod.price}.00</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Instructions badge */}
                    <div className="p-4 rounded-xl bg-white/60 border border-[#e7e0d7] text-[11px] text-[#555555] font-sans leading-relaxed">
                      <span className="font-bold text-[#111111] block mb-1">Recommended Application:</span>
                      Layer the <span className="font-medium text-[#111111]">{recommendedProducts[0]?.name}</span> first to prepare cellular hydration. Once absorbed, apply the <span className="font-medium text-[#111111]">{recommendedProducts[1]?.name}</span> to lock the barrier shield.
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer Controls */}
            <div className="p-6 md:p-8 border-t border-[#e7e0d7]/60 bg-white/40 flex justify-between items-center">
              {!isFinished ? (
                <>
                  <button
                    onClick={prevQuizStep}
                    disabled={quizStep === 0}
                    className={`flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider ${
                      quizStep === 0 ? 'text-[#cccccc] cursor-not-allowed' : 'text-[#777777] hover:text-[#111111]'
                    }`}
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back
                  </button>

                  <span className="text-[11px] font-mono text-[#777777]">
                    0{quizStep + 1} / 0{QUESTIONS.length}
                  </span>
                </>
              ) : (
                <>
                  <button
                    onClick={() => { resetQuiz(); }}
                    className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#777777] hover:text-[#111111] transition-all"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Retake Diagnostic
                  </button>

                  <MagneticButton
                    onClick={handleAddRoutineToCart}
                    className="px-6 py-3.5 bg-[#7c8b74] text-white text-[11px] font-bold tracking-[0.2em] uppercase rounded-full shadow-md hover:shadow-lg transition-all flex items-center gap-2"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add Routine to Cart
                  </MagneticButton>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
