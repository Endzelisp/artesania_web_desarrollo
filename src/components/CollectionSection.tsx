'use client';

import { useMemo, useState } from 'react';
import { FILTER_OPTIONS, PIECES } from '../data/pieces';
import type { CeramicPiece, PieceFilter } from '../types/ceramic';
import { PieceCard } from './PieceCard';
import { useStorefront } from './StorefrontProvider';

interface CollectionSectionProps {
  onSelectPiece?: (piece: CeramicPiece) => void;
  favoriteIds?: ReadonlySet<string>;
  onToggleFavorite?: (pieceId: string) => void;
  showFilters?: boolean;
  isStandalonePage?: boolean;
}

export function CollectionSection({
  onSelectPiece: onSelectPieceProp,
  favoriteIds: favoriteIdsProp,
  onToggleFavorite: onToggleFavoriteProp,
  showFilters = false,
  isStandalonePage = false,
}: CollectionSectionProps) {
  const storefront = useStorefront();
  const onSelectPiece = onSelectPieceProp ?? storefront.setSelectedPiece;
  const favoriteIds = favoriteIdsProp ?? storefront.favoriteIds;
  const onToggleFavorite = onToggleFavoriteProp ?? storefront.toggleFavorite;

  const [activeFilter, setActiveFilter] = useState<PieceFilter>('all');

  const filteredPieces = useMemo(() => {
    if (!showFilters || activeFilter === 'all') {
      return PIECES;
    }
    return PIECES.filter((piece) => piece.category === activeFilter);
  }, [activeFilter, showFilters]);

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
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filtrar piezas por colección"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(option.value)}
                    className={
                      isActive
                        ? 'px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-gres-ink text-gres-bg transition-colors cursor-pointer'
                        : 'px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-gres-bg border border-gres-border text-gres-muted hover:text-gres-ink transition-colors cursor-pointer'
                    }
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Grid de Piezas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredPieces.map((piece) => (
            <PieceCard
              key={piece.id}
              piece={piece}
              isFavorite={favoriteIds.has(piece.id)}
              onToggleFavorite={onToggleFavorite}
              onSelectPiece={onSelectPiece}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
