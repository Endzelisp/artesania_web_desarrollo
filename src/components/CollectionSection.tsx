import { Heart } from 'lucide-react';
import { useMemo, useState } from 'react';
import { FILTER_OPTIONS, PIECES } from '../data/pieces';
import type { CeramicPiece, PieceFilter } from '../types/ceramic';
import { PieceMediaCarousel } from './PieceMediaCarousel';

interface CollectionSectionProps {
  onSelectPiece: (piece: CeramicPiece) => void;
  favoriteIds: ReadonlySet<string>;
  onToggleFavorite: (pieceId: string) => void;
  showFilters?: boolean;
  isStandalonePage?: boolean;
}

export function CollectionSection({
  onSelectPiece,
  favoriteIds,
  onToggleFavorite,
  showFilters = false,
  isStandalonePage = false,
}: CollectionSectionProps) {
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
          {filteredPieces.map((piece) => {
            const isFavorite = favoriteIds.has(piece.id);
            return (
              <article
                key={piece.id}
                className="organic-card bg-gres-bg border border-gres-border overflow-hidden shadow-ceramic hover:shadow-ceramic-hover flex flex-col justify-between group"
              >
                <div>
                  <div className="relative">
                    <PieceMediaCarousel piece={piece} />
                    <button
                      type="button"
                      aria-pressed={isFavorite}
                      aria-label={
                        isFavorite
                          ? `Quitar ${piece.title} de favoritos`
                          : `Guardar ${piece.title} en favoritos`
                      }
                      title={isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}
                      onClick={(event) => {
                        event.stopPropagation();
                        onToggleFavorite(piece.id);
                      }}
                      className={`absolute top-2 right-2 z-10 w-10 h-10 flex items-center justify-center transition-transform duration-200 cursor-pointer hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-heart/60 rounded-full ${
                        isFavorite
                          ? 'text-gres-heart'
                          : 'text-gres-bg/95 hover:text-gres-heart'
                      }`}
                    >
                      <Heart
                        className="w-6 h-6 drop-shadow-[0_1px_3px_rgba(36,33,30,0.55)]"
                        strokeWidth={1.9}
                        fill={isFavorite ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <div className="p-5 sm:p-6 space-y-2">
                    <span className="text-[11px] uppercase tracking-[0.14em] text-gres-glaze font-semibold">
                      {piece.categoryLabel}
                    </span>
                    <h3 className="font-serif text-xl text-gres-ink group-hover:text-gres-glaze organic-card-title">
                      {piece.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gres-muted line-clamp-2">{piece.glaze}</p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-2 flex items-center justify-between border-t border-gres-border/50">
                  <span className="text-xs text-gres-muted">{piece.dimensions}</span>
                  <button
                    type="button"
                    onClick={() => onSelectPiece(piece)}
                    className="text-xs font-semibold text-gres-ink hover:text-gres-glaze py-1.5 px-3 rounded-full bg-gres-surface border border-gres-border transition-colors cursor-pointer"
                  >
                    Ver ficha
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
