import { useCallback, useEffect, useMemo, useState } from 'react';
import { CollectionSection } from './components/CollectionSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InquirySection } from './components/InquirySection';
import { PieceModal } from './components/PieceModal';
import { ROUTE_SECTION_MAP } from './data/pieces';
import { AdminPage } from './pages/AdminPage';
import { EncuentraTuPiezaPage } from './pages/EncuentraTuPiezaPage';
import { ListaDeDeseosPage } from './pages/ListaDeDeseosPage';
import { NosotrosPage } from './pages/NosotrosPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PiezasPage } from './pages/PiezasPage';
import type { CeramicPiece, NavRoute } from './types/ceramic';

const STANDALONE_ROUTES = new Set<string>([
  '/piezas',
  '/nosotros',
  '/lista-de-deseos',
  '/encuentra-tu-pieza',
  '/admin',
]);

function normalizePathname(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith('/')) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

function isNavRoute(pathname: string): pathname is NavRoute {
  return pathname in ROUTE_SECTION_MAP;
}

const WISHLIST_STORAGE_KEY = 'artesania_wishlist_ids';

function readWishlistFromStorage(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return Array.from(
      new Set(parsed.filter((item): item is string => typeof item === 'string' && item.length > 0))
    );
  } catch {
    return [];
  }
}

function writeWishlistToStorage(ids: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePathname(window.location.pathname)
  );
  const [selectedPiece, setSelectedPiece] = useState<CeramicPiece | null>(null);
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => readWishlistFromStorage());

  const favoriteIdSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  useEffect(() => {
    writeWishlistToStorage(favoriteIds);
  }, [favoriteIds]);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === WISHLIST_STORAGE_KEY) {
        setFavoriteIds(readWishlistFromStorage());
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const handleToggleFavorite = useCallback((pieceId: string) => {
    setFavoriteIds((prev) =>
      prev.includes(pieceId) ? prev.filter((id) => id !== pieceId) : [...prev, pieceId]
    );
  }, []);

  const scrollToSection = useCallback((sectionId: string, behavior: ScrollBehavior = 'smooth') => {
    window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior });
    });
  }, []);

  const navigate = useCallback(
    (route: NavRoute, updateHistory = true) => {
      const leavingStandalone =
        STANDALONE_ROUTES.has(currentPath) && !STANDALONE_ROUTES.has(route);

      if (updateHistory && normalizePathname(window.location.pathname) !== route) {
        window.history.pushState(null, '', route);
      }

      setCurrentPath(route);

      if (STANDALONE_ROUTES.has(route)) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const sectionId = ROUTE_SECTION_MAP[route];
      if (route === '/') {
        window.scrollTo({ top: 0, behavior: leavingStandalone ? 'auto' : 'smooth' });
      } else {
        scrollToSection(sectionId, leavingStandalone ? 'auto' : 'smooth');
      }
    },
    [currentPath, scrollToSection]
  );

  useEffect(() => {
    const initialPath = normalizePathname(window.location.pathname);
    if (isNavRoute(initialPath) && initialPath !== '/' && !STANDALONE_ROUTES.has(initialPath)) {
      scrollToSection(ROUTE_SECTION_MAP[initialPath], 'auto');
    }

    const handlePopState = () => {
      const nextPath = normalizePathname(window.location.pathname);
      setCurrentPath(nextPath);

      if (nextPath === '/' || STANDALONE_ROUTES.has(nextPath)) {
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
      const leavingStandalone = STANDALONE_ROUTES.has(currentPath);
      setInquiryMessage(`Hola, me interesa consultar por "${piece.title}".`);
      setSelectedPiece(null);

      if (normalizePathname(window.location.pathname) !== '/') {
        window.history.pushState(null, '', '/#encargos');
      }
      setCurrentPath('/');
      scrollToSection('encargos', leavingStandalone ? 'auto' : 'smooth');
    },
    [currentPath, scrollToSection]
  );

  const renderMainContent = () => {
    if (currentPath === '/piezas') {
      return (
        <PiezasPage
          onSelectPiece={setSelectedPiece}
          favoriteIds={favoriteIdSet}
          onToggleFavorite={handleToggleFavorite}
        />
      );
    }

    if (currentPath === '/nosotros') {
      return <NosotrosPage />;
    }

    if (currentPath === '/lista-de-deseos') {
      return (
        <ListaDeDeseosPage
          favoriteIds={favoriteIdSet}
          onToggleFavorite={handleToggleFavorite}
          onSelectPiece={setSelectedPiece}
        />
      );
    }

    if (currentPath === '/encuentra-tu-pieza') {
      return <EncuentraTuPiezaPage />;
    }

    if (currentPath === '/admin') {
      return (
        <AdminPage
          isAuthenticated={isAdminAuthenticated}
          onLoginSuccess={() => setIsAdminAuthenticated(true)}
        />
      );
    }

    if (currentPath === '/') {
      return (
        <>
          <HeroSection />
          <CollectionSection
            showFilters={false}
            onSelectPiece={setSelectedPiece}
            favoriteIds={favoriteIdSet}
            onToggleFavorite={handleToggleFavorite}
          />
          <InquirySection message={inquiryMessage} onMessageChange={setInquiryMessage} />
        </>
      );
    }

    return <NotFoundPage onGoHome={() => navigate('/')} />;
  };

  const isAdminRoute = currentPath === '/admin';

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        currentPath={currentPath}
        onNavigate={(route) => navigate(route)}
        minimal={isAdminRoute}
        onAdminLogout={
          isAdminRoute && isAdminAuthenticated ? () => setIsAdminAuthenticated(false) : undefined
        }
      />

      <main id="inicio" className="flex-1">
        {renderMainContent()}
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
