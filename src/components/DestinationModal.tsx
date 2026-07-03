import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, DollarSign, Clock, Check, Calendar } from 'lucide-react';
import { Destination, Language } from '../types';
import { TRANSLATIONS } from '../data';

interface DestinationModalProps {
  destination: Destination | null;
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onOpenBooking: (destination: Destination) => void;
}

export default function DestinationModal({
  destination,
  isOpen,
  onClose,
  language,
  onOpenBooking
}: DestinationModalProps) {
  if (!destination) return null;

  const t = TRANSLATIONS[language];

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
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-3xl bg-bg-dark border border-border-gold rounded-xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
          >
            {/* Header Banner Image */}
            <div className="relative h-64 sm:h-80 w-full flex-shrink-0 border-b border-border-subtle">
              <img
                src={destination.imageUrl}
                alt={destination.name[language]}
                className="w-full h-full object-cover grayscale opacity-75"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/30 to-transparent" />
              
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 bg-black/60 hover:bg-gold hover:text-black text-white p-2 rounded border border-border-subtle transition-all backdrop-blur-md cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Title & Price on Image */}
              <div className="absolute bottom-6 left-6 right-6 text-white text-left">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-gold text-black text-[10px] font-mono font-bold tracking-widest px-2.5 py-1 rounded">
                    {t.from} €{destination.price}
                  </span>
                  <span className="bg-black/50 text-gold-light text-[10px] font-mono px-2.5 py-1 rounded border border-border-gold backdrop-blur-sm flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {destination.duration[language]}
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-serif font-light tracking-wide mt-1 text-white">
                  {destination.name[language]}
                </h2>
              </div>
            </div>

            {/* Content (Scrollable) */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8 text-left">
              {/* Description */}
              <div>
                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-sans font-light">
                  {destination.description[language]}
                </p>
              </div>

              {/* Key Attractions */}
              <div>
                <h3 className="text-xs font-mono font-bold tracking-[0.2em] text-gold uppercase border-b border-border-subtle pb-3 mb-4 flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  {t.modalAttractions}
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  {destination.attractions.map((attr, idx) => (
                    <div key={idx} className="bg-bg-card p-4 rounded border border-border-subtle">
                      <h4 className="font-serif font-medium text-white text-sm mb-1">
                        {attr.name[language]}
                      </h4>
                      <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                        {attr.description[language]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Budget Tips */}
              <div>
                <h3 className="text-xs font-mono font-bold tracking-[0.2em] text-gold uppercase border-b border-border-subtle pb-3 mb-4 flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  {t.modalBudgetTips}
                </h3>
                <ul className="space-y-3">
                  {destination.budgetTips[language].map((tip, idx) => (
                    <li key={idx} className="flex gap-3 text-xs text-neutral-300">
                      <div className="flex-shrink-0 w-5 h-5 bg-bg-card text-gold rounded border border-border-gold flex items-center justify-center mt-0.5">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <span className="leading-relaxed font-sans">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="border-t border-border-subtle p-6 bg-bg-card flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between flex-shrink-0">
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-2.5 bg-transparent border border-border-subtle hover:bg-white/5 text-neutral-300 text-[10px] font-bold uppercase tracking-[0.2em] rounded transition-colors text-center cursor-pointer"
              >
                {t.modalClose}
              </button>
              <button
                onClick={() => {
                  onClose();
                  onOpenBooking(destination);
                }}
                className="w-full sm:w-auto px-6 py-2.5 bg-gold hover:bg-gold-light text-black text-[10px] font-bold uppercase tracking-[0.2em] rounded shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                {t.modalBookNow}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
