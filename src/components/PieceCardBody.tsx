'use client';

import type { CeramicPiece } from '../types/ceramic';

interface PieceCardBodyProps {
  piece: CeramicPiece;
  onSelectPiece: (piece: CeramicPiece) => void;
}

export function PieceCardBody({ piece, onSelectPiece }: PieceCardBodyProps) {
  return (
    <div className="p-5 sm:p-6 flex-1 piece-card-body">
      <h3 className="piece-card-title font-serif text-xl text-gres-ink group-hover:text-gres-glaze organic-card-title">
        {piece.title}
      </h3>
      <span className="piece-card-category text-[11px] uppercase tracking-[0.14em] text-gres-glaze font-semibold">
        {piece.categoryLabel}
      </span>
      <p className="piece-card-glaze text-xs sm:text-sm text-gres-muted line-clamp-2">
        {piece.glaze}
      </p>
      <p className="piece-card-price text-sm sm:text-base font-semibold text-gres-ink tabular-nums">
        {piece.price} USD
      </p>

      <button
        type="button"
        onClick={() => onSelectPiece(piece)}
        className="piece-card-action text-xs font-semibold text-gres-ink hover:text-gres-glaze py-1.5 px-3 rounded-full bg-gres-surface border border-gres-border transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        Ver ficha
      </button>
    </div>
  );
}
