import { CollectionSection } from '../components/CollectionSection';
import { HeroSection } from '../components/HeroSection';
import { InquirySection } from '../components/InquirySection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CollectionSection showFilters={false} />
      <InquirySection />
    </>
  );
}
