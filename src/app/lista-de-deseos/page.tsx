import { WishlistView } from '../../components/WishlistView';
import { getWishlistPieces } from '../../lib/pieces';

export default async function ListaDeDeseosRoutePage() {
  const pieces = await getWishlistPieces();

  return <WishlistView pieces={pieces} />;
}
