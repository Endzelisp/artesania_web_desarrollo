'use client';

import { Loader2 } from 'lucide-react';
import { useEffect, useId, useRef, useState, type FormEvent, type SyntheticEvent } from 'react';
import { updatePieceQuantity } from '../app/admin/actions';
import { quantityError, sanitizeInteger } from '../lib/quantity';
import type { CeramicPiece } from '../types/ceramic';
import { useSessionExpired } from './SessionExpiredProvider';

interface QuantityUpdateDialogProps {
  piece: CeramicPiece;
  onClose: () => void;
  onSaved: (warning: string | null) => void;
}

export function QuantityUpdateDialog({ piece, onClose, onSaved }: QuantityUpdateDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const { reportSessionExpired } = useSessionExpired();

  const [quantity, setQuantity] = useState(String(piece.quantity));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const quantityErrorMsg = quantityError(quantity);
  const numericQuantity = quantity.trim() === '' ? null : Number(quantity.trim());

  const willPause =
    numericQuantity === 0 && (piece.status === 'active' || piece.status === 'reserved');
  const stillPausedWarning =
    piece.status === 'paused' &&
    piece.quantity === 0 &&
    numericQuantity != null &&
    numericQuantity > 0
      ? 'La pieza sigue pausada. Actívala con «Activar publicación» o desde «Editar».'
      : null;

  useEffect(() => {
    dialogRef.current?.showModal();
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  const close = () => {
    dialogRef.current?.close();
    onClose();
  };

  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    if (saving) return;
    close();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (saving) return;

    if (quantity.trim() === '') {
      setError('Escribe una cantidad.');
      return;
    }
    if (quantityErrorMsg) {
      setError(quantityErrorMsg);
      return;
    }
    const value = Number(quantity.trim());

    setSaving(true);
    setError(null);
    try {
      const result = await updatePieceQuantity({ id: piece.id, quantity: value });
      if (!result.ok) {
        if (result.sessionExpired) {
          reportSessionExpired('Actualizar la cantidad');
          return;
        }
        setError(result.error);
        return;
      }
      close();
      onSaved(result.warning);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo actualizar la cantidad.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={handleCancel}
      aria-labelledby={titleId}
      className="w-[calc(100vw-2rem)] max-w-[24rem] p-0 border border-gres-border bg-gres-bg text-gres-ink rounded-2xl shadow-ceramic [&::backdrop]:bg-gres-ink/40 [&::backdrop]:backdrop-blur-xs"
    >
      <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
        <h2 id={titleId} className="font-serif text-xl font-normal text-gres-ink">
          Actualizar cantidad
        </h2>
        <p className="text-sm text-gres-muted">
          <span className="text-gres-ink font-medium">{piece.title ?? piece.shortId}</span>
        </p>

        <div>
          <label
            htmlFor="np-cantidad-actualizar"
            className="block text-xs font-medium text-gres-ink mb-1.5"
          >
            Cantidad
          </label>
          <input
            ref={inputRef}
            id="np-cantidad-actualizar"
            type="text"
            inputMode="numeric"
            value={quantity}
            onChange={(event) => setQuantity(sanitizeInteger(event.target.value))}
            aria-invalid={quantityErrorMsg != null}
            className="w-full px-3.5 py-2.5 rounded-xl bg-gres-bg border border-gres-border text-sm text-gres-ink placeholder:text-gres-muted/55 focus:outline-none focus:border-gres-glaze focus-visible:ring-2 focus-visible:ring-gres-glaze/30"
          />
          {quantityErrorMsg && (
            <p role="alert" className="mt-1.5 text-xs text-gres-heart">
              {quantityErrorMsg}
            </p>
          )}
          {willPause && (
            <p role="alert" className="mt-1.5 text-xs text-gres-heart">
              Sin stock: la pieza se guardará como pausada.
            </p>
          )}
          {stillPausedWarning && (
            <p className="mt-1.5 text-xs text-gres-muted">{stillPausedWarning}</p>
          )}
        </div>

        {error && (
          <p
            role="alert"
            className="p-3 rounded-xl bg-gres-heart/10 border border-gres-heart/30 text-sm text-gres-heart"
          >
            {error}
          </p>
        )}
        {saving && (
          <p
            role="status"
            aria-live="polite"
            className="flex items-center gap-2 text-sm text-gres-muted"
          >
            <Loader2 className="w-4 h-4 animate-spin text-gres-glaze" aria-hidden="true" />
            Guardando…
          </p>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={close}
            disabled={saving}
            className="inline-flex items-center justify-center min-h-11 px-5 rounded-full bg-gres-surface border border-gres-border text-sm font-medium text-gres-ink hover:bg-gres-elevated transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center min-h-11 px-6 rounded-full bg-gres-glaze text-gres-bg text-sm font-medium hover:bg-gres-glazeDark transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
          >
            {saving ? 'Guardando…' : 'Guardar'}
          </button>
        </div>
      </form>
    </dialog>
  );
}
