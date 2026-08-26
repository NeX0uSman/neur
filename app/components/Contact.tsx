"use client";

import React from "react";
import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { GlassCard } from "./GlassCard";

export const Contact = () => {
  return (
    <section id="kontakt" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold tracking-widest text-teal-700 uppercase">
              Kontakt i Rejestracja
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-stone-900">
              Zapraszam do kontaktu
            </h2>
            <p className="text-stone-600 text-base">
              W celu umówienia pierwszej wizyty lub zadania pytania proszę o
              kontakt telefoniczny lub e-mailowy.
            </p>

            <div className="space-y-4">
              <GlassCard className="rounded-2xl p-5 flex items-center gap-4">
                <div className="p-3 bg-teal-100 text-teal-800 rounded-xl shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-stone-500 block">
                    Telefon
                  </span>
                  <a
                    href="tel:+48666311427"
                    className="text-base font-bold text-stone-900 hover:text-teal-700"
                  >
                    +48 666 311 427
                  </a>
                </div>
              </GlassCard>

              <GlassCard className="rounded-2xl p-5 flex items-center gap-4">
                <div className="p-3 bg-amber-100 text-amber-800 rounded-xl shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-stone-500 block">
                    Adres gabinetu
                  </span>
                  <span className="text-sm font-bold text-stone-900">
                    Plewiska, ul. Grunwaldzka 515c/5c
                  </span>
                </div>
              </GlassCard>

              <GlassCard className="rounded-2xl p-5 flex items-center gap-4">
                <div className="p-3 bg-stone-100 text-stone-800 rounded-xl shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-stone-500 block">
                    Godziny przyjęć
                  </span>
                  <span className="text-sm font-bold text-stone-900">
                    Poniedziałek – Piątek (po wcześniejszym ustaleniu)
                  </span>
                </div>
              </GlassCard>
            </div>
          </div>

          <div className="lg:col-span-7">
            <GlassCard className="rounded-3xl p-4 overflow-hidden h-[400px]">
              <iframe
                title="Lokalizacja Gabinetu"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d65518.31883187626!2d16.81708880845493!3d52.391467233421544!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470445540a95fa67%3A0x1313ace37babfe1d!2sGabinet%20Neurologopedyczny%20Transformatio!5e0!3m2!1sru!2spl!4v1787783347117!5m2!1sru!2spl"
                className="w-full h-full rounded-2xl border-0"
                loading="lazy"
              ></iframe>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
};
