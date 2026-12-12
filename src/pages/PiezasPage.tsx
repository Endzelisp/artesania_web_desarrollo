import { CollectionSection } from '../components/CollectionSection';
import type { CeramicPiece } from '../types/ceramic';

interface PiezasPageProps {
  onSelectPiece: (piece: CeramicPiece) => void;
  favoriteIds: ReadonlySet<string>;
  onToggleFavorite: (pieceId: string) => void;
}

export function PiezasPage({
  onSelectPiece,
  favoriteIds,
  onToggleFavorite,
}: PiezasPageProps) {
  return (
    <CollectionSection
      showFilters
      isStandalonePage
      onSelectPiece={onSelectPiece}
      favoriteIds={favoriteIds}
      onToggleFavorite={onToggleFavorite}
    />
  );
}
