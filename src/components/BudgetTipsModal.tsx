import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, HelpCircle } from 'lucide-react';
import { BUDGET_CATEGORIES, TRANSLATIONS } from '../data';
import { Language } from '../types';

interface BudgetTipsModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export default function BudgetTipsModal({ isOpen, onClose, language }: BudgetTipsModalProps) {
  const [activeCategory, setActiveCategory] = useState<number>(0);
  const t = TRANSLATIONS[language];
  const categories = BUDGET_CATEGORIES[language];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-bg-dark border border-border-gold rounded-xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="bg-bg-card text-white p-6 relative flex-shrink-0 border-b border-border-subtle text-left">
              <h3 className="text-xl sm:text-2xl font-serif font-light tracking-wide uppercase text-white">
                {language === 'EN' ? 'Poland on a Budget Guide' : 'Przewodnik: Polska na każdą kieszeń'}
              </h3>
              <p className="text-[10px] text-gold mt-1 uppercase tracking-[0.25em] font-mono">
                {language === 'EN' ? 'SAVING SECRETS & LOCAL ADVICE' : 'SEKRETY OSZCZĘDZANIA I LOKALNE RADY'}
              </p>
              
              <button
                onClick={onClose}
                className="absolute top-6 right-6 text-neutral-400 hover:text-gold transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Category Selector */}
            <div className="bg-[#0c0c0c] p-2 overflow-x-auto flex gap-1.5 border-b border-border-subtle scrollbar-none flex-shrink-0">
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveCategory(idx)}
                  className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded whitespace-nowrap transition-all duration-200 flex-1 cursor-pointer ${
                    activeCategory === idx
                      ? 'bg-gold text-black shadow-sm font-black'
                      : 'text-neutral-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>

            {/* Content (Scrollable) */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 text-left">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <h4 className="text-base font-serif text-white tracking-wide border-l-2 border-gold pl-3">
                  {categories[activeCategory].title}
                </h4>

                <div className="space-y-4">
                  {categories[activeCategory].tips.map((tip, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-bg-card border border-border-subtle rounded flex gap-3 text-xs sm:text-sm text-neutral-300 shadow-sm"
                    >
                      <div className="flex-shrink-0 w-6 h-6 bg-bg-dark border border-border-gold text-gold rounded-full flex items-center justify-center font-mono text-xs font-bold mt-0.5">
                        {idx + 1}
                      </div>
                      <p className="leading-relaxed font-sans font-light">{tip}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Footer */}
            <div className="border-t border-border-subtle p-6 bg-bg-card flex items-center justify-between flex-shrink-0">
              <span className="text-[10px] text-neutral-500 font-mono tracking-wider flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-gold/60" />
                {language === 'EN' ? 'UPDATED WITH LOCAL SCOUT TIPS' : 'AKTUALIZOWANE PRZEZ SKAUTÓW'}
              </span>
              <button
                onClick={onClose}
                className="px-5 py-2 bg-transparent border border-border-subtle hover:bg-white/5 text-neutral-300 text-[10px] font-bold uppercase tracking-[0.2em] rounded transition-colors cursor-pointer"
              >
                {t.modalClose}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
