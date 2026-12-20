import { CollectionSection } from '../components/CollectionSection';
import { HeroSection } from '../components/HeroSection';
import { InquirySection } from '../components/InquirySection';
import { HERO_PIECE_SHORT_ID } from '../data/pieces';
import { getPieceByShortId, getPublishedPieces } from '../lib/pieces';

export default async function HomePage() {
  const [pieces, heroPiece] = await Promise.all([
    getPublishedPieces(),
    getPieceByShortId(HERO_PIECE_SHORT_ID),
  ]);

  return (
    <>
      <HeroSection piece={heroPiece} />
      <CollectionSection pieces={pieces} showFilters={false} />
      <InquirySection />
    </>
  );
}
