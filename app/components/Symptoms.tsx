'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { AlertCircle, CheckCircle2, HelpCircle, Baby, User, Sparkles } from 'lucide-react';

interface AgeGroup {
  id: string;
  label: string;
  sublabel: string;
  icon: React.ElementType;
  symptoms: string[];
}

const AGE_GROUPS: AgeGroup[] = [
  {
    id: 'maluchy',
    label: '0 - 3 LATA',
    sublabel: 'Wczesny rozwój mowy',
    icon: Baby,
    symptoms: [
      'Brak gaworzenia do 12. miesiąca życia lub reakcji na własne imię.',
      'Dziecko 2-letnie nie wypowiada prostych słów (np. mama, tata, daj).',
      'Trudności z ssaniem, gryzieniem lub połykaniem pokarmów stałych.',
      'Rzadki kontakt wzrokowy i brak chęci do wskazywania palcem.',
      'Dziecko 3-letnie porozumiewa się głównie za pomocą gestów lub krzyku.',
    ],
  },
  {
    id: 'przedszkolaki',
    label: '4 - 6 LAT',
    sublabel: 'Wiek przedszkolny',
    icon: Sparkles,
    symptoms: [
      'Mowa jest niewyraźna, zrozumiana tylko dla najbliższych opiekunów.',
      'Wsuwanie języka między zęby podczas wymowy głosek (np. s, z, c, dz).',
      'Zamienianie głosek k/g na t/d (np. "toka" zamiast "koka").',
      'Pojawiające się jąkanie, zacinanie lub powtarzanie całych sylab.',
      'Trudności ze zrozumieniem złożonych poleceń lub budowaniem zdań.',
    ],
  },
  {
    id: 'mlodziez',
    label: '7+ LAT I MŁODZIEŻ',
    sublabel: 'Wiek szkolny i starsi',
    icon: User,
    symptoms: [
      'Brak prawidłowej wymowy głoski "r" (rotacyzm) lub głosek szumiących (sz, ż, cz, dż).',
      'Mowa bezdźwięczna (np. mówienie "palka" zamiast "balon").',
      'Niepłynność mowy, jąkanie i blokady słowne wywołujące stres w szkole.',
      'Unikanie wypowiedzi publicznych i lęk przed mówieniem w grupie.',
      'Oddychanie głównie przez usta zamiast przez nos.',
    ],
  },
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.3,
      ease: 'easeOut',
    },
  }),
  exit: { opacity: 0, y: -8, transition: { duration: 0.15 } },
};

export const Symptoms = () => {
  const [activeTab, setActiveTab] = useState<string>('maluchy');

  const currentGroup = AGE_GROUPS.find((group) => group.id === activeTab) || AGE_GROUPS[0];

  return (
    <section id="kiedy-do-logopedy" className="py-16 md:py-24 relative">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
            <HelpCircle className="w-3.5 h-3.5 text-amber-700" />
            <span>Wskazówki dla rodziców i opiekunów</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-stone-900">
            Kiedy warto skonsultować się z logopedą?
          </h2>
          <p className="text-stone-600 text-base max-w-2xl mx-auto">
            Wybierz wiek swojego dziecka, aby sprawdzić sygnały, na które warto zwrócić uwagę. Wczesna diagnoza zapobiega utrwalaniu wad.
          </p>
        </div>

        {/* Age Selector Tabs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
          {AGE_GROUPS.map((group) => {
            const Icon = group.icon;
            const isActive = activeTab === group.id;

            return (
              <button
                key={group.id}
                onClick={() => setActiveTab(group.id)}
                className={`w-full sm:w-auto flex items-center justify-center gap-3 px-5 py-3 rounded-2xl transition-all duration-200 border text-left ${
                  isActive
                    ? 'bg-teal-700 text-white border-teal-700 shadow-md scale-105'
                    : 'bg-white/80 text-stone-700 border-stone-200/80 hover:bg-stone-100/80'
                }`}
              >
                <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-white' : 'text-teal-700'}`} />
                <div>
                  <div className="text-xs font-black tracking-wider uppercase">{group.label}</div>
                  <div className={`text-[11px] ${isActive ? 'text-teal-100' : 'text-stone-500'}`}>
                    {group.sublabel}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic List Container */}
        <div className="min-h-[320px]">
          <AnimatePresence mode="wait">
            <motion.ul
              key={activeTab}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-3"
            >
              {currentGroup.symptoms.map((symptom, index) => (
                <motion.li
                  key={`${activeTab}-${index}`}
                  custom={index}
                  variants={cardVariants}
                  className="bg-white/80 backdrop-blur-md border border-stone-200/70 rounded-2xl p-4 md:p-5 flex items-start gap-3.5 shadow-sm hover:border-teal-300 transition-colors"
                >
                  <div className="p-1 rounded-full bg-teal-100 text-teal-800 shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="text-stone-700 text-sm md:text-base font-medium leading-relaxed">
                    {symptom}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>

        {/* Footer Warning Notice */}
        <div className="mt-8 bg-amber-50/90 border border-amber-200/80 rounded-2xl p-4 flex items-center gap-3 text-xs md:text-sm text-amber-900 font-medium">
          <AlertCircle className="w-5 h-5 text-amber-700 shrink-0" />
          <span>Jeśli obserwujesz u swojego dziecka któreś z powyższych zachowań, zapraszamy na wczesną konsultację diagnostyczną.</span>
        </div>

      </div>
    </section>
  );
};