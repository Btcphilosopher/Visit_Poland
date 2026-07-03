import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Wallet,
  MapPin,
  ShieldCheck,
  Headphones,
  Compass,
  ChefHat,
  Sparkles,
  Shield,
  ArrowRight,
  Mail,
  Facebook,
  Instagram,
  Youtube,
  Calendar,
  ChevronDown,
  Globe,
  Check,
  Send,
  Loader2
} from 'lucide-react';

import { Destination, Language } from './types';
import { DESTINATIONS, TRANSLATIONS, TRUST_BADGES, BENEFITS } from './data';
import DestinationModal from './components/DestinationModal';
import BudgetTipsModal from './components/BudgetTipsModal';
import BookingSimulator from './components/BookingSimulator';

export default function App() {
  const [language, setLanguage] = useState<Language>('EN');
  
  // Modals state
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [isDestModalOpen, setIsDestModalOpen] = useState(false);
  
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
  
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<Destination | null>(null);

  // Quick Plan form state
  const [planDestId, setPlanDestId] = useState('');
  const [planCheckIn, setPlanCheckIn] = useState('');
  const [planCheckOut, setPlanCheckOut] = useState('');
  const [planTravelers, setPlanTravelers] = useState('1');

  // Newsletter state
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const t = TRANSLATIONS[language];

  // Map icon strings to Lucide components for trust badges (Styled with luxury gold)
  const renderTrustIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wallet':
        return <Wallet className="w-8 h-8 text-gold" />;
      case 'MapPin':
        return <MapPin className="w-8 h-8 text-gold" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-8 h-8 text-gold" />;
      case 'Headphones':
        return <Headphones className="w-8 h-8 text-gold" />;
      default:
        return <Wallet className="w-8 h-8 text-gold" />;
    }
  };

  // Map icon strings for benefits list (Styled with gold)
  const renderBenefitIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield':
        return <Shield className="w-6 h-6 text-gold" />;
      case 'Compass':
        return <Compass className="w-6 h-6 text-gold" />;
      case 'ChefHat':
        return <ChefHat className="w-6 h-6 text-gold" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-gold" />;
      default:
        return <Shield className="w-6 h-6 text-gold" />;
    }
  };

  const handleOpenDestination = (dest: Destination) => {
    setSelectedDestination(dest);
    setIsDestModalOpen(true);
  };

  const handleOpenBookingWithPrefill = (dest: Destination) => {
    setBookingPrefill(dest);
    setIsBookingOpen(true);
  };

  const handleSearchPlan = (e: React.FormEvent) => {
    e.preventDefault();
    const dest = DESTINATIONS.find((d) => d.id === planDestId) || DESTINATIONS[0];
    setBookingPrefill(dest);
    setIsBookingOpen(true);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 6000);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-bg-dark font-sans text-neutral-200 selection:bg-gold selection:text-black overflow-x-hidden">
      {/* HEADER NAVBAR */}
      <header className="border-b border-border-subtle bg-bg-dark/95 sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo / Brand */}
          <div className="flex items-center gap-3">
            <div className="border-l-2 border-gold pl-3">
              <h1 className="text-xl sm:text-2xl font-serif font-black tracking-tight leading-none text-white">
                VISIT <span className="text-gold italic">POLAND</span>
              </h1>
              <p className="text-[9px] font-mono tracking-[0.2em] text-neutral-500 font-medium uppercase mt-0.5">
                {t.tagline}
              </p>
            </div>
          </div>

          {/* Nav links Desktop */}
          <nav className="hidden lg:flex items-center gap-8">
            <a href="#destinations" className="text-[10px] font-bold tracking-[0.2em] text-neutral-300 hover:text-gold transition-colors uppercase">
              {t.destinations}
            </a>
            <a href="#about-visit" className="text-[10px] font-bold tracking-[0.2em] text-neutral-300 hover:text-gold transition-colors uppercase">
              {t.trips}
            </a>
            <button 
              onClick={() => setIsBudgetModalOpen(true)} 
              className="text-[10px] font-bold tracking-[0.2em] text-neutral-300 hover:text-gold transition-colors uppercase cursor-pointer text-left"
            >
              {t.accommodation}
            </button>
            <a href="#plan-trip-section" className="text-[10px] font-bold tracking-[0.2em] text-neutral-300 hover:text-gold transition-colors uppercase">
              {t.info}
            </a>
            <a href="#footer" className="text-[10px] font-bold tracking-[0.2em] text-neutral-300 hover:text-gold transition-colors uppercase">
              {t.aboutUs}
            </a>
          </nav>

          {/* Language Toggle EN / PL */}
          <div className="flex items-center gap-2">
            <div className="bg-bg-card p-1 rounded border border-border-subtle flex items-center gap-1">
              <button
                onClick={() => setLanguage('EN')}
                className={`px-3 py-1.5 rounded text-[10px] font-bold tracking-widest transition-all ${
                  language === 'EN'
                    ? 'bg-gold text-black shadow font-black'
                    : 'text-neutral-400 hover:text-neutral-100'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('PL')}
                className={`px-3 py-1.5 rounded text-[10px] font-bold tracking-widest transition-all ${
                  language === 'PL'
                    ? 'bg-gold text-black shadow font-black'
                    : 'text-neutral-400 hover:text-neutral-100'
                }`}
              >
                PL
              </button>
            </div>
          </div>

        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-bg-dark border-b border-border-subtle py-12 sm:py-20 lg:py-24">
        {/* Abstract design elements matching the theme mockup */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-border-gold rounded-full opacity-10 pointer-events-none select-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-border-gold rounded-full opacity-10 pointer-events-none select-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side text */}
            <div className="lg:col-span-6 space-y-6 sm:space-y-8 text-left">
              <span className="text-gold text-[12px] uppercase tracking-[0.4em] mb-2 block font-mono">
                {language === 'EN' ? 'Established MCMLXXXIV' : 'Rok Założenia MCMLXXXIV'}
              </span>

              <div className="space-y-3">
                <h2 className="text-5xl sm:text-6xl lg:text-8xl font-serif font-light tracking-tight leading-[0.95] text-white">
                  POLAND.<br />
                  <span className="text-gold font-normal italic">More than you</span><br />
                  <span>expect.</span>
                </h2>
              </div>

              {/* Gold marker line */}
              <div className="w-16 h-[1px] bg-gold" />

              <p className="text-[#a1a1a1] text-lg leading-relaxed max-w-md font-sans font-light">
                {language === 'EN' 
                  ? 'Discover Poland – authentic, beautiful and affordable. Historic cities, stunning nature, local food and culture.'
                  : 'Odkryj Polskę – autentyczną, piękną i niedrogą. Zabytkowe miasta, niesamowita przyroda, lokalne jedzenie i kultura.'}
              </p>

              <p className="text-white text-xs font-mono tracking-[0.3em] uppercase">
                {language === 'EN' ? 'ALL ON A BUDGET.' : 'WSZYSTKO NA KAŻDĄ KIESZEŃ.'}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="px-8 py-3.5 bg-gold hover:bg-gold-light text-black font-bold text-[11px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 group shadow-lg"
                >
                  <span>{t.exploreTrips}</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => {
                    setLanguage('PL');
                    setIsBudgetModalOpen(true);
                  }}
                  className="px-8 py-3.5 bg-transparent hover:bg-white/5 text-gold border border-gold text-[11px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 group"
                >
                  <span>{t.seeTripsPl}</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Right side Image Collage with City Breaks Badge */}
            <div className="lg:col-span-6 relative h-[400px] sm:h-[500px] lg:h-[520px] w-full rounded-2xl overflow-hidden shadow-2xl border border-border-subtle">
              <img
                src="https://images.unsplash.com/photo-1513407030348-c983a97b98d8?auto=format&fit=crop&w=1200&q=80"
                alt="Warsaw Old Town Square"
                className="w-full h-full object-cover grayscale opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/30 to-transparent" />
              
              {/* Floating Explore banner tag */}
              <div className="absolute right-0 top-0 bottom-0 bg-[#0a0a0a] border-l border-border-subtle w-16 flex items-center justify-center select-none pointer-events-none">
                <div className="transform -rotate-90 text-gold font-mono font-medium tracking-[0.4em] text-[10px] uppercase whitespace-nowrap">
                  {language === 'EN' ? 'EXPLORE POLAND' : 'ODKRYJ POLSKĘ'}
                </div>
              </div>

              {/* City Breaks Badge (Overlapping, Gold Minimalist Theme) */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, type: 'spring' }}
                className="absolute top-10 left-10 bg-[#050505] text-white rounded-full w-32 h-32 sm:w-36 sm:h-36 shadow-2xl flex flex-col items-center justify-center border border-border-gold p-4 text-center z-10"
              >
                <span className="text-[9px] font-mono tracking-widest text-[#a1a1a1] font-bold uppercase leading-tight">
                  {t.cityBreaksFrom}
                </span>
                <span className="text-3xl sm:text-4xl font-serif font-light text-gold my-1">
                  €99
                </span>
                <div className="w-8 h-[1px] bg-gold" />
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* TRUST BADGES BAR */}
      <section className="bg-bg-card border-b border-border-subtle py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:divide-x divide-border-subtle">
            {TRUST_BADGES.map((badge, idx) => (
              <div
                key={badge.id}
                className={`flex items-start gap-4 p-4 text-left ${idx > 0 ? 'md:pl-8' : ''}`}
              >
                <div className="p-3 bg-bg-dark rounded border border-border-subtle flex-shrink-0">
                  {renderTrustIcon(badge.iconName)}
                </div>
                <div className="space-y-1">
                  <h4 className="font-mono font-medium text-[10px] tracking-[0.22em] text-white uppercase leading-none">
                    {badge.title[language]}
                  </h4>
                  <p className="text-xs text-neutral-400 leading-relaxed max-w-xs font-sans">
                    {badge.description[language]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOP DESTINATIONS */}
      <section id="destinations" className="py-20 sm:py-24 bg-bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header row */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12 sm:mb-16 text-left">
            <div className="space-y-2">
              <h3 className="text-3xl sm:text-4xl font-serif font-light tracking-tight text-white uppercase">
                {language === 'EN' ? 'TOP DESTINATIONS' : 'TOP DESTYNACJE'}
              </h3>
              <p className="text-[11px] font-mono font-semibold text-gold tracking-[0.3em] uppercase">
                {language === 'EN' ? 'NAJPOPULARNIEJSZE DESTYNACJE' : 'WYBRANE DLA CIEBIE'}
              </p>
            </div>

            <button
              onClick={() => setIsBookingOpen(true)}
              className="text-[10px] font-bold tracking-[0.2em] text-neutral-400 hover:text-gold uppercase flex items-center gap-2 transition-colors duration-200 group self-start sm:self-auto cursor-pointer"
            >
              <span>{t.viewAll} / {language === 'EN' ? 'ZOBACZ WSZYSTKIE' : 'SEE ALL'}</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Destination Grid - 5 Cards (Styled in Deep Dark / Golden borders) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {DESTINATIONS.map((dest) => (
              <motion.div
                key={dest.id}
                whileHover={{ y: -6 }}
                onClick={() => handleOpenDestination(dest)}
                className="bg-bg-card rounded overflow-hidden border border-border-subtle hover:border-border-gold shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer flex flex-col h-full group"
              >
                {/* Card image container */}
                <div className="relative h-48 w-full overflow-hidden bg-neutral-900 flex-shrink-0 border-b border-border-subtle">
                  <img
                    src={dest.imageUrl}
                    alt={dest.name[language]}
                    className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 to-transparent" />
                </div>

                {/* Card body */}
                <div className="p-5 flex-1 flex flex-col justify-between items-start text-left space-y-4">
                  <div>
                    <h4 className="font-serif font-medium text-lg text-white tracking-wide">
                      {dest.name[language]}
                    </h4>
                    <div className="space-y-1 mt-2">
                      <div className="text-xs font-mono font-bold text-gold tracking-widest">
                        {t.from} €{dest.price}
                      </div>
                      <div className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest">
                        {dest.duration[language]}
                      </div>
                    </div>
                  </div>

                  {/* Arrow Indicator */}
                  <div className="w-8 h-8 rounded border border-border-subtle text-neutral-400 flex items-center justify-center group-hover:bg-gold group-hover:text-black group-hover:border-gold transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* WHY VISIT POLAND / BENEFITS SECTION */}
      <section id="about-visit" className="py-20 sm:py-24 bg-bg-card border-t border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Benefits list */}
            <div className="lg:col-span-6 space-y-10 text-left">
              <div className="space-y-2">
                <h3 className="text-3xl sm:text-4xl font-serif font-light tracking-tight text-white uppercase">
                  {t.whyVisit}
                </h3>
                <p className="text-[11px] font-mono font-bold text-gold tracking-[0.3em] uppercase">
                  {language === 'EN' ? 'DLACZEGO WARTO ODWIEDZIĆ POLSKĘ?' : 'POZNAJ PRAWDZIWE EMOCJE'}
                </p>
                <div className="w-12 h-[1px] bg-gold mt-3" />
              </div>

              {/* Benefits layout list */}
              <div className="space-y-6">
                {BENEFITS.map((benefit, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="p-3 bg-bg-dark border border-border-subtle text-gold rounded h-12 w-12 flex items-center justify-center">
                      {renderBenefitIcon(benefit.iconName)}
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="font-mono font-medium text-[10px] tracking-[0.2em] text-white uppercase">
                        {benefit.title[language]}
                      </h4>
                      <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                        {benefit.subtitle[language]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Dark Budget Banner */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden bg-bg-dark h-96 sm:h-[450px] w-full text-left flex flex-col justify-end p-8 sm:p-12 shadow-2xl border border-border-subtle">
                {/* Background image overlay */}
                <img
                  src="https://images.unsplash.com/photo-1572986791176-9d8a5996bdf2?auto=format&fit=crop&w=1200&q=80"
                  alt="Poland at night"
                  className="absolute inset-0 w-full h-full object-cover opacity-10 grayscale mix-blend-screen"
                  referrerPolicy="no-referrer"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/65 to-transparent" />

                <div className="relative space-y-4 sm:space-y-6 z-10">
                  <div className="space-y-1">
                    <span className="text-gold text-[10px] uppercase tracking-[0.5em] opacity-80 block mb-2 font-mono">02 Philosophy</span>
                    <h4 className="text-3xl sm:text-5xl font-serif font-light tracking-tight text-white leading-none uppercase">
                      POLAND<br />
                      <span className="text-gold italic font-normal">on a budget</span>
                    </h4>
                  </div>

                  <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-neutral-400 font-bold">
                    GREAT EXPERIENCES DON'T HAVE TO BE EXPENSIVE.
                  </p>

                  <div className="pt-2">
                    <button
                      onClick={() => setIsBudgetModalOpen(true)}
                      className="inline-flex items-center gap-2.5 px-6 py-3 bg-transparent border border-gold hover:bg-gold hover:text-black text-gold font-bold text-[10px] uppercase tracking-[0.2em] transition-all group"
                    >
                      <span>{t.seeBudgetTips}</span>
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PLAN YOUR TRIP FORM BAR */}
      <section id="plan-trip-section" className="py-12 bg-bg-dark text-white border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          
          <div className="mb-8">
            <h3 className="text-2xl font-serif font-light tracking-wide uppercase text-white">
              {t.planTrip}
            </h3>
            <p className="text-[10px] font-mono font-bold text-gold uppercase tracking-[0.25em] mt-1">
              {language === 'EN' ? 'ZAPLANUJ SWOJĄ PODRÓŻ' : 'ZAPROJEKTUJ WYJAZD MARZEŃ'}
            </p>
          </div>

          <form onSubmit={handleSearchPlan} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end bg-bg-card p-6 rounded border border-border-subtle">
            {/* Select Destination */}
            <div className="md:col-span-3 space-y-2">
              <label className="block text-[9px] font-mono font-bold tracking-[0.2em] uppercase text-neutral-400">
                {t.selectDest}
              </label>
              <div className="relative">
                <select
                  required
                  value={planDestId}
                  onChange={(e) => setPlanDestId(e.target.value)}
                  className="w-full bg-bg-dark border border-border-subtle rounded px-4 py-3 text-xs font-medium text-white focus:outline-none focus:border-gold appearance-none cursor-pointer"
                >
                  <option value="" disabled hidden>
                    {language === 'EN' ? 'Select a City...' : 'Wybierz miasto...'}
                  </option>
                  {DESTINATIONS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name[language]}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-neutral-400">
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Check-In */}
            <div className="md:col-span-3 space-y-2">
              <label className="block text-[9px] font-mono font-bold tracking-[0.2em] uppercase text-neutral-400">
                {t.checkIn} / PRZYJAZD
              </label>
              <input
                type="date"
                required
                value={planCheckIn}
                onChange={(e) => setPlanCheckIn(e.target.value)}
                className="w-full bg-bg-dark border border-border-subtle rounded px-4 py-3 text-xs font-medium text-white focus:outline-none focus:border-gold cursor-pointer [color-scheme:dark]"
              />
            </div>

            {/* Check-Out */}
            <div className="md:col-span-3 space-y-2">
              <label className="block text-[9px] font-mono font-bold tracking-[0.2em] uppercase text-neutral-400">
                {t.checkOut} / WYJAZD
              </label>
              <input
                type="date"
                required
                value={planCheckOut}
                onChange={(e) => setPlanCheckOut(e.target.value)}
                className="w-full bg-bg-dark border border-border-subtle rounded px-4 py-3 text-xs font-medium text-white focus:outline-none focus:border-gold cursor-pointer [color-scheme:dark]"
              />
            </div>

            {/* Travelers */}
            <div className="md:col-span-1 space-y-2">
              <label className="block text-[9px] font-mono font-bold tracking-[0.2em] uppercase text-neutral-400">
                {language === 'EN' ? 'TRAVELERS' : 'PODRÓŻNI'}
              </label>
              <select
                value={planTravelers}
                onChange={(e) => setPlanTravelers(e.target.value)}
                className="w-full bg-bg-dark border border-border-subtle rounded px-4 py-3 text-xs font-medium text-white focus:outline-none focus:border-gold appearance-none cursor-pointer"
              >
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5+</option>
              </select>
            </div>

            {/* Search Button */}
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full bg-gold hover:bg-gold-light text-black text-[11px] font-bold uppercase tracking-[0.2em] rounded py-3.5 transition-colors duration-200 shadow-lg flex items-center justify-center gap-2"
              >
                <span>{t.search}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

        </div>
      </section>

      {/* DEALS & NEWSLETTER BAR */}
      <section className="py-12 bg-bg-card border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-12">
            
            {/* Left Description */}
            <div className="flex items-center gap-4 text-left max-w-xl">
              <div className="p-3.5 bg-bg-dark border border-border-subtle text-gold rounded-full flex-shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif font-medium text-lg tracking-wide text-white uppercase">
                  {t.getDeals}
                </h4>
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500 mt-1">
                  {t.dealsSub}
                </p>
              </div>
            </div>

            {/* Right subscription input */}
            <div className="w-full lg:w-auto flex-1 max-w-md">
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  placeholder={t.emailPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubmitting || isSubscribed}
                  className="bg-bg-dark border border-border-subtle rounded px-4 py-3 text-xs font-medium text-white focus:outline-none focus:border-gold flex-1 placeholder:text-neutral-600 disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={isSubmitting || isSubscribed}
                  className="bg-gold hover:bg-gold-light text-black text-[11px] font-bold uppercase tracking-[0.2em] rounded px-6 py-3.5 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : isSubscribed ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                  <span>{t.subscribe}</span>
                </button>
              </form>

              {/* Toast Success message */}
              {isSubscribed && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2 text-xs font-mono font-bold text-gold text-left"
                >
                  {t.successTitle} {t.successMsg}
                </motion.div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="footer" className="bg-bg-dark border-t border-border-subtle pt-16 pb-8 text-left text-xs text-neutral-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            {/* Col 1: Brand details */}
            <div className="md:col-span-5 space-y-4">
              <h4 className="text-sm font-serif font-medium tracking-wide text-white uppercase">
                VISIT <span className="text-gold italic">POLAND</span>
              </h4>
              <p className="max-w-xs leading-relaxed text-neutral-400 font-sans font-light">
                {t.footerText}
              </p>
              
              {/* Social icons */}
              <div className="flex items-center gap-4 pt-2">
                <a href="#" className="p-2 bg-bg-card hover:bg-neutral-900 text-gold rounded border border-border-subtle transition-colors">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 bg-bg-card hover:bg-neutral-900 text-gold rounded border border-border-subtle transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 bg-bg-card hover:bg-neutral-900 text-gold rounded border border-border-subtle transition-colors">
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Col 2: Navigation Links */}
            <div className="md:col-span-3 space-y-3">
              <h5 className="font-mono font-bold text-white uppercase tracking-[0.2em] text-[10px]">
                {language === 'EN' ? 'EXPLORE' : 'ODKRYWAJ'}
              </h5>
              <ul className="space-y-2">
                <li>
                  <a href="#destinations" className="hover:text-gold transition-colors uppercase font-medium text-neutral-400 text-[11px] tracking-wide">
                    {t.destinations}
                  </a>
                </li>
                <li>
                  <a href="#about-visit" className="hover:text-gold transition-colors uppercase font-medium text-neutral-400 text-[11px] tracking-wide">
                    {t.trips}
                  </a>
                </li>
                <li>
                  <button onClick={() => setIsBudgetModalOpen(true)} className="hover:text-gold transition-colors uppercase font-medium cursor-pointer text-left text-neutral-400 text-[11px] tracking-wide">
                    {t.accommodation}
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 3: Support Links */}
            <div className="md:col-span-4 space-y-3">
              <h5 className="font-mono font-bold text-white uppercase tracking-[0.2em] text-[10px]">
                {language === 'EN' ? 'CONTACT & SUPPORT' : 'KONTAKT I WSPARCIE'}
              </h5>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="hover:text-gold transition-colors uppercase font-medium text-neutral-400 text-[11px] tracking-wide">
                    {t.contact}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gold transition-colors uppercase font-medium text-neutral-400 text-[11px] tracking-wide">
                    {t.faq}
                  </a>
                </li>
                <li>
                  <span className="block font-medium text-neutral-300">Email: support@visitpoland.budget</span>
                  <span className="block font-medium text-neutral-300">Phone: +48 22 123 4567</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright bar */}
          <div className="border-t border-border-subtle pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-neutral-500 font-mono text-[10px] tracking-widest">
            <p>
              © 2026 Visit Poland. {t.rightsReserved}
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:underline hover:text-gold">
                {t.privacyPolicy}
              </a>
              <a href="#" className="hover:underline hover:text-gold">
                {t.politykaPrywatnosci}
              </a>
              <a href="#" className="hover:underline hover:text-gold">
                {t.termsOfUse}
              </a>
            </div>
          </div>

        </div>
      </footer>

      {/* DETAILED MODAL FOR CITIES */}
      <DestinationModal
        destination={selectedDestination}
        isOpen={isDestModalOpen}
        onClose={() => setIsDestModalOpen(false)}
        language={language}
        onOpenBooking={handleOpenBookingWithPrefill}
      />

      {/* GENERAL BUDGET TIPS MODAL */}
      <BudgetTipsModal
        isOpen={isBudgetModalOpen}
        onClose={() => setIsBudgetModalOpen(false)}
        language={language}
      />

      {/* BOOKING SELECTOR / CALCULATOR MODAL */}
      <BookingSimulator
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        language={language}
        initialDestination={bookingPrefill}
      />
    </div>
  );
}
