import { useCallback, useEffect, useState } from 'react';
import { CollectionSection } from './components/CollectionSection';
import { CraftSection } from './components/CraftSection';
import { Footer } from './components/Footer';
import { GlazesSection } from './components/GlazesSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InquirySection } from './components/InquirySection';
import { PieceModal } from './components/PieceModal';
import { ROUTE_SECTION_MAP } from './data/pieces';
import { PiezasPage } from './pages/PiezasPage';
import type { CeramicPiece, NavRoute } from './types/ceramic';

function normalizePathname(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith('/')) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

function isNavRoute(pathname: string): pathname is NavRoute {
  return pathname in ROUTE_SECTION_MAP;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePathname(window.location.pathname)
  );
  const [selectedPiece, setSelectedPiece] = useState<CeramicPiece | null>(null);
  const [inquiryMessage, setInquiryMessage] = useState('');

  const isPiezasRoute = currentPath === '/piezas';

  const scrollToSection = useCallback((sectionId: string, behavior: ScrollBehavior = 'smooth') => {
    window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior });
    });
  }, []);

  const navigate = useCallback(
    (route: NavRoute, updateHistory = true) => {
      const leavingPiezas = currentPath === '/piezas' && route !== '/piezas';

      if (updateHistory && normalizePathname(window.location.pathname) !== route) {
        window.history.pushState(null, '', route);
      }

      setCurrentPath(route);

      if (route === '/piezas') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const sectionId = ROUTE_SECTION_MAP[route];
      if (route === '/') {
        window.scrollTo({ top: 0, behavior: leavingPiezas ? 'auto' : 'smooth' });
      } else {
        scrollToSection(sectionId, leavingPiezas ? 'auto' : 'smooth');
      }
    },
    [currentPath, scrollToSection]
  );

  useEffect(() => {
    const initialPath = normalizePathname(window.location.pathname);
    if (isNavRoute(initialPath) && initialPath !== '/' && initialPath !== '/piezas') {
      scrollToSection(ROUTE_SECTION_MAP[initialPath], 'auto');
    }

    const handlePopState = () => {
      const nextPath = normalizePathname(window.location.pathname);
      setCurrentPath(nextPath);

      if (nextPath === '/piezas' || nextPath === '/') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (isNavRoute(nextPath)) {
        scrollToSection(ROUTE_SECTION_MAP[nextPath], 'auto');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [scrollToSection]);

  const handleInquirePiece = useCallback(
    (piece: CeramicPiece) => {
      setInquiryMessage(`Hola, me interesa consultar por "${piece.title}".`);
      setSelectedPiece(null);
      navigate('/regalo-sorpresa');
    },
    [navigate]
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentPath={currentPath} onNavigate={(route) => navigate(route)} />

      <main id="inicio" className="flex-1">
        {isPiezasRoute ? (
          <PiezasPage onSelectPiece={setSelectedPiece} />
        ) : (
          <>
            <HeroSection />
            <CollectionSection showFilters={false} onSelectPiece={setSelectedPiece} />
            <CraftSection />
            <GlazesSection />
            <InquirySection message={inquiryMessage} onMessageChange={setInquiryMessage} />
          </>
        )}
      </main>

      <Footer />

      <PieceModal
        piece={selectedPiece}
        onClose={() => setSelectedPiece(null)}
        onInquire={handleInquirePiece}
      />
    </div>
  );
}
