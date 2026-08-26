'use client';

import React from 'react';
import { Heart, Sparkles, CalendarCheck, ShieldCheck, Smile } from 'lucide-react';
import { motion } from 'framer-motion';

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
      {/* Tło o ciepłym odcieniu */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-100/40 rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto px-4 md:px-6 grid lg:grid-cols-12 gap-12 items-center">
        
        {/* Lewa strona - Ciepły przekaz */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 space-y-6 text-left"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-teal-800 text-xs md:text-sm font-bold bg-amber-100/60 border border-amber-200/80">
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500 shrink-0" />
            <span>Ciepła i przyjazna atmosfera w Plewiskach</span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-black text-stone-900 leading-tight tracking-tight">
            Pomagamy najmłodszym odnaleźć <span className="text-teal-700">radość mówienia.</span>
          </h1>
          
          <p className="text-base md:text-lg text-stone-600 leading-relaxed font-normal">
            Tworzymy bezstresowe miejsce, w którym terapia staje się dobrą zabawą. Pomagamy dzieciom i młodzieży pokonać wady wymowy, zacinanie się i trudności komunikacyjne.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row gap-4">
            <a
              href="#kontakt"
              className="inline-flex items-center justify-center gap-2.5 bg-teal-700 text-white px-7 py-3.5 rounded-2xl font-bold text-base hover:bg-teal-800 transition-all shadow-md hover:shadow-lg"
            >
              <CalendarCheck className="w-5 h-5" />
              <span>Umów pierwsze spotkanie</span>
            </a>
            <a
              href="#oferta"
              className="inline-flex items-center justify-center gap-2 text-stone-700 px-6 py-3.5 rounded-2xl font-bold text-base hover:bg-white/90 transition-all bg-white/70 border border-stone-200/80"
            >
              <span>Jak pomagamy?</span>
            </a>
          </div>

          {/* Korzyści w formie przyjaznych pigułek */}
          <div className="pt-4 flex flex-wrap gap-4 text-xs md:text-sm text-stone-700 font-medium">
            <div className="flex items-center gap-1.5 bg-white/60 px-3 py-1.5 rounded-xl border border-stone-200/60">
              <Smile className="w-4 h-4 text-amber-500" />
              <span>Zabawa i nauka</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/60 px-3 py-1.5 rounded-xl border border-stone-200/60">
              <Sparkles className="w-4 h-4 text-teal-600" />
              <span>Indywidualne tempo</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/60 px-3 py-1.5 rounded-xl border border-stone-200/60">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Pełna wyrozumiałość</span>
            </div>
          </div>
        </motion.div>

        {/* Prawa strona - Profil Specjalisty */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="bg-white/80 backdrop-blur-xl border border-white/80 rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative">
            
            <div className="relative w-full h-60 md:h-64 rounded-2xl overflow-hidden mb-5 border border-stone-100">
              <img 
                src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=800&q=80" 
                alt="Gabinet logopedyczny Transformatio" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex items-center gap-3.5 border-b border-stone-100 pb-4 mb-4">
              <div className="w-11 h-11 rounded-full bg-teal-700 text-white flex items-center justify-center font-bold text-lg shrink-0">
                DC
              </div>
              <div>
                <h2 className="text-base font-bold text-stone-900 leading-snug">
                  dr Dominika Czajkowska-Ziobrowska
                </h2>
                <p className="text-xs font-semibold text-teal-700">
                  Logopeda • Pedagog • Terapeuta
                </p>
              </div>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed">
              Z pasją i cierpliwością wspieram dzieci oraz młodzież w pokonywaniu trudności językowych, dbając o poczucie bezpieczeństwa na każdym etapie.
            </p>

            <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500">
              <span>Plewiska, ul. Grunwaldzka 515c/5c</span>
              <span className="font-semibold text-teal-800">Poznań / Plewiska</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};