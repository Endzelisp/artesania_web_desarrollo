'use client';

import { ImageOff } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { PIECES } from '../data/pieces';

const HERO_PIECE = PIECES.find((piece) => piece.id === 'pincho_01');
const HERO_IMAGE_URL = HERO_PIECE?.images[0] ?? '';

export function HeroSection() {
  const [hasImageError, setHasImageError] = useState(false);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Columna Narrativa */}
        <div className="lg:col-span-6 space-y-6">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-normal tracking-tight text-gres-ink leading-[1.12]">
            Gres vivo, esmaltes de{' '}
            <span className="italic text-gres-glaze">alta temperatura</span> y la huella de cada
            día.
          </h1>

          <p className="text-base sm:text-lg text-gres-muted leading-relaxed max-w-xl">
            Cada taza, florero y pequeña escultura nace directamente de las manos y herramientas
            manuales—nunca de un molde en serie. Piezas vitrificadas a más de 1.240 °C donde el
            mineral, el fuego y lo cotidiano se encuentran.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#coleccion"
              className="px-6 py-3.5 rounded-full bg-gres-glaze text-gres-bg font-medium text-sm hover:bg-gres-glazeDark transition-colors shadow-ceramic"
            >
              Explorar piezas recientes
            </a>
            <Link
              href="/nosotros"
              className="px-6 py-3.5 rounded-full bg-gres-surface border border-gres-border text-gres-ink font-medium text-sm hover:bg-gres-elevated transition-colors"
            >
              Conocer el proceso
            </Link>
          </div>
        </div>

        {/* Columna Visual */}
        <div className="lg:col-span-6">
          <div className="relative bg-gres-surface border border-gres-border rounded-[1.75rem] p-5 sm:p-8 shadow-ceramic">
            <div className="aspect-[4/3] w-full rounded-2xl bg-gradient-to-b from-[#EFE7DA] to-[#E2D6C3] border border-gres-border/70 relative overflow-hidden flex items-center justify-center">
              {HERO_IMAGE_URL && !hasImageError ? (
                <img
                  src={HERO_IMAGE_URL}
                  alt={HERO_PIECE?.title ?? 'Pinchos para macetas en gres'}
                  loading="eager"
                  referrerPolicy="no-referrer"
                  onError={() => setHasImageError(true)}
                  className="w-full h-full object-cover select-none"
                />
              ) : (
                <div className="flex flex-col items-center justify-center gap-2 p-6 text-center text-gres-muted">
                  <ImageOff className="w-7 h-7 opacity-60" strokeWidth={1.5} aria-hidden="true" />
                  <span className="font-serif text-base text-gres-ink">
                    {HERO_PIECE?.title ?? 'Pinchos para macetas'}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
