'use client';

import React, { useState } from 'react';
import {
  Phone,
  MapPin,
  Heart,
  Smile,
  Sparkles,
  BookOpen,
  ShieldCheck,
  Clock,
  CalendarCheck,
  Menu,
  X,
  ChevronDown,
  CheckCircle2,
  Brain,
  MessageSquare,
  Award,
  Users,
  AlertCircle,
  Compass,
  Camera
} from 'lucide-react';

export default function TransformatioLanding() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeTab, setActiveTab] = useState<'kids' | 'youth'>('kids');

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  {/* Klasa bazowa dla efektu Liquid Glass (iOS blur) */}
  const glassStyle = "bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] hover:bg-white/80 transition-all duration-300";

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FDFBF7] via-[#F3F7F5] to-[#EFEBE4] text-stone-800 font-sans antialiased selection:bg-teal-100 selection:text-teal-900">
      
      {/* Top Announcement Bar */}
      <div className="bg-teal-900/90 backdrop-blur-md text-teal-100 py-2.5 px-4 text-xs md:text-sm font-medium border-b border-teal-800/50">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Plewiska, ul. Grunwaldzka 515c/5c (Szybki dojazd z Poznańskiego Grunwaldu)</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-xs text-teal-200">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-400" /> Rejestracja telefoniczna
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Header with Liquid Glass */}
      <header className="bg-white/60 backdrop-blur-md border-b border-white/40 sticky top-0 z-50 transition-all shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 md:h-24 flex items-center justify-between gap-2">
          
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-11 h-11 md:w-13 md:h-13 rounded-2xl bg-teal-700/90 flex items-center justify-center text-white font-bold text-2xl shadow-md shadow-teal-700/20 group-hover:bg-teal-800 transition-colors">
              T
            </div>
            <div>
              <span className="text-xl md:text-2xl font-extrabold tracking-tight text-stone-900 block leading-none">
                Transformatio
              </span>
              <span className="text-xs font-bold text-teal-700 uppercase tracking-wider block mt-1">
                dr Dominika Czajkowska-Ziobrowska
              </span>
            </div>
          </a>

          {/* Nav */}
          <nav className="hidden lg:flex items-center gap-6 text-stone-700 font-semibold text-[12px]">
            <a href="#o-gabinecie" className="hover:text-teal-700 transition-colors py-2">O terapeucie</a>
            <a href="#oferta" className="hover:text-teal-700 transition-colors py-2">Zakres pomocy</a>
            <a href="#galeria" className="hover:text-teal-700 transition-colors py-2">Gabinet</a>
            <a href="#kiedy-do-logopedy" className="hover:text-teal-700 transition-colors py-2">Dla kogo</a>
            <a href="#jak-wyglada-wizyta" className="hover:text-teal-700 transition-colors py-2">Pierwsza wizyta</a>
            <a href="#faq" className="hover:text-teal-700 transition-colors py-2">Pytania</a>
            <a href="#kontakt" className="hover:text-teal-700 transition-colors py-2">Kontakt</a>
          </nav>

          <div className="hidden sm:flex items-center gap-3">
            <a
              href="tel:+48000000000"
              className="inline-flex items-center gap-2 bg-emerald-700/90 backdrop-blur-sm text-white px-5 py-3 rounded-xl text-sm font-bold hover:bg-emerald-800 transition-all shadow-md shadow-emerald-700/20 hover:scale-[1.02]"
            >
              <Phone className="w-4 h-4" />
              <span>Umów wizytę</span>
            </a>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Otwórz menu"
            className="lg:hidden p-2.5 rounded-xl text-stone-700 hover:bg-stone-100/50 transition-colors border border-stone-200/50"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white/90 backdrop-blur-xl border-b border-stone-200 px-6 py-6 shadow-xl animate-in slide-in-from-top duration-200">
            <nav className="flex flex-col gap-4 text-base font-bold text-stone-800">
              <a href="#o-gabinecie" onClick={() => setIsMenuOpen(false)} className="p-2.5 rounded-lg hover:bg-stone-50 text-stone-800 flex items-center justify-between">
                <span>O terapeucie</span>
                <ChevronDown className="w-4 h-4 -rotate-90 text-stone-400" />
              </a>
              <a href="#oferta" onClick={() => setIsMenuOpen(false)} className="p-2.5 rounded-lg hover:bg-stone-50 text-stone-800 flex items-center justify-between">
                <span>Zakres pomocy</span>
                <ChevronDown className="w-4 h-4 -rotate-90 text-stone-400" />
              </a>
              <a href="#galeria" onClick={() => setIsMenuOpen(false)} className="p-2.5 rounded-lg hover:bg-stone-50 text-stone-800 flex items-center justify-between">
                <span>Zdjęcia gabinetu</span>
                <ChevronDown className="w-4 h-4 -rotate-90 text-stone-400" />
              </a>
              <a href="#kiedy-do-logopedy" onClick={() => setIsMenuOpen(false)} className="p-2.5 rounded-lg hover:bg-stone-50 text-stone-800 flex items-center justify-between">
                <span>Dla kogo (Objawy)</span>
                <ChevronDown className="w-4 h-4 -rotate-90 text-stone-400" />
              </a>
              <a href="#jak-wyglada-wizyta" onClick={() => setIsMenuOpen(false)} className="p-2.5 rounded-lg hover:bg-stone-50 text-stone-800 flex items-center justify-between">
                <span>Przebieg wizyty</span>
                <ChevronDown className="w-4 h-4 -rotate-90 text-stone-400" />
              </a>
              <a href="#faq" onClick={() => setIsMenuOpen(false)} className="p-2.5 rounded-lg hover:bg-stone-50 text-stone-800 flex items-center justify-between">
                <span>Pytania</span>
                <ChevronDown className="w-4 h-4 -rotate-90 text-stone-400" />
              </a>
              <a href="#kontakt" onClick={() => setIsMenuOpen(false)} className="p-2.5 rounded-lg hover:bg-stone-50 text-stone-800 flex items-center justify-between">
                <span>Kontakt</span>
                <ChevronDown className="w-4 h-4 -rotate-90 text-stone-400" />
              </a>

              <div className="pt-4 border-t border-stone-200/50 flex flex-col gap-3">
                <a
                  href="tel:+48000000000"
                  className="w-full flex items-center justify-center gap-2 bg-emerald-700 text-white py-3.5 rounded-xl text-base font-bold shadow-md shadow-emerald-700/20"
                >
                  <Phone className="w-5 h-5" />
                  <span>Zadzwoń do gabinetu</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative py-12 md:py-24 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 md:px-6 grid lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-teal-900 text-xs md:text-sm font-bold ${glassStyle}`}>
              <Smile className="w-4 h-4 text-teal-700 shrink-0" />
              <span>Gabinet Logopedyczno-Pedagogiczny w Plewiskach</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-black text-stone-900 leading-tight tracking-tight">
              Bezpieczna przestrzeń dla mowy Twojego dziecka i bliskich.
            </h1>
            
            <p className="text-lg md:text-xl text-stone-700 leading-relaxed font-normal">
              Indywidualna diagnoza i terapia logopedyczna przeprowadzana z cierpliwością, zrozumieniem i naukowym doświadczeniem. Pomagamy pokonać barierę niepłynności, wad wymowy i opóźnionego rozwoju mowy.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-4">
              <a
                href="#kontakt"
                className="inline-flex items-center justify-center gap-3 bg-teal-700/90 backdrop-blur-sm text-white px-8 py-4 rounded-2xl font-bold text-base md:text-lg hover:bg-teal-800 transition-all shadow-lg shadow-teal-700/20 hover:scale-[1.01]"
              >
                <CalendarCheck className="w-5 h-5" />
                <span>Umów się na konsultację</span>
              </a>
              <a
                href="#oferta"
                className={`inline-flex items-center justify-center gap-2 text-stone-800 px-6 py-4 rounded-2xl font-bold text-base hover:bg-white/90 transition-all ${glassStyle}`}
              >
                <span>Poznaj zakres terapii</span>
              </a>
            </div>

            <div className="pt-6 border-t border-stone-300/50 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs md:text-sm text-stone-700 font-semibold">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Dzieci i młodzież</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Jąkanie i niepłynność</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Wsparcie rodzeństwa</span>
              </div>
            </div>
          </div>

          {/* Hero Main Photo / Specialist Box */}
          <div className="lg:col-span-5">
            <div className={`rounded-3xl p-6 md:p-8 relative ${glassStyle}`}>
              <div className="absolute -top-3 -right-3 bg-amber-400/90 backdrop-blur-md text-stone-900 font-bold text-xs px-3.5 py-1.5 rounded-full border border-amber-300 shadow-sm flex items-center gap-1 z-10">
                <Award className="w-3.5 h-3.5" /> Stopień doktora
              </div>

              {/* Zdjęcie Główne w sekcji Hero */}
              <div className="relative w-full h-64 md:h-72 rounded-2xl overflow-hidden mb-6 shadow-md border border-white/50">
                <img 
                  src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=800&q=80" 
                  alt="Radosne dziecko i rodzić podczas konsultacji" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2 right-2 bg-black/40 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded-md flex items-center gap-1">
                  <Camera className="w-3 h-3" /> Miejsce na zdjęcie
                </div>
              </div>

              <div className="flex items-center gap-4 border-b border-stone-200/60 pb-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-teal-700 text-white flex items-center justify-center text-xl font-bold shadow-md shrink-0">
                  DC
                </div>
                <div>
                  <h2 className="text-lg font-bold text-stone-900 leading-snug">
                    dr Dominika Czajkowska-Ziobrowska
                  </h2>
                  <p className="text-xs font-bold text-teal-700">
                    Terapeuta • Pedagog • Logopeda
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-stone-700 text-xs md:text-sm">
                <div className="flex items-start gap-2.5">
                  <div className="p-1 rounded-md bg-teal-100/80 text-teal-800 mt-0.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>Indywidualny plan:</strong> Każde dziecko otrzymuje dopasowaną ścieżkę terapii.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="p-1 rounded-md bg-amber-100/80 text-amber-800 mt-0.5">
                    <Heart className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>Bezstresowo:</strong> Nauka połączona z zabawą w przyjaznym otoczeniu.</span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-stone-200/50 flex items-center justify-between text-xs text-stone-500 font-medium">
                <span>Plewiska, ul. Grunwaldzka 515c/5c</span>
                <span className="font-bold text-teal-800">Poznań / Plewiska</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* About Specialist Section with Doctor's Photo */}
      <section id="o-gabinecie" className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Lewa kolumna: Zdjęcie Terapeuty */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className={`rounded-3xl p-4 relative ${glassStyle}`}>
                <div className="relative w-full h-80 md:h-[420px] rounded-2xl overflow-hidden shadow-inner border border-white/60">
                  <img 
                    src="https://images.unsplash.com/photo-1594824813566-78a9c40212a4?auto=format&fit=crop&w=800&q=80" 
                    alt="dr Dominika Czajkowska-Ziobrowska" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 bg-white/80 backdrop-blur-md text-stone-900 text-xs px-3 py-1.5 rounded-xl font-bold shadow-sm">
                    dr Dominika Czajkowska-Ziobrowska
                  </div>
                </div>
                
                <div className="mt-4 p-4 rounded-2xl bg-amber-50/60 border border-amber-200/50 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-amber-900 text-sm">
                    <Brain className="w-4 h-4 text-amber-700" />
                    <span>Holistyczna diagnoza i rozwój</span>
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Terapia to nie tylko wymowa głosek, ale także budowanie pewności siebie dziecka i redukcja stresu przed mówieniem.
                  </p>
                </div>
              </div>
            </div>

            {/* Prawa kolumna: Opis */}
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <span className="text-xs font-bold tracking-widest text-teal-700 uppercase block">
                O Terapeucie
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-stone-900 leading-snug">
                Poznaj dr Dominikę Czajkowską-Ziobrowską
              </h2>
              <div className="space-y-4 text-stone-700 text-base md:text-lg leading-relaxed">
                <p>
                  Jestem <strong>terapeutą, pedagogiem oraz logopedą</strong>. Moja praca opiera się na łączeniu rzetelnej wiedzy naukowej z empatycznym i wyrozumiałym podejściem do każdego pacjenta.
                </p>
                <p>
                  W gabinecie <strong>Transformatio</strong> stworzyłam przestrzeń, w której dzieci czują się bezpiecznie i chętnie podejmują wyzwania terapeutyczne, a rodzice i dorośli otrzymują wyczerpujące odpowiedzi na swoje pytania.
                </p>
                <p>
                  Szczególny nacisk kładę na diagnozę przyczyn opóźnionego rozwoju mowy, korekcję złożonych wad artykulacyjnych oraz specjalistyczną pracę z pacjentami dotkniętymi niepłynnością mowy (jąkaniem).
                </p>
              </div>

              <div className="pt-4 grid sm:grid-cols-2 gap-4">
                <div className={`p-4 rounded-2xl ${glassStyle}`}>
                  <span className="font-bold text-stone-900 block text-base">Specjalizacja naukowa</span>
                  <span className="text-xs text-stone-600">Przygotowanie pedagogiczne i logopedyczne</span>
                </div>
                <div className={`p-4 rounded-2xl ${glassStyle}`}>
                  <span className="font-bold text-stone-900 block text-base">Dla dzieci i młodzieży</span>
                  <span className="text-xs text-stone-600">Zajęcia dostosowane do wieku i możliwości</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Services Grid with Liquid Glass */}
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

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            
            {/* Card 1 */}
            <div className={`rounded-3xl p-7 flex flex-col justify-between group ${glassStyle}`}>
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-teal-100/80 text-teal-800 flex items-center justify-center font-bold group-hover:bg-teal-700 group-hover:text-white transition-colors">
                  <Smile className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-stone-900">
                  Opóźniony rozwój mowy
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  Skierowany do dzieci, które nie zaczynają mówić w oczekiwanym wieku, posługują się bardzo wąskim zasobem słów lub mają trudności z komunikacją w grupie.
                </p>
              </div>
              <ul className="mt-6 pt-4 border-t border-stone-200/60 text-xs text-stone-600 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" /> Stymulacja mowy i rozumienia
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" /> Rozwijanie słownictwa i budowy zdań
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className={`rounded-3xl p-7 flex flex-col justify-between group ${glassStyle}`}>
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-100/80 text-amber-800 flex items-center justify-center font-bold group-hover:bg-amber-600 group-hover:text-white transition-colors">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-stone-900">
                  Wady wymowy (Artykulacja)
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  Korekcja nieprawidłowo wymawianych głosek u dzieci i młodzieży. Pracujemy nad prawidłowym ułożeniem narządów mowy.
                </p>
                <div className="bg-amber-50/80 backdrop-blur-sm rounded-xl p-3 text-xs text-amber-900 space-y-1 font-medium border border-amber-200/60">
                  <p>• Szeregi: <strong>s, z, c, dz</strong> | <strong>sz, ż, cz, dż</strong> | <strong>ś, ź, ć, dź</strong></p>
                  <p>• Głoska <strong>r</strong> (rotacyzm), głoski <strong>k, g</strong></p>
                  <p>• Mowa bezdźwięczna</p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className={`rounded-3xl p-7 flex flex-col justify-between group ${glassStyle}`}>
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-sky-100/80 text-sky-800 flex items-center justify-center font-bold group-hover:bg-sky-600 group-hover:text-white transition-colors">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-stone-900">
                  Niepłynność mowy i jąkanie
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  Specjalistyczna terapia niepłynności mówienia. Redukujemy napięcie mięśniowe, uczymy technik płynnej wymowy oraz pracujemy nad pewnością wypowiedzi.
                </p>
              </div>
              <ul className="mt-6 pt-4 border-t border-stone-200/60 text-xs text-stone-600 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-600" /> Diagnoza jąkania u dzieci i dorosłych
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-600" /> Ćwiczenia oddechowe i relaksacyjne
                </li>
              </ul>
            </div>

            {/* Card 4 */}
            <div className={`rounded-3xl p-7 flex flex-col justify-between group ${glassStyle}`}>
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-purple-100/80 text-purple-800 flex items-center justify-center font-bold group-hover:bg-purple-600 group-hover:text-white transition-colors">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-stone-900">
                  Wady mowy w schorzeniach
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  Terapia logopedyczna dostosowana do dzieci i młodzieży ze współistniejącymi chorobami, zespołami genetycznymi lub innymi deficytami zdrowotnymi.
                </p>
              </div>
              <ul className="mt-6 pt-4 border-t border-stone-200/60 text-xs text-stone-600 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" /> Terapia z uwzględnieniem możliwości dziecka
                </li>
              </ul>
            </div>

            {/* Card 5 */}
            <div className={`rounded-3xl p-7 flex flex-col justify-between group lg:col-span-2 ${glassStyle}`}>
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100/80 text-emerald-800 flex items-center justify-center font-bold group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-stone-900">
                  Dzieci i młodzież z niepełnosprawnością intelektualną
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  Zrozumiała, cierpliwa i systematyczna praca wspierająca optymalny poziom porozumiewania się. Pomagamy budować umiejętności językowe dostosowane do indywidualnego tempa rozwoju.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-stone-200/60 flex items-center justify-between text-xs text-teal-800 font-semibold">
                <span>Zajęcia indywidualne w gabinecie</span>
                <a href="#kontakt" className="underline hover:text-teal-900">Zapytaj o szczegóły</a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* NEW SECTION: Photo Gallery (Gabinet & Szczęśliwi Rodzice / Dzieci) */}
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
            
            {/* Foto 1: Szczęśliwe dziecko z rodzicem */}
            <div className={`rounded-3xl p-4 overflow-hidden group ${glassStyle}`}>
              <div className="relative h-64 rounded-2xl overflow-hidden mb-3">
                <img 
                  src="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=800&q=80" 
                  alt="Szczęśliwi rodzice i dziecko" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-bold text-stone-900 text-base px-1">Bezstresowa praca i zaufanie</h3>
              <p className="text-xs text-stone-600 px-1 mt-1">Spokojna atmosfera podczas ćwiczeń mowy.</p>
            </div>

            {/* Foto 2: Wnętrze gabinetu / Pomoce dydaktyczne */}
            <div className={`rounded-3xl p-4 overflow-hidden group ${glassStyle}`}>
              <div className="relative h-64 rounded-2xl overflow-hidden mb-3">
                <img 
                  src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=800&q=80" 
                  alt="Gabinet i kolorowe pomoce do nauki" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-bold text-stone-900 text-base px-1">Nauka poprzez zabawę</h3>
              <p className="text-xs text-stone-600 px-1 mt-1">Kolorowe materiały stymulujące rozwój języka.</p>
            </div>

            {/* Foto 3: Dziecko robiące postępy */}
            <div className={`rounded-3xl p-4 overflow-hidden group ${glassStyle}`}>
              <div className="relative h-64 rounded-2xl overflow-hidden mb-3">
                <img 
                  src="https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=800&q=80" 
                  alt="Uśmiechnięte dziecko po udanej sesji" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-bold text-stone-900 text-base px-1">Radość z każdego postępu</h3>
              <p className="text-xs text-stone-600 px-1 mt-1">Budujemy pewność siebie na każdym spotkaniu.</p>
            </div>

          </div>
        </div>
      </section>

      {/* Symptoms Checklist */}
      <section id="kiedy-do-logopedy" className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold tracking-widest text-teal-700 uppercase">
              Poradnik dla Rodziców i Pacjentów
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-stone-900">
              Kiedy warto udać się do logopedy?
            </h2>
            <p className="text-stone-600 text-base">
              Jeśli zauważysz któreś z poniższych zachowań, warto skonsultować się ze specjalistą.
            </p>
          </div>

          <div className="flex justify-center mb-8 gap-2 p-1.5 bg-stone-200/50 backdrop-blur-md rounded-2xl max-w-md mx-auto border border-white/60">
            <button
              onClick={() => setActiveTab('kids')}
              className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'kids'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Małe dzieci (2-5 lat)
            </button>
            <button
              onClick={() => setActiveTab('youth')}
              className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'youth'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Dzieci i Młodzież
            </button>
          </div>

          <div className={`rounded-3xl p-6 md:p-10 max-w-3xl mx-auto ${glassStyle}`}>
            {activeTab === 'kids' && (
              <ul className="space-y-4 text-stone-700 text-base">
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-1" />
                  <span>Dziecko w wieku 2 lat nie wypowiada prostych słów lub nie próbuje łączyć wyrazów.</span>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-1" />
                  <span>Mowa 3-latka jest zupełnie niezrozumiała dla osób z zewnątrz (poza rodzicami).</span>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-1" />
                  <span>Dziecko oddycha głównie przez usta lub ma stale uchyloną buzię.</span>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-1" />
                  <span>Wsuwa język między zęby podczas mówienia (tzw. seplenienie międzyzębowe).</span>
                </li>
              </ul>
            )}

            {activeTab === 'youth' && (
              <ul className="space-y-4 text-stone-700 text-base">
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-teal-600 shrink-0 mt-1" />
                  <span>Niewyraźne zastępowanie głosek trudnych prostszymi (np. zamiast <strong>sz</strong> mówi <strong>s</strong>, zamiast <strong>r</strong> mówi <strong>l</strong>).</span>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-teal-600 shrink-0 mt-1" />
                  <span>Zauważalne bloki, powtórzenia sylab lub zacinanie się podczas wypowiedzi (objawy jąkania).</span>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-teal-600 shrink-0 mt-1" />
                  <span>Unikanie wypowiadania się w szkole lub lęk przed zabieraniem głosu w grupie.</span>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-teal-600 shrink-0 mt-1" />
                  <span>Trudności z prawidłowym akcentem i płynnością mowy.</span>
                </li>
              </ul>
            )}
          </div>

        </div>
      </section>

      {/* First Visit Step-by-Step */}
      <section id="jak-wyglada-wizyta" className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold tracking-widest text-teal-700 uppercase">
              Prosty i bezstresowy przebieg
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-stone-900">
              Jak wygląda pierwsza wizyta w gabinecie?
            </h2>
            <p className="text-stone-600 text-base">
              Dbamy o to, aby pierwsze spotkanie przebiegało w miłej i bezpiecznej atmosferze.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className={`rounded-3xl p-6 relative flex flex-col justify-between ${glassStyle}`}>
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-full bg-teal-700 text-white font-extrabold flex items-center justify-center text-lg">
                  1
                </div>
                <h3 className="text-lg font-bold text-stone-900">Wywiad z rodzicem</h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  Rozmawiamy o rozwoju dziecka, przebiegu ciąży, przebytych chorobach oraz obserwacjach opiekunów.
                </p>
              </div>
            </div>

            <div className={`rounded-3xl p-6 relative flex flex-col justify-between ${glassStyle}`}>
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-full bg-teal-700 text-white font-extrabold flex items-center justify-center text-lg">
                  2
                </div>
                <h3 className="text-lg font-bold text-stone-900">Badanie i Zabawa</h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  Poprzez przyjazne ćwiczenia i zabawę sprawdzamy narządy mowy, artykulację oraz umiejętność komunikacji.
                </p>
              </div>
            </div>

            <div className={`rounded-3xl p-6 relative flex flex-col justify-between ${glassStyle}`}>
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-full bg-teal-700 text-white font-extrabold flex items-center justify-center text-lg">
                  3
                </div>
                <h3 className="text-lg font-bold text-stone-900">Plan Terapii</h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  Przedstawiamy wnioski diagnostyczne i proponujemy harmonogram zajęć dopasowany do potrzeb pacjenta.
                </p>
              </div>
            </div>

            <div className={`rounded-3xl p-6 relative flex flex-col justify-between ${glassStyle}`}>
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-full bg-teal-700 text-white font-extrabold flex items-center justify-center text-lg">
                  4
                </div>
                <h3 className="text-lg font-bold text-stone-900">Zalecenia do domu</h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  Otrzymujesz proste zadania do wspólnych ćwiczeń w domu, które utrwalają efekty spotkań w gabinecie.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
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
            
            {[
              {
                q: 'Ile trwa jedna sesja logopedyczna?',
                a: 'Standardowa wizyta trwa od 30 do 45 minut, w zależności od wieku dziecka i jego zdolności do utrzymania koncentracji. Podczas konsultacji dbamy o przerwy i różnorodność ćwiczeń.'
              },
              {
                q: 'Czy rodzic może uczestniczyć w zajęciach dziecka?',
                a: 'Tak, uczestnictwo rodzica jest mile widziane, zwłaszcza na pierwszych spotkaniach. Dzięki temu opiekun widzi, w jaki sposób wykonywać ćwiczenia utrwalające w domu.'
              },
              {
                q: 'Jak przygotować dziecko do pierwszej wizyty?',
                a: 'Warto porozmawiać z dzieckiem spokojnie i powiedzieć, że idziecie na miłe spotkanie z zabawami językowymi. Nie należy stresować dziecka słowami o "badaniu" czy "leczeniu".'
              },
              {
                q: 'W jakim wieku najlepiej udać się do logopedy?',
                a: 'Do logopedy warto udać się w każdym wieku, kiedy tylko pojawią się wątpliwości. Nawet u 2-latków stymulacja rozwoju mowy przynosi wspaniałe rezultaty.'
              }
            ].map((faq, idx) => (
              <div
                key={idx}
                className={`rounded-2xl overflow-hidden transition-all ${glassStyle}`}
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 md:p-6 text-left flex justify-between items-center gap-4 font-bold text-stone-900 text-base md:text-lg hover:bg-white/40"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-teal-700 transition-transform duration-200 shrink-0 ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-6 text-stone-600 text-sm md:text-base leading-relaxed border-t border-stone-200/50 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Location & Contact Section */}
      <section id="kontakt" className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-8">
              <div>
                <span className="text-xs font-bold tracking-widest text-teal-700 uppercase block mb-2">
                  Rejestracja i Lokalizacja
                </span>
                <h2 className="text-3xl md:text-4xl font-black text-stone-900">
                  Zapraszamy do kontaktu
                </h2>
                <p className="text-stone-600 text-base mt-3 leading-relaxed">
                  Gabinet mieści się w dogodnym punkcie w Plewiskach przy ulicy Grunwaldzkiej 515c/5c. Zapewniamy wygodny dojazd dla mieszkańców Poznańskiego Grunwaldu i okolicznych miejscowości.
                </p>
              </div>

              <div className="space-y-4">
                <div className={`p-5 rounded-2xl flex items-start gap-4 ${glassStyle}`}>
                  <div className="p-2 bg-teal-100/80 rounded-xl text-teal-800 shrink-0 mt-0.5">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-stone-900 text-lg">Adres Gabinetu</h3>
                    <p className="text-stone-700 text-base mt-0.5">
                      Plewiska, ulica Grunwaldzka 515c/5c
                    </p>
                    <p className="text-xs text-stone-500 mt-1">
                      (Bezpośrednie sąsiedztwo Poznania / Grunwald)
                    </p>
                  </div>
                </div>

                <div className={`p-5 rounded-2xl flex items-start gap-4 ${glassStyle}`}>
                  <div className="p-2 bg-emerald-100/80 rounded-xl text-emerald-800 shrink-0 mt-0.5">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-stone-900 text-lg">Kontakt Telefoniczny</h3>
                    <p className="text-stone-700 text-base mt-0.5 font-semibold">
                      Zadzwoń i umów termin wizyty
                    </p>
                    <a
                      href="tel:+48000000000"
                      className="inline-block text-teal-700 font-bold hover:underline mt-1 text-lg"
                    >
                      +48 XXX XXX XXX
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="lg:col-span-6">
              <div className={`rounded-3xl h-96 flex flex-col justify-center items-center text-stone-600 p-8 text-center relative overflow-hidden ${glassStyle}`}>
                <div className="w-16 h-16 rounded-full bg-teal-100/80 text-teal-800 flex items-center justify-center mb-4">
                  <Compass className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-stone-900 text-xl mb-1">Mapa Dojazdu</h3>
                <p className="text-sm text-stone-600 max-w-sm mb-4">
                  Plewiska, ul. Grunwaldzka 515c/5c
                </p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-stone-800 px-5 py-2.5 rounded-xl text-sm font-bold border border-stone-200/80 hover:bg-stone-50 transition-all shadow-sm"
                >
                  <MapPin className="w-4 h-4 text-teal-700" />
                  <span>Otwórz w Nawigacji Google Maps</span>
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-12 border-t border-stone-800 text-sm">
        <div className="max-w-6xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-lg bg-teal-700 text-white font-bold flex items-center justify-center text-base">
                T
              </div>
              <span className="text-white font-extrabold text-xl">Transformatio</span>
            </div>
            <p className="text-stone-400 text-xs">
              dr Dominika Czajkowska-Ziobrowska • Terapeuta, Pedagog, Logopeda
            </p>
            <p className="text-xs text-stone-500 mt-2">
              Plewiska, ulica Grunwaldzka 515c/5c
            </p>
          </div>

          <div className="text-center md:text-right text-xs text-stone-500 space-y-2">
            <p>© {new Date().getFullYear()} Gabinet Transformatio. Wszelkie prawa zastrzeżone.</p>
            <p>Strona przygotowana z myślą o pacjentach i opiekunach.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}