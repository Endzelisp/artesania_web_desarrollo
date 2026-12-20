import { WishlistView } from '../../components/WishlistView';
import { getPublishedPieces } from '../../lib/pieces';

export default async function ListaDeDeseosRoutePage() {
  const pieces = await getPublishedPieces();

  return <WishlistView pieces={pieces} />;
}
