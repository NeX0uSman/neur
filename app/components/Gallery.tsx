'use client';

import React from 'react';
import { GlassCard } from './GlassCard';

export const Gallery = () => {
  const images = [
    {
      url: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=800&q=80',
      title: 'Bezstresowa praca i zaufanie',
      desc: 'Spokojna atmosfera podczas ćwiczeń mowy.'
    },
    {
      url: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=800&q=80',
      title: 'Nauka poprzez zabawę',
      desc: 'Kolorowe materiały stymulujące rozwój języka.'
    },
    {
      url: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=800&q=80',
      title: 'Radość z każdego postępu',
      desc: 'Budujemy pewność siebie na każdym spotkaniu.'
    }
  ];

  return (
    <section id="galeria" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold tracking-widest text-teal-700 uppercase">
            Atmosfera i Bezpieczeństwo
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-stone-900">
            Zobacz nasz gabinet i uśmiechniętych pacjentów
          </h2>
          <p className="text-stone-600 text-base">
            Dbamy o to, aby przyjazne otoczenie sprzyjało przełamywaniu barier językowych.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {images.map((img, idx) => (
            <GlassCard key={idx} delay={idx * 0.15} className="rounded-3xl p-4 overflow-hidden group">
              <div className="relative h-64 rounded-2xl overflow-hidden mb-3">
                <img 
                  src={img.url} 
                  alt={img.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-bold text-stone-900 text-base px-1">{img.title}</h3>
              <p className="text-xs text-stone-600 px-1 mt-1">{img.desc}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};