'use client';

import { Loader2, Trash2, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type SyntheticEvent,
} from 'react';
import { deletePieces } from '../app/admin/actions';
import { useSessionExpired } from './SessionExpiredProvider';

interface AdminDeleteContextValue {
  selectedIds: ReadonlySet<string>;
  toggleSelected: (pieceId: string) => void;
  selectedCount: number;
  requestDelete: (ids: string[], label: string) => void;
  warning: string | null;
  dismissWarning: () => void;
}

const AdminDeleteContext = createContext<AdminDeleteContextValue | null>(null);

export function useAdminDelete(): AdminDeleteContextValue {
  const context = useContext(AdminDeleteContext);
  if (!context) {
    throw new Error('useAdminDelete debe usarse dentro de AdminDeleteProvider');
  }
  return context;
}

interface PendingDelete {
  ids: string[];
  label: string;
}

export function AdminDeleteProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [pending, setPending] = useState<PendingDelete | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);

  const toggleSelected = useCallback((pieceId: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(pieceId)) next.delete(pieceId);
      else next.add(pieceId);
      return next;
    });
  }, []);

  const requestDelete = useCallback((ids: string[], label: string) => {
    if (ids.length === 0) return;
    setPending({ ids, label });
    setError(null);
  }, []);

  const dismissWarning = useCallback(() => setWarning(null), []);

  useEffect(() => {
    if (pending && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [pending]);

  const closeDialog = useCallback(() => {
    dialogRef.current?.close();
    setPending(null);
    setError(null);
  }, []);

  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    if (deleting) return;
    closeDialog();
  };

  const { reportSessionExpired } = useSessionExpired();

  const confirmDelete = async () => {
    if (!pending || deleting) return;
    setDeleting(true);
    setError(null);
    try {
      const result = await deletePieces(pending.ids);
      if (!result.ok) {
        if (result.sessionExpired) {
          reportSessionExpired(
            pending.ids.length === 1 ? 'Eliminar la pieza' : 'Eliminar las piezas'
          );
          return;
        }
        setError(result.error);
        return;
      }
      const deleted = new Set(pending.ids);
      setSelectedIds((prev) => new Set([...prev].filter((id) => !deleted.has(id))));
      setWarning(result.warning);
      closeDialog();
      router.refresh();
    } catch (error) {
      setError(error instanceof Error ? error.message : 'No se pudieron eliminar las piezas.');
    } finally {
      setDeleting(false);
    }
  };

  const value = useMemo<AdminDeleteContextValue>(
    () => ({
      selectedIds,
      toggleSelected,
      selectedCount: selectedIds.size,
      requestDelete,
      warning,
      dismissWarning,
    }),
    [selectedIds, toggleSelected, requestDelete, warning, dismissWarning]
  );

  return (
    <>
      <AdminDeleteContext.Provider value={value}>{children}</AdminDeleteContext.Provider>

      <dialog
        ref={dialogRef}
        onCancel={handleCancel}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="w-[calc(100vw-2rem)] max-w-[24rem] p-0 border border-gres-border bg-gres-bg text-gres-ink rounded-2xl shadow-ceramic [&::backdrop]:bg-gres-ink/40 [&::backdrop]:backdrop-blur-xs"
      >
        {pending && (
          <div className="p-6 flex flex-col gap-4">
            <h2 id={titleId} className="font-serif text-xl font-normal text-gres-ink">
              ¿Eliminar {pending.label}?
            </h2>
            <p id={descriptionId} className="text-sm text-gres-muted">
              Esta acción no se puede deshacer.
            </p>
            {error && (
              <p
                role="alert"
                className="p-3 rounded-xl bg-gres-heart/10 border border-gres-heart/30 text-sm text-gres-heart"
              >
                {error}
              </p>
            )}
            {deleting && (
              <p
                role="status"
                aria-live="polite"
                className="flex items-center gap-2 text-sm text-gres-muted"
              >
                <Loader2 className="w-4 h-4 animate-spin text-gres-glaze" aria-hidden="true" />
                Eliminando…
              </p>
            )}
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={closeDialog}
                disabled={deleting}
                autoFocus
                className="inline-flex items-center justify-center min-h-11 px-5 rounded-full bg-gres-surface border border-gres-border text-sm font-medium text-gres-ink hover:bg-gres-elevated transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={deleting}
                className="inline-flex items-center justify-center min-h-11 px-5 rounded-full bg-gres-heart text-gres-bg text-sm font-medium hover:bg-gres-heart/90 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-heart/50"
              >
                Eliminar
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

export function AdminDeleteBar() {
  const { selectedIds, selectedCount, requestDelete } = useAdminDelete();
  return (
    <button
      type="button"
      onClick={() =>
        requestDelete([...selectedIds], `${selectedCount} ${selectedCount === 1 ? 'pieza' : 'piezas'}`)
      }
      disabled={selectedCount === 0}
      aria-label="Eliminar piezas seleccionadas"
      title="Eliminar piezas seleccionadas"
      className="ml-auto inline-flex items-center justify-center w-11 h-11 rounded-full text-gres-heart hover:bg-gres-heart/10 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-default disabled:hover:bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-heart/50"
    >
      <Trash2 className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}

export function AdminDeleteWarning() {
  const { warning, dismissWarning } = useAdminDelete();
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

export function RowSelectionCheckbox({ pieceId, title }: { pieceId: string; title: string | null }) {
  const { selectedIds, toggleSelected } = useAdminDelete();
  return (
    <label className="inline-flex items-center justify-center w-11 h-11 rounded-lg cursor-pointer hover:bg-gres-elevated/60 focus-within:ring-2 focus-within:ring-gres-glaze/50">
      <input
        type="checkbox"
        checked={selectedIds.has(pieceId)}
        onChange={() => toggleSelected(pieceId)}
        aria-label={`Seleccionar ${title ?? 'pieza sin título'}`}
        className="w-4 h-4 accent-gres-glaze cursor-pointer"
      />
    </label>
  );
}
