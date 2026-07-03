import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Users, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Destination, Language } from '../types';
import { TRANSLATIONS, DESTINATIONS } from '../data';

interface BookingSimulatorProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  initialDestination: Destination | null;
}

export default function BookingSimulator({
  isOpen,
  onClose,
  language,
  initialDestination
}: BookingSimulatorProps) {
  const t = TRANSLATIONS[language];
  const [selectedDestId, setSelectedDestId] = useState<string>('');
  const [nights, setNights] = useState<number>(2);
  const [travelers, setTravelers] = useState<number>(1);
  const [isBooked, setIsBooked] = useState<boolean>(false);

  // Sync initial selection
  useEffect(() => {
    if (initialDestination) {
      setSelectedDestId(initialDestination.id);
    } else if (DESTINATIONS.length > 0) {
      setSelectedDestId(DESTINATIONS[0].id);
    }
  }, [initialDestination]);

  const activeDest = DESTINATIONS.find((d) => d.id === selectedDestId) || null;

  // Budget calculations
  const basePrice = activeDest ? activeDest.price : 0;
  
  // Custom breakdown
  const dailyAccom = Math.round(basePrice * 0.4);
  const dailyFood = Math.round(basePrice * 0.35);
  const transitTicket = Math.round(basePrice * 0.25);

  const accomTotal = dailyAccom * nights * travelers;
  const foodTotal = dailyFood * nights * travelers;
  const transportTotal = transitTicket * travelers;

  const rawTotal = accomTotal + foodTotal + transportTotal;
  
  // Group discount
  const groupDiscount = travelers >= 2 ? Math.round(rawTotal * 0.15) : 0;
  const totalCost = rawTotal - groupDiscount;

  const handleBook = () => {
    setIsBooked(true);
  };

  const handleReset = () => {
    setIsBooked(false);
    onClose();
  };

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

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-xl bg-bg-dark border border-border-gold rounded-xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="bg-bg-card text-white p-6 relative flex-shrink-0 border-b border-border-subtle text-left">
              <h3 className="text-xl sm:text-2xl font-serif font-light tracking-wide uppercase text-white">
                {t.bookingTitle}
              </h3>
              <p className="text-[10px] text-gold mt-1 uppercase tracking-[0.25em] font-mono">
                {language === 'EN' ? 'LIVE BUDGET CALCULATOR' : 'KALKULATOR BUDŻETU NA ŻYWO'}
              </p>
              
              <button
                onClick={onClose}
                className="absolute top-6 right-6 text-neutral-400 hover:text-gold transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Inner Content Container */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 text-left">
              {!isBooked ? (
                <div className="space-y-6">
                  {/* Select Destination */}
                  <div>
                    <label className="block text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-400 mb-2">
                      {language === 'EN' ? 'Where are we going?' : 'Dokąd jedziemy?'}
                    </label>
                    <select
                      value={selectedDestId}
                      onChange={(e) => setSelectedDestId(e.target.value)}
                      className="w-full p-3 bg-bg-card border border-border-subtle rounded text-xs font-semibold text-white focus:outline-none focus:border-gold transition-colors cursor-pointer"
                    >
                      {DESTINATIONS.map((dest) => (
                        <option key={dest.id} value={dest.id} className="bg-bg-dark text-white">
                          {dest.name[language]} (Base: €{dest.price})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Config Inputs grid */}
                  <div className="grid grid-cols-2 gap-4">
                    {/* Nights */}
                    <div>
                      <label className="block text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-400 mb-2 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-gold" />
                        {language === 'EN' ? 'Nights' : 'Noclegi'}
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="14"
                        value={nights}
                        onChange={(e) => setNights(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-full p-3 bg-bg-card border border-border-subtle rounded text-xs font-semibold text-white focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>

                    {/* Travelers */}
                    <div>
                      <label className="block text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-400 mb-2 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-gold" />
                        {language === 'EN' ? 'Travelers' : 'Podróżni'}
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="8"
                        value={travelers}
                        onChange={(e) => setTravelers(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-full p-3 bg-bg-card border border-border-subtle rounded text-xs font-semibold text-white focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                  </div>

                  {/* Promo info for 2+ travelers */}
                  {travelers >= 2 && (
                    <div className="bg-bg-card text-gold p-3 rounded text-xs font-semibold border border-border-gold flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-gold flex-shrink-0" />
                      {language === 'EN' 
                        ? '15% Group Budget Discount applied!' 
                        : 'Zniżka grupowa 15% została naliczona!'}
                    </div>
                  )}

                  {/* Dynamic Price Breakdown Receipt */}
                  <div className="bg-bg-card rounded p-5 border border-border-subtle space-y-4">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 font-mono">
                      {t.bookingSummary}
                    </h4>

                    {activeDest && (
                      <div className="space-y-3 font-sans text-xs sm:text-sm text-neutral-300">
                        <div className="flex justify-between">
                          <span className="font-light">
                            {language === 'EN' ? 'Low-Cost Lodging' : 'Tani Nocleg'} ({nights} {t.nights} × {travelers})
                          </span>
                          <span className="font-semibold text-white">€{accomTotal}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-light">
                            {language === 'EN' ? 'Authentic Milk Bar Food allowance' : 'Wyżywienie w Barach Mlecznych'}
                          </span>
                          <span className="font-semibold text-white">€{foodTotal}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-light">
                            {language === 'EN' ? 'Regional Rail & Tram ticket' : 'Lokalny transport kolejowy/tramwajowy'}
                          </span>
                          <span className="font-semibold text-white">€{transportTotal}</span>
                        </div>

                        {groupDiscount > 0 && (
                          <div className="flex justify-between text-gold font-medium">
                            <span className="font-light">
                              {language === 'EN' ? '15% Group Discount' : 'Zniżka grupowa 15%'}
                            </span>
                            <span>-€{groupDiscount}</span>
                          </div>
                        )}

                        <div className="border-t border-dashed border-neutral-800 pt-3 flex justify-between items-center mt-2">
                          <span className="font-serif text-white text-base">
                            {t.totalEstimated}
                          </span>
                          <span className="font-serif font-semibold text-gold text-2xl">
                            €{totalCost}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                /* Success screen */
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8 space-y-5"
                >
                  <div className="mx-auto w-16 h-16 bg-[#0a0a0a] border border-border-gold text-gold rounded-full flex items-center justify-center shadow-inner">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="text-2xl font-serif font-light text-white">
                      {t.bookSuccess}
                    </h4>
                    <p className="text-xs text-neutral-400 max-w-sm mx-auto font-sans font-light">
                      {t.bookSuccessMsg}
                    </p>
                  </div>

                  {/* Stamp Card Receipt */}
                  <div className="bg-bg-card border border-dashed border-border-gold rounded p-6 text-left max-w-sm mx-auto font-mono text-[11px] tracking-wider space-y-3 relative overflow-hidden">
                    <div className="absolute -top-3 -right-3 w-16 h-16 border border-gold/20 rounded-full flex items-center justify-center transform rotate-12 select-none pointer-events-none">
                      <span className="text-[8px] font-bold text-gold/40 uppercase tracking-widest text-center">
                        VISIT<br/>POLAND
                      </span>
                    </div>

                    <div className="text-center border-b border-border-subtle pb-2 mb-2 font-serif text-gold tracking-widest text-xs">
                      BUDGET PASSPORT CO.
                    </div>

                    <div className="flex justify-between">
                      <span className="text-neutral-500">DESTINATION:</span>
                      <span className="font-bold text-white">{activeDest?.name[language]}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-500">STAY LENGTH:</span>
                      <span className="font-bold text-white">{nights} NIGHTS</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-500">TRAVELERS:</span>
                      <span className="font-bold text-white">{travelers} GUESTS</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-500">TOTAL PRICE:</span>
                      <span className="font-bold text-gold text-xs">€{totalCost}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-500">ITINERARY CODE:</span>
                      <span className="font-bold text-white">PL-{Math.floor(100000 + Math.random() * 900000)}</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Footer Buttons */}
            <div className="border-t border-border-subtle p-6 bg-bg-card flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between flex-shrink-0">
              {!isBooked ? (
                <>
                  <button
                    onClick={onClose}
                    className="w-full sm:w-auto px-6 py-2.5 bg-transparent border border-border-subtle hover:bg-white/5 text-neutral-300 text-[10px] font-bold uppercase tracking-[0.2em] rounded transition-colors text-center cursor-pointer"
                  >
                    {t.modalClose}
                  </button>
                  <button
                    onClick={handleBook}
                    className="w-full sm:w-auto px-6 py-2.5 bg-gold hover:bg-gold-light text-black text-[10px] font-bold uppercase tracking-[0.2em] rounded shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{language === 'EN' ? 'Confirm Booking' : 'Potwierdź rezerwację'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <button
                  onClick={handleReset}
                  className="w-full px-6 py-2.5 bg-gold hover:bg-gold-light text-black text-[10px] font-bold uppercase tracking-[0.2em] rounded text-center transition-colors cursor-pointer"
                >
                  {language === 'EN' ? 'Close & Plan Another' : 'Zamknij i zaplanuj kolejną'}
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
