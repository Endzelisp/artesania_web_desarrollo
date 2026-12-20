'use client';

import Link from 'next/link';
import { ArrowUpRight, Heart } from 'lucide-react';
import { buildPieceHref } from '../lib/piece-url';
import type { CeramicPiece } from '../types/ceramic';
import { PieceMediaCarousel } from './PieceMediaCarousel';

// TODO: remove when piece.dimensions comes from the database. Shown only in development
// to preview the layout.
const DEV_PLACEHOLDER_DIMENSIONS = '10 cm × 10 cm';

interface PieceCardProps {
  piece: CeramicPiece;
  isFavorite: boolean;
  onToggleFavorite: (pieceId: string) => void;
}

export function PieceCard({ piece, isFavorite, onToggleFavorite }: PieceCardProps) {
  const href = buildPieceHref(piece);
  const dimensions =
    piece.dimensions ?? (process.env.NODE_ENV === 'development' ? DEV_PLACEHOLDER_DIMENSIONS : null);

  return (
    <article className="organic-card flex flex-col p-1.5">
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
        <h3 className="font-serif text-xl text-gres-ink leading-snug">
          <Link
            href={href}
            className="organic-card-title flex items-start gap-2 py-1 -my-1 rounded-sm hover:text-gres-glaze focus-visible:outline-none focus-visible:text-gres-glaze focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
          >
            <span className="min-w-0 line-clamp-2">{piece.title}</span>
            <ArrowUpRight
              className="w-4 h-4 mt-1.5 shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </Link>
        </h3>
        {piece.description && (
          <p className="text-xs sm:text-sm text-gres-muted line-clamp-2">{piece.description}</p>
        )}
        {dimensions && <p className="text-xs text-gres-muted">{dimensions}</p>}

        <p className="mt-auto pt-2 text-sm sm:text-base font-semibold text-gres-ink tabular-nums">
          {piece.price.toFixed(2)} USD
        </p>
      </div>
    </article>
  );
}
