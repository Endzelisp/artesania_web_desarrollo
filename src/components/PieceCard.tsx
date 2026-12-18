'use client';

import { Heart } from 'lucide-react';
import type { CeramicPiece } from '../types/ceramic';
import { PieceMediaCarousel } from './PieceMediaCarousel';

interface PieceCardProps {
  piece: CeramicPiece;
  isFavorite: boolean;
  onToggleFavorite: (pieceId: string) => void;
  onSelectPiece: (piece: CeramicPiece) => void;
}

export function PieceCard({
  piece,
  isFavorite,
  onToggleFavorite,
  onSelectPiece,
}: PieceCardProps) {
  return (
    <article className="organic-card group flex flex-col p-2.5">
      <div className="relative">
        <PieceMediaCarousel key={piece.id} piece={piece} />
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
          className={`piece-fav absolute top-2 right-2 z-10 w-10 h-10 flex items-center justify-center cursor-pointer hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-heart/60 rounded-full ${
            isFavorite ? 'text-gres-heart' : 'text-gres-bg/95 hover:text-gres-heart'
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

      <div className="px-1.5 pb-1.5 pt-3 flex-1 flex flex-col gap-1.5">
        <span className="text-[11px] uppercase tracking-[0.14em] text-gres-glaze font-semibold">
          {piece.categoryLabel}
        </span>
        <h3 className="font-serif text-xl text-gres-ink group-hover:text-gres-glaze organic-card-title">
          {piece.title}
        </h3>
        <p className="text-xs sm:text-sm text-gres-muted line-clamp-1">{piece.glaze}</p>

        <div className="mt-auto pt-3 flex items-center justify-between gap-3">
          <p className="text-sm sm:text-base font-semibold text-gres-ink tabular-nums">
            {piece.price.toFixed(2)} USD
          </p>
          <button
            type="button"
            onClick={() => onSelectPiece(piece)}
            className="text-xs font-semibold text-gres-ink hover:text-gres-glaze py-1.5 px-3 rounded-full bg-gres-surface border border-gres-border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
          >
            Ver ficha
          </button>
        </div>
      </div>
    </article>
  );
}
