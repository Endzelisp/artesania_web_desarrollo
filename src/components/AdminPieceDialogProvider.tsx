'use client';

import { Plus, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { activatePiece } from '../app/admin/actions';
import type { CeramicPiece, PieceTag } from '../types/ceramic';
import { PiecePublicationDialog } from './PiecePublicationDialog';
import { PriceUpdateDialog } from './PriceUpdateDialog';
import { QuantityUpdateDialog } from './QuantityUpdateDialog';
import { useSessionExpired } from './SessionExpiredProvider';

interface PieceDialogContextValue {
  openCreate: () => void;
  openEdit: (piece: CeramicPiece) => void;
  openPriceUpdate: (piece: CeramicPiece) => void;
  openQuantityUpdate: (piece: CeramicPiece) => void;
  activate: (id: string) => void;
  activatingId: string | null;
  activateError: string | null;
  dismissActivateError: () => void;
  warning: string | null;
  dismissWarning: () => void;
}

const PieceDialogContext = createContext<PieceDialogContextValue | null>(null);

export function usePieceDialog(): PieceDialogContextValue {
  const context = useContext(PieceDialogContext);
  if (!context) {
    throw new Error('usePieceDialog debe usarse dentro de AdminPieceDialogProvider');
  }
  return context;
}

type Mode = { kind: 'create' } | { kind: 'edit'; piece: CeramicPiece };

export function AdminPieceDialogProvider({
  tags,
  children,
}: {
  tags: PieceTag[];
  children: ReactNode;
}) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [pricePiece, setPricePiece] = useState<CeramicPiece | null>(null);
  const [quantityPiece, setQuantityPiece] = useState<CeramicPiece | null>(null);
  const [activatingId, setActivatingId] = useState<string | null>(null);
  const [activateError, setActivateError] = useState<string | null>(null);
  const activatingRef = useRef(false);

  const openCreate = useCallback(() => setMode({ kind: 'create' }), []);
  const openEdit = useCallback((piece: CeramicPiece) => setMode({ kind: 'edit', piece }), []);
  const openPriceUpdate = useCallback((piece: CeramicPiece) => setPricePiece(piece), []);
  const openQuantityUpdate = useCallback((piece: CeramicPiece) => setQuantityPiece(piece), []);

  const close = useCallback(() => setMode(null), []);
  const closePriceUpdate = useCallback(() => setPricePiece(null), []);
  const closeQuantityUpdate = useCallback(() => setQuantityPiece(null), []);

  const saved = useCallback(
    (warningMessage: string | null) => {
      setWarning(warningMessage);
      router.refresh();
      setMode(null);
    },
    [router]
  );

  const priceSaved = useCallback(() => {
    router.refresh();
    setPricePiece(null);
  }, [router]);

  const quantitySaved = useCallback(
    (warningMessage: string | null) => {
      setWarning(warningMessage);
      router.refresh();
      setQuantityPiece(null);
    },
    [router]
  );

  const { reportSessionExpired } = useSessionExpired();

  const activate = useCallback(
    async (id: string) => {
      if (activatingRef.current) return;
      activatingRef.current = true;
      setActivatingId(id);
      setActivateError(null);
      try {
        const result = await activatePiece(id);
        if (!result.ok) {
          if (result.sessionExpired) {
            reportSessionExpired('Activar la publicación');
            return;
          }
          setActivateError(result.error);
          return;
        }
        router.refresh();
      } catch (error) {
        setActivateError(
          error instanceof Error ? error.message : 'No se pudo activar la pieza.'
        );
      } finally {
        setActivatingId(null);
        activatingRef.current = false;
      }
    },
    [router]
  );

  const dismissWarning = useCallback(() => setWarning(null), []);
  const dismissActivateError = useCallback(() => setActivateError(null), []);

  const value = useMemo<PieceDialogContextValue>(
    () => ({
      openCreate,
      openEdit,
      openPriceUpdate,
      openQuantityUpdate,
      activate,
      activatingId,
      activateError,
      dismissActivateError,
      warning,
      dismissWarning,
    }),
    [
      openCreate,
      openEdit,
      openPriceUpdate,
      openQuantityUpdate,
      activate,
      activatingId,
      activateError,
      dismissActivateError,
      warning,
      dismissWarning,
    ]
  );

  return (
    <PieceDialogContext.Provider value={value}>
      {children}
      {mode && (
        <PiecePublicationDialog
          key={mode.kind === 'edit' ? `edit-${mode.piece.id}` : 'create'}
          tags={tags}
          piece={mode.kind === 'edit' ? mode.piece : null}
          onClose={close}
          onSaved={saved}
        />
      )}
      {pricePiece && (
        <PriceUpdateDialog piece={pricePiece} onClose={closePriceUpdate} onSaved={priceSaved} />
      )}
      {quantityPiece && (
        <QuantityUpdateDialog
          piece={quantityPiece}
          onClose={closeQuantityUpdate}
          onSaved={quantitySaved}
        />
      )}
    </PieceDialogContext.Provider>
  );
}

export function NewPublicationButton() {
  const { openCreate } = usePieceDialog();
  return (
    <button
      type="button"
      onClick={openCreate}
      className="inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded-full bg-gres-glaze text-gres-bg text-sm font-medium hover:bg-gres-glazeDark transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
    >
      <Plus className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
      <span>Nueva Publicación</span>
    </button>
  );
}

export function PieceDialogWarning() {
  const { warning, dismissWarning } = usePieceDialog();
  if (!warning) return null;
  return (
    <div
      role="alert"
      className="flex items-start gap-3 p-3 rounded-2xl bg-gres-heart/10 border border-gres-heart/30 text-sm text-gres-ink"
    >
      <p className="flex-1 min-w-0">{warning}</p>
      <button
        type="button"
        onClick={dismissWarning}
        aria-label="Cerrar aviso"
        className="inline-flex items-center justify-center w-11 h-11 shrink-0 -m-2 rounded-full text-gres-muted hover:text-gres-ink hover:bg-gres-elevated transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
      >
        <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
      </button>
    </div>
  );
}

export function PieceActionError() {
  const { activateError, dismissActivateError } = usePieceDialog();
  if (!activateError) return null;
  return (
    <div
      role="alert"
      className="flex items-start gap-3 p-3 rounded-2xl bg-gres-heart/10 border border-gres-heart/30 text-sm text-gres-heart"
    >
      <p className="flex-1 min-w-0">{activateError}</p>
      <button
        type="button"
        onClick={dismissActivateError}
        aria-label="Cerrar aviso"
        className="inline-flex items-center justify-center w-11 h-11 shrink-0 -m-2 rounded-full text-gres-muted hover:text-gres-ink hover:bg-gres-elevated transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
      >
        <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
      </button>
    </div>
  );
}
