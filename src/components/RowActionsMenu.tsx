'use client';

import { MoreHorizontal, Trash2 } from 'lucide-react';
import { useId, useState } from 'react';
import { useAdminDelete } from './AdminDeleteProvider';
import { usePieceDialog } from './AdminPieceDialogProvider';
import type { CeramicPiece } from '../types/ceramic';

interface RowActionsMenuProps {
  piece: CeramicPiece;
}

const MENU_ITEM_CLASS =
  'w-full flex items-center gap-2.5 px-3 py-2.5 min-h-11 rounded-lg text-left text-sm font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2';

export function RowActionsMenu({ piece }: RowActionsMenuProps) {
  const rawId = useId();
  const menuId = `acciones-${rawId.replace(/[^a-zA-Z0-9]/g, '')}`;
  const anchorName = `--${menuId}`;
  const [open, setOpen] = useState(false);
  const pieceTitle = piece.title ?? '';
  const { requestDelete } = useAdminDelete();
  const { openEdit, openPriceUpdate, openQuantityUpdate, activate, activatingId } = usePieceDialog();

  return (
    <>
      <button
        type="button"
        popoverTarget={menuId}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`Acciones de ${pieceTitle}`}
        style={{ anchorName }}
        className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-gres-muted hover:text-gres-ink hover:bg-gres-elevated transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
      >
        <MoreHorizontal className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
      </button>

      <div
        id={menuId}
        popover="auto"
        role="menu"
        aria-label={`Acciones de ${pieceTitle}`}
        onToggle={(event) => setOpen(event.newState === 'open')}
        style={{
          positionAnchor: anchorName,
          positionArea: 'block-end span-inline-start',
          positionTryFallbacks: 'flip-block, flip-inline, flip-block flip-inline',
          inset: 'auto',
          margin: 0,
        }}
        className="w-56 overflow-hidden rounded-xl bg-gres-surface border border-gres-border shadow-ceramic p-1.5"
      >
        <button
          type="button"
          role="menuitem"
          popoverTarget={menuId}
          popoverTargetAction="hide"
          onClick={() => openEdit(piece)}
          className={`${MENU_ITEM_CLASS} text-gres-ink hover:bg-gres-elevated focus-visible:ring-gres-glaze/50`}
        >
          Editar
        </button>
        <button
          type="button"
          role="menuitem"
          popoverTarget={menuId}
          popoverTargetAction="hide"
          onClick={() => openPriceUpdate(piece)}
          className={`${MENU_ITEM_CLASS} text-gres-ink hover:bg-gres-elevated focus-visible:ring-gres-glaze/50`}
        >
          Actualizar precio
        </button>
        <button
          type="button"
          role="menuitem"
          popoverTarget={menuId}
          popoverTargetAction="hide"
          onClick={() => openQuantityUpdate(piece)}
          className={`${MENU_ITEM_CLASS} text-gres-ink hover:bg-gres-elevated focus-visible:ring-gres-glaze/50`}
        >
          Actualizar cantidad
        </button>
        {piece.status === 'paused' && piece.quantity > 0 && (
          <button
            type="button"
            role="menuitem"
            popoverTarget={menuId}
            popoverTargetAction="hide"
            disabled={activatingId === piece.id}
            onClick={() => activate(piece.id)}
            className={`${MENU_ITEM_CLASS} text-gres-ink hover:bg-gres-elevated focus-visible:ring-gres-glaze/50 disabled:opacity-50 disabled:cursor-default`}
          >
            Activar publicación
          </button>
        )}

        <div role="separator" className="my-1.5 h-px bg-gres-border" />

        <button
          type="button"
          role="menuitem"
          popoverTarget={menuId}
          popoverTargetAction="hide"
          onClick={() =>
            requestDelete([piece.id], pieceTitle.trim() ? `«${pieceTitle}»` : 'la pieza')
          }
          className={`${MENU_ITEM_CLASS} text-gres-heart hover:bg-gres-heart/10 focus-visible:ring-gres-heart/50`}
        >
          <Trash2 className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          Eliminar
        </button>
      </div>
    </>
  );
}
