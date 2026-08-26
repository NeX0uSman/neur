'use client';

import React from 'react';
import { GlassCard } from './GlassCard';

export const Process = () => {
  const steps = [
    {
      num: '01',
      title: 'Wywiad i Rozmowa',
      desc: 'Spokojna rozmowa z rodzicem na temat rozwoju dziecka, dotychczasowych obserwacji i potrzeb.'
    },
    {
      num: '02',
      title: 'Badanie w formie zabawy',
      desc: 'Przyjazne nawiązanie relacji z dzieckiem oraz ocena mowy i budowy aparatów artykulacyjnych.'
    },
    {
      num: '03',
      title: 'Plan działania',
      desc: 'Przedstawienie diagnozy, ustalenie celu terapii oraz przekazanie prostych ćwiczeń do domu.'
    }
  ];

  return (
    <section id="jak-wyglada-wizyta" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold tracking-widest text-teal-700 uppercase">
            Przebieg Spotkania
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-stone-900">
            Jak wygląda pierwsza wizyta?
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, idx) => (
            <GlassCard key={idx} delay={idx * 0.15} className="rounded-3xl p-8 relative">
              <span className="text-4xl font-black text-teal-700/20 block mb-2">{step.num}</span>
              <h3 className="text-lg font-bold text-stone-900 mb-2">{step.title}</h3>
              <p className="text-stone-600 text-sm leading-relaxed">{step.desc}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};