import { redirect } from 'next/navigation';
import {
  AdminDeleteBar,
  AdminDeleteProvider,
  AdminDeleteWarning,
  RowSelectionCheckbox,
} from '../../components/AdminDeleteProvider';
import {
  AdminPieceDialogProvider,
  NewPublicationButton,
  PieceActionError,
  PieceDialogWarning,
} from '../../components/AdminPieceDialogProvider';
import { PieceThumbnail } from '../../components/PieceThumbnail';
import { RowActionsMenu } from '../../components/RowActionsMenu';
import { SessionExpiredProvider } from '../../components/SessionExpiredProvider';
import { isAdmin } from '../../lib/auth';
import { getAdminPieces, getAllTags } from '../../lib/pieces';
import type { PieceStatus } from '../../types/ceramic';

const STATUS_LABELS: Record<PieceStatus, string> = {
  draft: 'Borrador',
  active: 'Activa',
  paused: 'Pausada',
  reserved: 'Reservada',
  sold: 'Vendida',
};

export default async function AdminRoutePage() {
  if (!(await isAdmin())) redirect('/login');

  const [pieces, tags] = await Promise.all([getAdminPieces(), getAllTags()]);

  return (
    <SessionExpiredProvider>
      <AdminPieceDialogProvider tags={tags}>
        <AdminDeleteProvider>
          <section
            id="admin-panel"
            className="py-10 sm:py-12 min-h-[70vh] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-5 sm:gap-6"
          >
            <nav
              aria-label="Acciones de administración"
              className="flex flex-wrap items-center gap-3 p-3 rounded-2xl bg-gres-surface border border-gres-border"
            >
              <NewPublicationButton />

              <AdminDeleteBar />
            </nav>

            <PieceDialogWarning />
            <PieceActionError />
            <AdminDeleteWarning />

            <section
              aria-label="Productos publicados"
              className="flex-1 flex flex-col bg-gres-surface/55 border border-gres-border"
            >
              {pieces.length === 0 ? (
                <div className="flex-1 min-h-[280px] flex items-center justify-center text-center p-8 sm:p-12">
                  <p className="text-sm sm:text-base text-gres-muted">
                    aquí irá el listado de productos publicados
                  </p>
                </div>
              ) : (
                <div className="flex-1 min-h-0 overflow-auto max-h-[65vh]">
                  <table className="w-full min-w-[992px] border-separate border-spacing-0 table-fixed text-sm">
                    <thead>
                      <tr>
                        <th
                          scope="col"
                          className="w-14 sticky top-0 z-10 bg-gres-surface px-4 py-3 border-b border-gres-border text-left"
                        >
                          <span className="sr-only">Selección</span>
                        </th>
                        <th
                          scope="col"
                          className="w-64 sticky top-0 z-10 bg-gres-surface px-4 py-3 border-b border-gres-border text-left text-xs uppercase tracking-[0.14em] font-semibold text-gres-muted"
                        >
                          Artículo
                        </th>
                        <th
                          scope="col"
                          className="w-24 sticky top-0 z-10 bg-gres-surface px-4 py-3 border-b border-gres-border text-left text-xs uppercase tracking-[0.14em] font-semibold text-gres-muted"
                        >
                          Cantidad
                        </th>
                        <th
                          scope="col"
                          className="w-64 sticky top-0 z-10 bg-gres-surface px-4 py-3 border-b border-gres-border text-left text-xs uppercase tracking-[0.14em] font-semibold text-gres-muted"
                        >
                          Descripción
                        </th>
                        <th
                          scope="col"
                          className="w-40 sticky top-0 z-10 bg-gres-surface px-4 py-3 border-b border-gres-border text-left text-xs uppercase tracking-[0.14em] font-semibold text-gres-muted"
                        >
                          Estado
                        </th>
                        <th
                          scope="col"
                          className="w-28 sticky top-0 z-10 bg-gres-surface px-4 py-3 border-b border-gres-border text-left text-xs uppercase tracking-[0.14em] font-semibold text-gres-muted"
                        >
                          Precio
                        </th>
                        <th
                          scope="col"
                          className="w-14 sticky top-0 z-10 bg-gres-surface px-4 py-3 border-b border-gres-border text-right"
                        >
                          <span className="sr-only">Acciones</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {pieces.map((piece, index) => {
                        const isLast = index === pieces.length - 1;
                        const cellBorder = isLast ? '' : 'border-b border-gres-border';
                        const coverUrl = piece.images[0]?.url ?? null;
                        const thumbnailSrc = coverUrl
                          ? `${coverUrl}${coverUrl.includes('?') ? '&' : '?'}tr=w-80,h-80,c-at_max`
                          : null;
                        return (
                          <tr
                            key={piece.id}
                            className={`h-16 ${piece.status === 'paused' ? 'bg-gres-elevated' : ''}`}
                          >
                            <td className={`px-0 align-middle text-center ${cellBorder}`}>
                              <RowSelectionCheckbox pieceId={piece.id} title={piece.title} />
                            </td>
                            <td className={`px-4 align-middle ${cellBorder}`}>
                              <div className="flex items-center gap-3 min-w-0">
                                <PieceThumbnail src={thumbnailSrc} />
                                <span className="min-w-0 flex-1 truncate text-gres-ink font-medium">
                                  {piece.title ?? '—'}
                                </span>
                              </div>
                            </td>
                            <td className={`px-4 align-middle text-gres-muted tabular-nums ${cellBorder}`}>
                              {piece.quantity}
                            </td>
                            <td className={`px-4 align-middle text-gres-muted ${cellBorder}`}>
                              <span className="block truncate">{piece.shortDescription ?? '—'}</span>
                            </td>
                            <td className={`px-4 align-middle text-gres-ink ${cellBorder}`}>
                              <span className="block truncate">{STATUS_LABELS[piece.status]}</span>
                            </td>
                            <td className={`px-4 align-middle text-gres-ink tabular-nums ${cellBorder}`}>
                              {piece.price != null ? `${piece.price.toFixed(2)} USD` : '—'}
                            </td>
                            <td className={`px-0 align-middle text-center ${cellBorder}`}>
                              <RowActionsMenu piece={piece} />
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </section>
        </AdminDeleteProvider>
      </AdminPieceDialogProvider>
    </SessionExpiredProvider>
  );
}
