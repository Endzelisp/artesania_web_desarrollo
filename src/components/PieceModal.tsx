import { useEffect } from 'react';
import type { CeramicPiece } from '../types/ceramic';
import { PieceArtwork } from './PieceArtwork';

interface PieceModalProps {
  piece: CeramicPiece | null;
  onClose: () => void;
  onInquire: (piece: CeramicPiece) => void;
}

export function PieceModal({ piece, onClose, onInquire }: PieceModalProps) {
  useEffect(() => {
    if (!piece) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [piece, onClose]);

  const isOpen = piece !== null;

  return (
    <div
      className={`fixed inset-0 z-50 bg-gres-ink/50 backdrop-blur-xs flex items-center justify-center p-4 transition-all duration-200 ${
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
        <div className="bg-gres-bg border border-gres-border rounded-[1.75rem] max-w-lg w-full p-6 sm:p-7 shadow-ceramic-hover relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle"
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-gres-surface border border-gres-border text-gres-ink flex items-center justify-center hover:bg-gres-elevated transition-colors cursor-pointer"
          >
            ✕
          </button>

          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gres-surface border border-gres-border text-xs text-gres-muted">
              <span className={`w-2 h-2 rounded-full ${piece.accentBgClass}`} />
              <span>{piece.categoryLabel}</span>
            </div>

            <h3 id="modalTitle" className="font-serif text-2xl sm:text-3xl text-gres-ink pr-8">
              {piece.title}
            </h3>

            <div className="h-44 rounded-2xl bg-gradient-to-b from-[#EFE7DA] to-[#E5D9C5] border border-gres-border p-4">
              <PieceArtwork type={piece.illustrationType} title={piece.title} />
            </div>

            <dl className="space-y-2.5 text-sm pt-1">
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1 pb-2 border-b border-gres-border/70">
                <dt className="text-gres-muted">Esmalte &amp; materia</dt>
                <dd className="font-medium text-gres-ink sm:text-right">{piece.glaze}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1 pb-2 border-b border-gres-border/70">
                <dt className="text-gres-muted">Medidas aproximadas</dt>
                <dd className="font-medium text-gres-ink sm:text-right">{piece.dimensions}</dd>
              </div>
              <div className="pt-1">
                <dt className="text-gres-muted mb-1">Proceso manual</dt>
                <dd className="text-gres-ink leading-relaxed">{piece.technique}</dd>
              </div>
            </dl>

            <div className="pt-3 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onInquire(piece)}
                className="flex-1 text-center py-3 px-4 rounded-full bg-gres-glaze text-gres-bg text-sm font-medium hover:bg-gres-glazeDark transition-colors cursor-pointer"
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
