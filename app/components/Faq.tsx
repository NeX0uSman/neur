'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard } from './GlassCard';

export const Faq = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Ile trwa jedna sesja logopedyczna?',
      a: 'Standardowa wizyta trwa od 30 do 45 minut, w zależności od wieku dziecka i jego zdolności do utrzymania koncentracji.'
    },
    {
      q: 'Czy rodzic może uczestniczyć w zajęciach dziecka?',
      a: 'Tak, uczestnictwo rodzica jest mile widziane, zwłaszcza na pierwszych spotkaniach.'
    },
    {
      q: 'Jak przygotować dziecko do pierwszej wizyty?',
      a: 'Warto porozmawiać z dzieckiem spokojnie i powiedzieć, że idziecie na miłe spotkanie z zabawami językowymi.'
    },
    {
      q: 'W jakim wieku najlepiej udać się do logopedy?',
      a: 'Do logopedy warto udać się w każdym wieku, kiedy tylko pojawią się wątpliwości.'
    }
  ];

  return (
    <section id="faq" className="py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12 space-y-3">
          <span className="text-xs font-bold tracking-widest text-teal-700 uppercase">
            Często zadawane pytania
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-stone-900">
            Masz pytania przed pierwszą wizytą?
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <GlassCard key={idx} delay={idx * 0.1} className="rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-5 md:p-6 text-left flex justify-between items-center gap-4 font-bold text-stone-900 text-base md:text-lg hover:bg-white/40 transition-colors"
              >
                <span>{faq.q}</span>
                <motion.div animate={{ rotate: openFaq === idx ? 180 : 0 }} transition={{ duration: 0.2 }}>
                  <ChevronDown className="w-5 h-5 text-teal-700 shrink-0" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openFaq === idx && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-6 text-stone-600 text-sm md:text-base leading-relaxed border-t border-stone-200/50 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};