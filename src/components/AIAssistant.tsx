'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, MessageCircle, Send, Award, HelpCircle, Terminal } from 'lucide-react';
import { useStore } from '@/store/useStore';
import MagneticButton from './MagneticButton';

const QUICK_SUGGESTIONS = [
  'Tell me about Snail Mucin 96%',
  'Recommend an Acne Routine',
  'How does Niacinamide refine pores?',
  'Suggest a severe Dry Skin regimen',
];

export default function AIAssistant() {
  const isAssistantOpen = useStore((state) => state.isAssistantOpen);
  const setAssistantOpen = useStore((state) => state.setAssistantOpen);
  const messages = useStore((state) => state.assistantMessages);
  const sendMessage = useStore((state) => state.sendAssistantMessage);

  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    sendMessage(text);
    setInputValue('');
    setIsTyping(true);
    // Hide typing loader after 1 second when the store reply gets added
    setTimeout(() => {
      setIsTyping(false);
    }, 1000);
  };

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <AnimatePresence>
      {isAssistantOpen && (
        <div className="fixed inset-0 w-full h-full z-50 overflow-hidden flex justify-end select-none">
          
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAssistantOpen(false)}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm w-full h-full"
          />

          {/* Chat Drawer Side Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 220 }}
            className="relative w-full max-w-md h-full bg-[#F8F6F2] border-l border-[#e7e0d7] shadow-2xl flex flex-col justify-between z-10"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#e7e0d7] bg-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-[#7c8b74]" />
                <div>
                  <span className="font-serif font-light text-[18px] text-[#111111] block leading-none">AURA Science Bot</span>
                  <span className="text-[9px] tracking-wider font-mono text-[#7c8b74] uppercase font-bold mt-1.5 inline-block">
                    Clinical AI Consulting
                  </span>
                </div>
              </div>
              <button
                onClick={() => setAssistantOpen(false)}
                className="w-8 h-8 rounded-full border border-[#e7e0d7] flex items-center justify-center text-[#222222] hover:bg-[#111111] hover:text-white transition-all duration-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-grow p-6 overflow-y-auto space-y-4 flex flex-col">
              
              {/* Disclaimer badge */}
              <div className="p-3.5 rounded-xl bg-white border border-[#e7e0d7] flex items-start gap-2.5">
                <Award className="w-4 h-4 text-[#7c8b74] shrink-0 mt-0.5" />
                <p className="text-[10px] text-[#777777] font-sans leading-relaxed">
                  Consultations are simulated based on standard dermatologist formulations and ingredient concentrations.
                </p>
              </div>

              {/* Message history */}
              <div className="space-y-4 flex-grow">
                {messages.map((msg) => {
                  const isBot = msg.sender === 'assistant';
                  return (
                    <div
                      key={msg.id}
                      className={`flex ${isBot ? 'justify-start' : 'justify-end'}`}
                    >
                      <div
                        className={`max-w-[85%] p-4 rounded-2xl border text-[13px] leading-relaxed font-sans shadow-sm ${
                          isBot
                            ? 'bg-white border-[#e7e0d7] text-[#333333]'
                            : 'bg-[#111111] border-[#111111] text-white'
                        }`}
                      >
                        {/* Message author tag */}
                        <span className={`block text-[8px] font-mono tracking-widest uppercase mb-1 ${
                          isBot ? 'text-[#7c8b74] font-bold' : 'text-white/40'
                        }`}>
                          {isBot ? 'Clinical Intelligence' : 'Visitor ID'}
                        </span>
                        <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                      </div>
                    </div>
                  );
                })}

                {/* Bot typing loader bubble */}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-[#e7e0d7] max-w-[85%] p-4 rounded-2xl shadow-sm flex items-center gap-1.5 py-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7c8b74] animate-bounce" />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7c8b74] animate-bounce delay-150" />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7c8b74] animate-bounce delay-300" />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick helper tag buttons (suggested query tags) */}
              {messages.length < 5 && (
                <div className="space-y-2 pt-4 border-t border-[#e7e0d7]/60">
                  <span className="flex items-center gap-1 text-[9px] font-mono text-[#777777] uppercase tracking-wider">
                    <HelpCircle className="w-3 h-3 text-[#7c8b74]" />
                    Dermal Query Suggestions:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_SUGGESTIONS.map((sug, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSend(sug)}
                        className="px-3 py-1.5 rounded-lg border border-[#e7e0d7] bg-white hover:border-[#7c8b74] hover:bg-[#7c8b74]/5 transition-all text-left text-[11px] text-[#444444] font-sans"
                      >
                        {sug}
                      </button>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Text Input Footer */}
            <div className="p-4 border-t border-[#e7e0d7] bg-white">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ask about active barrier concentrations..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSend(inputValue);
                  }}
                  className="flex-grow px-4 py-3 rounded-full border border-[#e7e0d7] bg-[#F8F6F2] focus:outline-none focus:border-[#7c8b74] text-[13px] font-sans"
                />
                <button
                  onClick={() => handleSend(inputValue)}
                  className="w-11 h-11 rounded-full bg-[#111111] text-white flex items-center justify-center hover:bg-[#7c8b74] transition-all shrink-0 shadow-md"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
