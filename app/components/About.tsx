'use client';

import React from 'react';
import { Award, BookOpen, GraduationCap, Heart, Sparkles, CheckCircle } from 'lucide-react';
import { GlassCard } from './GlassCard';

export const About = () => {
  return (
    <section id="o-gabinecie" className="py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Photo & Profile Card Side */}
          <div className="lg:col-span-5 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-xl border-4 border-white/80 bg-stone-100">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80" 
                alt="dr Dominika Czajkowska-Ziobrowska" 
                className="w-full h-[420px] object-cover object-center"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-stone-900/80 via-stone-900/40 to-transparent p-6 text-white">
                <p className="text-lg font-bold">dr Dominika Czajkowska-Ziobrowska</p>
                <p className="text-xs text-amber-200 font-medium">Logopeda • Pedagog • Dydaktyk</p>
              </div>
            </div>

            {/* Decorative background element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-amber-100/60 rounded-full blur-2xl -z-10" />
          </div>

          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold tracking-widest text-teal-700 uppercase">
              O terapeucie
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-stone-900 leading-tight">
              Wiedza poparta nauką, podejście oparte na empatii
            </h2>
            <p className="text-stone-700 leading-relaxed text-base">
              Nazywam się <strong>dr Dominika Czajkowska-Ziobrowska</strong>. Od lat łączę pracę naukowo-dydaktyczną z codzienną praktyką terapeutyczną w Plewiskach, pomagając dzieciom, młodzieży oraz dorosłym w przełamywaniu barier w komunikacji.
            </p>
            <p className="text-stone-600 leading-relaxed text-sm">
              Moje podejście opiera się na zrozumieniu, że za każdą trudnością z mową kryją się emocje i potrzeba poczucia bezpieczeństwa. Podczas zajęć dbam o atmosferę, w której pacjent nie czuje się oceniany, lecz akceptowany i prowadzony krok po kroku.
            </p>

            {/* Key Value Props */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3 p-3 rounded-2xl bg-white/60 border border-stone-200/60">
                <div className="p-2 rounded-xl bg-teal-100 text-teal-800 shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-stone-900 text-sm">Doświadczenie Akademickie</h3>
                  <p className="text-xs text-stone-600 mt-0.5">Stopień doktora i poparte nauką metody terapii.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-2xl bg-white/60 border border-stone-200/60">
                <div className="p-2 rounded-xl bg-amber-100 text-amber-800 shrink-0">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-stone-900 text-sm">Cierpliwość i Bezpieczeństwo</h3>
                  <p className="text-xs text-stone-600 mt-0.5">Bezstresowe zajęcia dostosowane do dziecka.</p>
                </div>
              </div>
            </div>

            {/* Specializations Card */}
            <GlassCard delay={0.1} className="rounded-2xl p-5 space-y-3 mt-4">
              <div className="flex items-center gap-2 text-stone-900 font-bold text-sm border-b border-stone-200/60 pb-2">
                <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Specjalizacje Gabinetu</span>
              </div>
              <ul className="grid sm:grid-cols-2 gap-2 text-xs text-stone-700">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  <span>Terapia jąkania i niepłynności</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  <span>Korekcja wad wymowy</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  <span>Opóźniony rozwój mowy</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  <span>Wsparcie pedagogiczne</span>
                </li>
              </ul>
            </GlassCard>

          </div>

        </div>
      </div>
    </section>
  );
};