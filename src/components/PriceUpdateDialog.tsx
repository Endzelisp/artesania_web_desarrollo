'use client';

import { Loader2 } from 'lucide-react';
import { useEffect, useId, useRef, useState, type FormEvent, type SyntheticEvent } from 'react';
import { updatePiecePrice } from '../app/admin/actions';
import { parseNumeric, priceError, sanitizeNumeric } from '../lib/price';
import type { CeramicPiece } from '../types/ceramic';
import { useSessionExpired } from './SessionExpiredProvider';

interface PriceUpdateDialogProps {
  piece: CeramicPiece;
  onClose: () => void;
  onSaved: () => void;
}

export function PriceUpdateDialog({ piece, onClose, onSaved }: PriceUpdateDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const { reportSessionExpired } = useSessionExpired();

  const [price, setPrice] = useState(piece.price == null ? '' : String(piece.price));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isDraft = piece.status === 'draft';
  const priceErrorMsg = priceError(price);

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

    const parsed = parseNumeric(price);
    if (priceErrorMsg) {
      setError(priceErrorMsg);
      return;
    }
    if (parsed == null && !isDraft) {
      setError('Esta pieza requiere un precio.');
      return;
    }

    setSaving(true);
    setError(null);
    try {
      const result = await updatePiecePrice({ id: piece.id, price: parsed });
      if (!result.ok) {
        if (result.sessionExpired) {
          reportSessionExpired('Actualizar el precio');
          return;
        }
        setError(result.error);
        return;
      }
      close();
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo actualizar el precio.');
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
          Actualizar precio
        </h2>
        <p className="text-sm text-gres-muted">
          <span className="text-gres-ink font-medium">{piece.title ?? piece.shortId}</span> — precio
          en USD.
        </p>

        <div>
          <label
            htmlFor="np-precio-actualizar"
            className="block text-xs font-medium text-gres-ink mb-1.5"
          >
            Precio (USD)
          </label>
          <div className="relative">
            <input
              ref={inputRef}
              id="np-precio-actualizar"
              type="text"
              inputMode="decimal"
              value={price}
              onChange={(event) => setPrice(sanitizeNumeric(event.target.value))}
              placeholder="0.00"
              aria-invalid={priceErrorMsg != null}
              className="w-full px-3.5 py-2.5 rounded-xl bg-gres-bg border border-gres-border text-sm text-gres-ink placeholder:text-gres-muted/55 focus:outline-none focus:border-gres-glaze focus-visible:ring-2 focus-visible:ring-gres-glaze/30 pr-12"
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-gres-muted">
              USD
            </span>
          </div>
          {priceErrorMsg && (
            <p role="alert" className="mt-1.5 text-xs text-gres-heart">
              {priceErrorMsg}
            </p>
          )}
          {isDraft && (
            <p className="mt-1.5 text-xs text-gres-muted">
              Es un borrador: puedes dejarlo vacío para quitar el precio.
            </p>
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
