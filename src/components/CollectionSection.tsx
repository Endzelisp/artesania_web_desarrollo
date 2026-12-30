'use client';

import Link from 'next/link';
import {
  ALL_PIECES_FILTER,
  buildPiezasHref,
  type PieceFilterOption,
} from '../lib/piece-filter';
import type { CeramicPiece } from '../types/ceramic';
import { PieceCard } from './PieceCard';
import { useStorefront } from './StorefrontProvider';

interface CollectionSectionProps {
  pieces: CeramicPiece[];
  activeFilter?: string;
  filterOptions?: PieceFilterOption[];
  showFilters?: boolean;
  isStandalonePage?: boolean;
}

export function CollectionSection({
  pieces,
  activeFilter = ALL_PIECES_FILTER,
  filterOptions = [],
  showFilters = false,
  isStandalonePage = false,
}: CollectionSectionProps) {
  const { favoriteIds, toggleFavorite: onToggleFavorite } = useStorefront();

  return (
    <section
      id="coleccion"
      className={
        isStandalonePage
          ? 'py-12 sm:py-16 min-h-[70vh]'
          : 'py-16 sm:py-24 border-t border-gres-border bg-gres-surface/55'
      }
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado + Filtros */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl space-y-2">
            <span className="text-xs uppercase tracking-[0.16em] text-gres-glaze font-semibold">
              Catálogo de Taller
            </span>
            {isStandalonePage ? (
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-gres-ink">
                Piezas del taller
              </h1>
            ) : (
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-gres-ink">
                Dos mundos, una misma materia
              </h2>
            )}
            <p className="text-sm sm:text-base text-gres-muted">
              Desde vasijas botánicas silenciosas hasta tazas y figuras con gestos afectivos. Haz
              clic en cualquier pieza para ver su ficha técnica y esmalte.
            </p>
          </div>

          {showFilters && (
            <nav className="flex flex-wrap gap-2" aria-label="Filtrar piezas por colección">
              {filterOptions.map((option) => {
                const isActive = activeFilter === option.value;
                return (
                  <Link
                    key={option.value}
                    href={buildPiezasHref(option.value)}
                    replace
                    scroll={false}
                    aria-current={isActive ? 'true' : undefined}
                    className={
                      isActive
                        ? 'px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-gres-ink text-gres-bg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50'
                        : 'px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-gres-bg border border-gres-border text-gres-muted hover:text-gres-ink transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50'
                    }
                  >
                    {option.label}
                  </Link>
                );
              })}
            </nav>
          )}
        </div>

        {/* Grid de Piezas */}
        {pieces.length === 0 ? (
          <p className="max-w-xl text-sm sm:text-base text-gres-muted leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {pieces.map((piece) => (
              <PieceCard
                key={piece.id}
                piece={piece}
                isFavorite={favoriteIds.has(piece.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
