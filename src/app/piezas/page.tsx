import { CollectionSection } from '../../components/CollectionSection';
import { getPublishedPieces } from '../../lib/pieces';

export default async function PiezasRoutePage() {
  const pieces = await getPublishedPieces();

  return <CollectionSection pieces={pieces} showFilters isStandalonePage />;
}
