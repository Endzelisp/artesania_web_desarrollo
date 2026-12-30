import { CollectionSection } from '../components/CollectionSection';
import { HeroSection } from '../components/HeroSection';
import { InquirySection } from '../components/InquirySection';
import { getCatalogPieces } from '../lib/pieces';

export default async function HomePage() {
  const pieces = await getCatalogPieces();

  return (
    <>
      <HeroSection />
      <CollectionSection pieces={pieces} showFilters={false} />
      <InquirySection />
    </>
  );
}
