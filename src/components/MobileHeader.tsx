import { LogOut, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import type { NavRoute } from '../types/ceramic';

interface MobileHeaderProps {
  currentPath: string;
  onNavigate: (route: NavRoute) => void;
  minimal?: boolean;
  onAdminLogout?: () => void;
}

const SCROLL_ENTER_PX = 36;
const SCROLL_EXIT_PX = 10;

export function MobileHeader({
  currentPath,
  onNavigate,
  minimal = false,
  onAdminLogout,
}: MobileHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setIsScrolled((prev) => {
        if (!prev && y > SCROLL_ENTER_PX) return true;
        if (prev && y < SCROLL_EXIT_PX) return false;
        return prev;
      });
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [currentPath, minimal]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isMenuOpen]);

  const handleRouteClick = (event: MouseEvent<HTMLAnchorElement>, route: NavRoute) => {
    event.preventDefault();
    setIsMenuOpen(false);
    onNavigate(route);
  };

  return (
    <div ref={rootRef} className="md:hidden relative">
      <div
        className={`px-4 flex items-center justify-between gap-3 transition-[padding] duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] motion-reduce:transition-none ${
          isScrolled ? 'py-2' : 'py-3'
        }`}
      >
        <a
          href="/"
          onClick={(e) => handleRouteClick(e, '/')}
          className={`flex items-center min-w-0 group transition-[gap] duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] motion-reduce:transition-none ${
            isScrolled ? 'gap-0' : 'gap-3'
          }`}
          aria-label="Artesanía en Cerámica y Madera — Inicio"
        >
          <span className="w-9 h-9 rounded-full bg-gres-surface border border-gres-border flex items-center justify-center text-gres-glaze group-hover:bg-gres-glaze group-hover:text-gres-bg transition-colors shrink-0">
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              aria-hidden="true"
            >
              <path
                d="M7 18c-1.5-2.5-1.5-6.5 0-9.5C8.2 6.2 10 5 12 5s3.8 1.2 5 3.5c1.5 3 1.5 7 0 9.5"
                strokeLinecap="round"
              />
              <path d="M6.5 18.5h11" strokeLinecap="round" />
              <circle cx="12" cy="11.5" r="1.2" fill="currentColor" stroke="none" />
            </svg>
          </span>

          <div
            aria-hidden={isScrolled}
            className={`min-w-0 overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] motion-reduce:transition-none ${
              isScrolled
                ? 'max-w-0 max-h-0 opacity-0 -translate-x-2 pointer-events-none'
                : 'max-w-[260px] max-h-20 opacity-100 translate-x-0'
            }`}
          >
            <span className="font-serif text-[17px] tracking-tight font-normal text-gres-ink block leading-tight">
              Artesanía en Cerámica y Madera
            </span>
            <span className="text-xs text-gres-muted block mt-0.5 truncate">
              {minimal ? 'Administración del taller' : 'Piezas hechas a mano con amor'}
            </span>
          </div>
        </a>

        {!minimal && (
          <button
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={isMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="min-w-[44px] min-h-[44px] rounded-full bg-gres-surface/80 border border-gres-border text-gres-ink hover:text-gres-glaze hover:bg-gres-elevated flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
          >
            {isMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        )}

        {minimal && onAdminLogout && (
          <button
            type="button"
            onClick={onAdminLogout}
            className="inline-flex items-center gap-2 px-3.5 min-h-[44px] rounded-full bg-gres-surface border border-gres-border text-xs font-medium text-gres-ink hover:bg-gres-elevated transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
          >
            <LogOut className="w-4 h-4 text-gres-muted" strokeWidth={1.75} aria-hidden="true" />
            <span>Cerrar sesión</span>
          </button>
        )}
      </div>

      {!minimal && isMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Navegación móvil"
          className="absolute left-0 right-0 top-full bg-gres-bg/98 backdrop-blur-md border-t border-b border-gres-border shadow-ceramic"
        >
          <div className="px-4 py-4 flex flex-col gap-2.5">
            <a
              href="/piezas"
              aria-current={currentPath === '/piezas' ? 'page' : undefined}
              onClick={(e) => handleRouteClick(e, '/piezas')}
              className={`min-h-[44px] px-4 rounded-xl flex items-center text-sm font-medium transition-colors ${
                currentPath === '/piezas'
                  ? 'bg-gres-surface text-gres-glaze font-semibold'
                  : 'text-gres-ink hover:bg-gres-surface/70 hover:text-gres-glaze'
              }`}
            >
              Piezas
            </a>
            <a
              href="/nosotros"
              aria-current={currentPath === '/nosotros' ? 'page' : undefined}
              onClick={(e) => handleRouteClick(e, '/nosotros')}
              className={`min-h-[44px] px-4 rounded-xl flex items-center text-sm font-medium transition-colors ${
                currentPath === '/nosotros'
                  ? 'bg-gres-surface text-gres-glaze font-semibold'
                  : 'text-gres-ink hover:bg-gres-surface/70 hover:text-gres-glaze'
              }`}
            >
              Nosotros
            </a>
            <a
              href="/lista-de-deseos"
              aria-current={currentPath === '/lista-de-deseos' ? 'page' : undefined}
              onClick={(e) => handleRouteClick(e, '/lista-de-deseos')}
              className={`min-h-[44px] px-4 rounded-xl flex items-center text-sm font-medium transition-colors ${
                currentPath === '/lista-de-deseos'
                  ? 'bg-gres-surface text-gres-glaze font-semibold'
                  : 'text-gres-ink hover:bg-gres-surface/70 hover:text-gres-glaze'
              }`}
            >
              Lista de Deseos
            </a>
            <a
              href="/encuentra-tu-pieza"
              aria-current={currentPath === '/encuentra-tu-pieza' ? 'page' : undefined}
              onClick={(e) => handleRouteClick(e, '/encuentra-tu-pieza')}
              className={`min-h-[44px] px-4 rounded-full flex items-center justify-center text-sm font-medium text-gres-bg transition-colors ${
                currentPath === '/encuentra-tu-pieza'
                  ? 'bg-gres-glaze'
                  : 'bg-gres-ink hover:bg-gres-glaze'
              }`}
            >
              Encuentra tu pieza
            </a>
          </div>
        </nav>
      )}
    </div>
  );
}
