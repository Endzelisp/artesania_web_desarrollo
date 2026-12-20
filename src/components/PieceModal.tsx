'use client';

import { X } from 'lucide-react';
import { useCallback, useEffect, useRef } from 'react';
import { PieceMediaCarousel } from './PieceMediaCarousel';
import { useStorefront } from './StorefrontProvider';

export function PieceModal() {
  const { selectedPiece: piece, setSelectedPiece, inquirePiece: onInquire } = useStorefront();
  const dialogRef = useRef<HTMLDivElement>(null);

  const onClose = useCallback(() => {
    setSelectedPiece(null);
  }, [setSelectedPiece]);

  useEffect(() => {
    if (!piece) return;

    const activeElement = document.activeElement;
    const previouslyFocused = activeElement instanceof HTMLElement ? activeElement : null;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusables = dialog.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [piece, onClose]);

  const isOpen = piece !== null;

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      className={`fixed inset-0 z-50 bg-gres-ink/50 backdrop-blur-xs flex items-center justify-center p-4 transition-all duration-200 outline-none ${
        isOpen
          ? 'opacity-100 visible pointer-events-auto'
          : 'opacity-0 invisible pointer-events-none'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={piece ? 'modalTitle' : undefined}
      aria-hidden={!isOpen}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      {piece && (
        <div className="bg-gres-bg border border-gres-border rounded-[1.75rem] max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-7 shadow-ceramic-hover relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle"
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-gres-surface border border-gres-border text-gres-ink flex items-center justify-center hover:bg-gres-elevated transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
          >
            <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <div className="space-y-4">
            <h3 id="modalTitle" className="font-serif text-2xl sm:text-3xl text-gres-ink pr-8">
              {piece.title}
            </h3>

            <PieceMediaCarousel key={piece.id} piece={piece} variant="modal" />

            {piece.description && (
              <p className="text-sm text-gres-ink leading-relaxed">{piece.description}</p>
            )}
            {piece.dimensions && (
              <p className="text-sm text-gres-muted">Medidas aproximadas: {piece.dimensions}</p>
            )}

            <div className="pt-3 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onInquire(piece)}
                className="flex-1 text-center py-3 px-4 rounded-full bg-gres-glaze text-gres-bg text-sm font-medium hover:bg-gres-glazeDark transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
              >
                Consultar por esta pieza
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
