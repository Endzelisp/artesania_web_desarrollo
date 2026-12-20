'use client';

import type { CeramicPiece } from '../types/ceramic';
import { useStorefront } from './StorefrontProvider';

export function PieceInquiryButton({ piece }: { piece: CeramicPiece }) {
  const { inquirePiece } = useStorefront();

  return (
    <button
      type="button"
      onClick={() => inquirePiece(piece)}
      className="w-full sm:w-auto sm:px-8 text-center py-3 px-4 rounded-full bg-gres-glaze text-gres-bg text-sm font-medium hover:bg-gres-glazeDark transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
    >
      Consultar por esta pieza
    </button>
  );
}
