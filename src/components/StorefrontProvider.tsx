'use client';

import { usePathname, useRouter } from 'next/navigation';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { CeramicPiece } from '../types/ceramic';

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

interface StorefrontContextValue {
  favoriteIds: ReadonlySet<string>;
  hasHydratedWishlist: boolean;
  toggleFavorite: (pieceId: string) => void;
  selectedPiece: CeramicPiece | null;
  setSelectedPiece: (piece: CeramicPiece | null) => void;
  inquiryMessage: string;
  setInquiryMessage: (value: string) => void;
  inquirePiece: (piece: CeramicPiece) => void;
  isAdminAuthenticated: boolean;
  loginAdmin: () => void;
  logoutAdmin: () => void;
}

const StorefrontContext = createContext<StorefrontContextValue | null>(null);

export function StorefrontProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const [favoriteIdList, setFavoriteIdList] = useState<string[]>([]);
  const [hasHydratedWishlist, setHasHydratedWishlist] = useState(false);
  const [selectedPiece, setSelectedPiece] = useState<CeramicPiece | null>(null);
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  const favoriteIds = useMemo(() => new Set(favoriteIdList), [favoriteIdList]);

  useEffect(() => {
    setFavoriteIdList(readWishlistFromStorage());
    setHasHydratedWishlist(true);

    const handleStorage = (event: StorageEvent) => {
      if (event.key === WISHLIST_STORAGE_KEY) {
        setFavoriteIdList(readWishlistFromStorage());
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  useEffect(() => {
    if (!hasHydratedWishlist) return;
    writeWishlistToStorage(favoriteIdList);
  }, [favoriteIdList, hasHydratedWishlist]);

  const toggleFavorite = useCallback((pieceId: string) => {
    setFavoriteIdList((prev) =>
      prev.includes(pieceId) ? prev.filter((id) => id !== pieceId) : [...prev, pieceId]
    );
  }, []);

  const inquirePiece = useCallback(
    (piece: CeramicPiece) => {
      setInquiryMessage(`Hola, me interesa consultar por "${piece.title}".`);
      setSelectedPiece(null);

      if (pathname === '/') {
        const prefersReducedMotion =
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.requestAnimationFrame(() => {
          document
            .getElementById('encargos')
            ?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        });
        return;
      }

      router.push('/#encargos');
    },
    [pathname, router]
  );

  const loginAdmin = useCallback(() => {
    setIsAdminAuthenticated(true);
  }, []);

  const logoutAdmin = useCallback(() => {
    setIsAdminAuthenticated(false);
  }, []);

  const value = useMemo<StorefrontContextValue>(
    () => ({
      favoriteIds,
      hasHydratedWishlist,
      toggleFavorite,
      selectedPiece,
      setSelectedPiece,
      inquiryMessage,
      setInquiryMessage,
      inquirePiece,
      isAdminAuthenticated,
      loginAdmin,
      logoutAdmin,
    }),
    [
      favoriteIds,
      hasHydratedWishlist,
      toggleFavorite,
      selectedPiece,
      inquiryMessage,
      inquirePiece,
      isAdminAuthenticated,
      loginAdmin,
      logoutAdmin,
    ]
  );

  return <StorefrontContext.Provider value={value}>{children}</StorefrontContext.Provider>;
}

export function useStorefront(): StorefrontContextValue {
  const context = useContext(StorefrontContext);
  if (!context) {
    throw new Error('useStorefront debe usarse dentro de StorefrontProvider');
  }
  return context;
}
