import { CollectionSection } from '../components/CollectionSection';
import type { CeramicPiece } from '../types/ceramic';

interface PiezasPageProps {
  onSelectPiece: (piece: CeramicPiece) => void;
}

export function PiezasPage({ onSelectPiece }: PiezasPageProps) {
  return <CollectionSection showFilters isStandalonePage onSelectPiece={onSelectPiece} />;
}
