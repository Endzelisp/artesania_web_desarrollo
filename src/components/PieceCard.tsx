'use client';

import { Heart } from 'lucide-react';
import type { CeramicPiece } from '../types/ceramic';
import { PieceCardBody } from './PieceCardBody';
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
    <article className="organic-card bg-gres-bg border border-gres-border overflow-hidden shadow-ceramic hover:shadow-ceramic-hover flex flex-col group">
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
          className={`absolute top-2 right-2 z-10 w-10 h-10 flex items-center justify-center transition-transform duration-200 cursor-pointer hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-heart/60 rounded-full ${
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

      <PieceCardBody piece={piece} onSelectPiece={onSelectPiece} />
    </article>
  );
}
