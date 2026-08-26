'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Smile, Sparkles, MessageSquare, Users, Heart, CheckCircle2 } from 'lucide-react';

const SERVICES_DATA = [
  {
    id: 'opozniony-rozwoj',
    title: 'Opóźniony rozwój mowy',
    desc: 'Skierowany do dzieci, które nie zaczynają mówić w oczekiwanym wieku, posługują się bardzo wąskim zasobem słów lub mają trudności z komunikacją w grupie.',
    icon: Smile,
    color: 'teal',
    items: ['Stymulacja mowy i rozumienia', 'Rozwijanie słownictwa i budowy zdań'],
    colSpan: 'lg:col-span-1',
  },
  {
    id: 'wady-wymowy',
    title: 'Wady wymowy (Artykulacja)',
    desc: 'Korekcja nieprawidłowo wymawianych głosek u dzieci i młodzieży. Pracujemy nad prawidłowym ułożeniem narządów mowy.',
    icon: Sparkles,
    color: 'amber',
    badge: (
      <div className="bg-amber-50/90 backdrop-blur-sm rounded-xl p-3 text-xs text-amber-900 space-y-1 font-medium border border-amber-200/60">
        <p>• Szeregi: <strong>s, z, c, dz</strong> | <strong>sz, ż, cz, dż</strong> | <strong>ś, ź, ć, dź</strong></p>
        <p>• Głoska <strong>r</strong> (rotacyzm), głoski <strong>k, g</strong></p>
        <p>• Mowa bezdźwięczna</p>
      </div>
    ),
    colSpan: 'lg:col-span-1',
  },
  {
    id: 'nieplynnosc',
    title: 'Niepłynność mowy i jąkanie',
    desc: 'Specjalistyczna terapia niepłynności mówienia. Redukujemy napięcie mięśniowe, uczymy technik płynnej wymowy oraz pracujemy nad pewnością wypowiedzi.',
    icon: MessageSquare,
    color: 'sky',
    items: ['Diagnoza jąkania u dzieci i dorosłych', 'Ćwiczenia oddechowe i relaksacyjne'],
    colSpan: 'lg:col-span-1',
  },
  {
    id: 'schorzenia',
    title: 'Wady mowy w schorzeniach',
    desc: 'Terapia logopedyczna dostosowana do dzieci i młodzieży ze współistniejącymi chorobami, zespołami genetycznymi lub innymi deficytami zdrowotnymi.',
    icon: Users,
    color: 'purple',
    items: ['Terapia z uwzględnieniem możliwości dziecka'],
    colSpan: 'lg:col-span-1',
  },
  {
    id: 'niepelnosprawnosc',
    title: 'Dzieci i młodzież z niepełnosprawnością intelektualną',
    desc: 'Zrozumiała, cierpliwa i systematyczna praca wspierająca optymalny poziom porozumiewania się. Pomagamy budować umiejętności językowe dostosowane do indywidualnego tempa rozwoju.',
    icon: Heart,
    color: 'emerald',
    footer: (
      <div className="mt-6 pt-4 border-t border-stone-200/60 flex items-center justify-between text-xs text-teal-800 font-semibold">
        <span>Zajęcia indywidualne w gabinecie</span>
        <a href="#kontakt" className="underline hover:text-teal-900">Zapytaj o szczegóły</a>
      </div>
    ),
    colSpan: 'lg:col-span-2',
  },
];

const getColorClasses = (color: string) => {
  switch (color) {
    case 'teal': return { bg: 'bg-teal-100/80', text: 'text-teal-800', hoverBg: 'group-hover:bg-teal-700', check: 'text-teal-600' };
    case 'amber': return { bg: 'bg-amber-100/80', text: 'text-amber-800', hoverBg: 'group-hover:bg-amber-600', check: 'text-amber-600' };
    case 'sky': return { bg: 'bg-sky-100/80', text: 'text-sky-800', hoverBg: 'group-hover:bg-sky-600', check: 'text-sky-600' };
    case 'purple': return { bg: 'bg-purple-100/80', text: 'text-purple-800', hoverBg: 'group-hover:bg-purple-600', check: 'text-purple-600' };
    case 'emerald': return { bg: 'bg-emerald-100/80', text: 'text-emerald-800', hoverBg: 'group-hover:bg-emerald-700', check: 'text-emerald-600' };
    default: return { bg: 'bg-teal-100/80', text: 'text-teal-800', hoverBg: 'group-hover:bg-teal-700', check: 'text-teal-600' };
  }
};

export const Services = () => {
  // Removed transition-all from glassStyle to prevent hover conflict with Framer Motion
  const glassStyle = "bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] hover:bg-white/90";

  return (
    <section id="oferta" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold tracking-widest text-teal-700 uppercase">
            Oferta Gabinetu
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-stone-900">
            W jakich obszarach oferujemy pomoc?
          </h2>
          <p className="text-stone-600 text-base md:text-lg">
            Terapia logopedyczna w gabinecie Transformatio dostosowana jest do specyficznych potrzeb rozwojowych i zdrowotnych pacjenta.
          </p>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          transition={{ staggerChildren: 0.05 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {SERVICES_DATA.map((card) => {
            const Icon = card.icon;
            const colors = getColorClasses(card.color);
            return (
              <motion.div
                key={card.id}
                variants={{
                  hidden: { opacity: 0, y: 15 },
                  visible: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -4 }}
                className={`rounded-3xl p-7 flex flex-col justify-between group ${card.colSpan} ${glassStyle}`}
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-2xl ${colors.bg} ${colors.text} flex items-center justify-center font-bold ${colors.hoverBg} group-hover:text-white transition-colors duration-200`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-stone-900">
                    {card.title}
                  </h3>
                  <p className="text-stone-600 text-sm leading-relaxed">
                    {card.desc}
                  </p>
                  {card.badge}
                </div>

                {card.items && (
                  <ul className="mt-6 pt-4 border-t border-stone-200/60 text-xs text-stone-600 space-y-2">
                    {card.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className={`w-3.5 h-3.5 ${colors.check}`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {card.footer}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};