'use client';

import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Symptoms } from './components/Symptoms';
import { Process } from './components/Process';
import { Gallery } from './components/Gallery';
import { Faq } from './components/Faq';
import { Contact } from './components/Contact';

export default function TransformatioLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FDFBF7] via-[#F3F7F5] to-[#EFEBE4] text-stone-800 font-sans antialiased selection:bg-teal-100 selection:text-teal-900 overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Symptoms />
        <Process />
        <Gallery />
        <Faq />
        <Contact />
      </main>

      <footer className="bg-stone-900 text-stone-400 py-12 border-t border-stone-800 text-sm">
        <div className="max-w-6xl mx-auto px-4 md:px-6 text-center text-xs text-stone-500">
          © {new Date().getFullYear()} Transformatio – dr Dominika Czajkowska-Ziobrowska. Wszelkie prawa zastrzeżone.
        </div>
      </footer>
    </div>
  );
}