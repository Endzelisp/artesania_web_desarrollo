import { Heart } from 'lucide-react';
import { useMemo } from 'react';
import { PieceCard } from '../components/PieceCard';
import { PIECES } from '../data/pieces';
import type { CeramicPiece } from '../types/ceramic';

interface ListaDeDeseosPageProps {
  favoriteIds: ReadonlySet<string>;
  onToggleFavorite: (pieceId: string) => void;
  onSelectPiece: (piece: CeramicPiece) => void;
}

export function ListaDeDeseosPage({
  favoriteIds,
  onToggleFavorite,
  onSelectPiece,
}: ListaDeDeseosPageProps) {
  const savedPieces = useMemo(
    () => PIECES.filter((piece) => favoriteIds.has(piece.id)),
    [favoriteIds]
  );

  const hasSavedPieces = savedPieces.length > 0;

  return (
    <section
      id="lista-de-deseos"
      className="py-12 sm:py-16 min-h-[70vh] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col"
    >
      <div className="max-w-2xl space-y-2 mb-10">
        <span className="text-xs uppercase tracking-[0.16em] text-gres-glaze font-semibold">
          Lista de Deseos
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-gres-ink">
          {hasSavedPieces
            ? 'Aquí están todas las cosas que te han gustado'
            : 'Explora nuestra galería de piezas'}
        </h1>
      </div>

      {hasSavedPieces ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {savedPieces.map((piece) => (
            <PieceCard
              key={piece.id}
              piece={piece}
              isFavorite={favoriteIds.has(piece.id)}
              onToggleFavorite={onToggleFavorite}
              onSelectPiece={onSelectPiece}
            />
          ))}
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-12 sm:py-16 gap-4">
          <div className="w-20 h-20 rounded-full bg-gres-surface border border-gres-border flex items-center justify-center text-gres-heart/75">
            <Heart className="w-10 h-10" strokeWidth={1.5} aria-hidden="true" />
          </div>
          <p className="text-sm sm:text-base text-gres-muted max-w-sm">
            Aún no has guardado nada en tu lista de deseos
          </p>
        </div>
      )}
    </section>
  );
}
