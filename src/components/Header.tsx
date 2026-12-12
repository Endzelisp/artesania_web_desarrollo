import { LogOut } from 'lucide-react';
import type { MouseEvent } from 'react';
import type { NavRoute } from '../types/ceramic';
import { MobileHeader } from './MobileHeader';

interface HeaderProps {
  currentPath: string;
  onNavigate: (route: NavRoute) => void;
  minimal?: boolean;
  onAdminLogout?: () => void;
}

export function Header({
  currentPath,
  onNavigate,
  minimal = false,
  onAdminLogout,
}: HeaderProps) {
  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, route: NavRoute) => {
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-gres-bg/90 backdrop-blur-md border-b border-gres-border/80">
      <MobileHeader
        currentPath={currentPath}
        onNavigate={onNavigate}
        minimal={minimal}
        onAdminLogout={onAdminLogout}
      />

      <div className="hidden md:flex max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4 flex-wrap items-center justify-between gap-4">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-3 group"
        >
          <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gres-surface border border-gres-border flex items-center justify-center text-gres-glaze group-hover:bg-gres-glaze group-hover:text-gres-bg transition-colors shrink-0">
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
          <div>
            <span className="font-serif text-lg sm:text-xl lg:text-2xl tracking-tight font-normal text-gres-ink block leading-tight">
              Artesanía en Cerámica y Madera
            </span>
            <span className="text-xs text-gres-muted block mt-0.5">
              {minimal ? 'Administración del taller' : 'Piezas hechas a mano con amor'}
            </span>
          </div>
        </a>

        {!minimal && (
          <nav
            aria-label="Navegación principal"
            className="w-full md:w-auto flex items-center justify-between md:justify-start gap-4 md:gap-7 text-sm font-medium text-gres-muted"
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:gap-7">
              <a
                href="/piezas"
                aria-current={currentPath === '/piezas' ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, '/piezas')}
                className={`hover:text-gres-glaze transition-colors py-1 whitespace-nowrap ${
                  currentPath === '/piezas' ? 'text-gres-glaze font-semibold' : ''
                }`}
              >
                Piezas
              </a>
              <a
                href="/nosotros"
                aria-current={currentPath === '/nosotros' ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, '/nosotros')}
                className={`hover:text-gres-glaze transition-colors py-1 whitespace-nowrap ${
                  currentPath === '/nosotros' ? 'text-gres-glaze font-semibold' : ''
                }`}
              >
                Nosotros
              </a>
              <a
                href="/lista-de-deseos"
                aria-current={currentPath === '/lista-de-deseos' ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, '/lista-de-deseos')}
                className={`hover:text-gres-glaze transition-colors py-1 whitespace-nowrap ${
                  currentPath === '/lista-de-deseos' ? 'text-gres-glaze font-semibold' : ''
                }`}
              >
                Lista de Deseos
              </a>
            </div>
            <a
              href="/encuentra-tu-pieza"
              aria-current={currentPath === '/encuentra-tu-pieza' ? 'page' : undefined}
              onClick={(e) => handleLinkClick(e, '/encuentra-tu-pieza')}
              className={`px-4 py-2.5 rounded-full text-gres-bg transition-colors whitespace-nowrap shrink-0 ${
                currentPath === '/encuentra-tu-pieza'
                  ? 'bg-gres-glaze'
                  : 'bg-gres-ink hover:bg-gres-glaze'
              }`}
            >
              Encuentra tu pieza
            </a>
          </nav>
        )}

        {minimal && onAdminLogout && (
          <button
            type="button"
            onClick={onAdminLogout}
            className="ml-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gres-surface border border-gres-border text-xs sm:text-sm font-medium text-gres-ink hover:bg-gres-elevated transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
          >
            <LogOut className="w-4 h-4 text-gres-muted" strokeWidth={1.75} aria-hidden="true" />
            <span>Cerrar sesión</span>
          </button>
        )}
      </div>
    </header>
  );
}
