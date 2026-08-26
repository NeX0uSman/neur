'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeartHandshake, Phone, Menu, X } from 'lucide-react';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#kiedy-do-logopedy', label: 'Kiedy do logopedy' },
    { href: '#oferta', label: 'Oferta' },
    { href: '#o-gabinecie', label: 'O gabinecie' },
    { href: '#kontakt', label: 'Kontakt' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 pt-4 transition-all duration-300">
      <motion.div 
        animate={{
          paddingTop: isScrolled ? '0.5rem' : '0.85rem',
          paddingBottom: isScrolled ? '0.5rem' : '0.85rem',
          scale: isScrolled ? 0.98 : 1,
        }}
        transition={{ duration: 0.2 }}
        className="max-w-6xl mx-auto rounded-full bg-white/85 backdrop-blur-md border border-white/70 shadow-[0_4px_20px_rgba(0,0,0,0.05)] px-5 md:px-6 flex items-center justify-between gap-4 md:gap-8 relative z-50"
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-stone-900 text-lg tracking-tight">
            Transformatio
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-stone-600 whitespace-nowrap">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-teal-700 transition-colors">
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA & Mobile Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="#kontakt"
            className="shrink-0 inline-flex items-center gap-2 bg-teal-700 text-white text-xs md:text-sm font-bold px-4 py-2.5 rounded-full hover:bg-teal-800 transition-colors shadow-sm"
          >
            <Phone className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Umów wizytę</span>
          </a>

          {/* Hamburger Button (Mobile only) */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-full text-stone-700 hover:bg-stone-100/80 transition-colors focus:outline-none"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.div>

      {/* Mobile Menu Dropdown Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="md:hidden absolute top-20 left-4 right-4 bg-white/95 backdrop-blur-xl border border-stone-200/80 rounded-3xl p-6 shadow-xl z-40"
          >
            <nav className="flex flex-col gap-4 text-center text-stone-800 font-bold text-base">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-2 hover:text-teal-700 transition-colors border-b border-stone-100 last:border-none"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#kontakt"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 bg-teal-700 text-white font-bold py-3 px-6 rounded-2xl text-sm"
              >
                <Phone className="w-4 h-4" />
                <span>Umów wizytę</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};