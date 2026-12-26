import { Image as ImageIcon, MoreHorizontal, Plus } from 'lucide-react';
import { getPublishedPieces } from '../../lib/pieces';
import type { CeramicPiece } from '../../types/ceramic';

// Temporary admin-only sample values until quantity and descriptions exist in the data model.
const SAMPLE_DESCRIPTIONS = [
  'Pieza modelada a mano en gres de alta temperatura, con esmalte verde agua de acabado brillante y detalles incisos a pellizco. Cada ejemplar es único y conserva las marcas del proceso artesanal, desde la textura de la base sin esmaltar hasta las motas naturales del horno.',
  'Jarrón de gres con esmalte celadón y base sin esmaltar.',
  'Pinchos decorativos para macetas, modelados a mano uno a uno.',
  'Personaje lúdico esculpido con humor y ternura.',
];

interface AdminPieceRow {
  piece: CeramicPiece;
  quantity: number;
  description: string;
}

function buildAdminRows(pieces: CeramicPiece[]): AdminPieceRow[] {
  return pieces.map((piece, index) => ({
    piece,
    quantity: (index % 5) + 1,
    description: SAMPLE_DESCRIPTIONS[index % SAMPLE_DESCRIPTIONS.length],
  }));
}

export default async function AdminRoutePage() {
  const pieces = await getPublishedPieces();
  const rows = buildAdminRows(pieces);

  return (
    <section
      id="admin-panel"
      className="py-10 sm:py-12 min-h-[70vh] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-5 sm:gap-6"
    >
      <nav
        aria-label="Acciones de administración"
        className="flex flex-wrap items-center gap-3 p-3 rounded-2xl bg-gres-surface border border-gres-border"
      >
        <button
          type="button"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gres-glaze text-gres-bg text-sm font-medium hover:bg-gres-glazeDark transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
        >
          <Plus className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          <span>Nueva Publicación</span>
        </button>
      </nav>

      <section
        aria-label="Productos publicados"
        className="flex-1 flex flex-col bg-gres-surface/55 border border-gres-border"
      >
        {rows.length === 0 ? (
          <div className="flex-1 min-h-[280px] flex items-center justify-center text-center p-8 sm:p-12">
            <p className="text-sm sm:text-base text-gres-muted">
              aquí irá el listado de productos publicados
            </p>
          </div>
        ) : (
          <div className="flex-1 min-h-0 overflow-auto max-h-[65vh]">
            <table className="w-full min-w-[976px] border-separate border-spacing-0 table-fixed text-sm">
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="w-12 sticky top-0 z-10 bg-gres-surface px-4 py-3 border-b border-gres-border text-left"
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
                    Etiquetas
                  </th>
                  <th
                    scope="col"
                    className="w-28 sticky top-0 z-10 bg-gres-surface px-4 py-3 border-b border-gres-border text-left text-xs uppercase tracking-[0.14em] font-semibold text-gres-muted"
                  >
                    Precio
                  </th>
                  <th
                    scope="col"
                    className="w-12 sticky top-0 z-10 bg-gres-surface px-4 py-3 border-b border-gres-border text-right"
                  >
                    <span className="sr-only">Acciones</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ piece, quantity, description }, index) => {
                  const isLast = index === rows.length - 1;
                  const cellBorder = isLast ? '' : 'border-b border-gres-border';
                  return (
                    <tr key={piece.id} className="h-16">
                      <td className={`px-4 align-middle ${cellBorder}`}>
                        <input
                          type="checkbox"
                          aria-label={`Seleccionar ${piece.title}`}
                          className="w-4 h-4 accent-gres-glaze cursor-pointer"
                        />
                      </td>
                      <td className={`px-4 align-middle ${cellBorder}`}>
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-10 h-10 shrink-0 rounded-lg bg-gres-elevated border border-gres-border flex items-center justify-center text-gres-muted">
                            <ImageIcon
                              className="w-5 h-5"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          </span>
                          <span className="min-w-0 flex-1 truncate text-gres-ink font-medium">
                            {piece.title}
                          </span>
                        </div>
                      </td>
                      <td className={`px-4 align-middle text-gres-muted tabular-nums ${cellBorder}`}>
                        {quantity}
                      </td>
                      <td className={`px-4 align-middle text-gres-muted ${cellBorder}`}>
                        <span className="block truncate">{description}</span>
                      </td>
                      <td className={`px-4 align-middle text-gres-muted ${cellBorder}`}>
                        <span className="block truncate">{piece.tags.join(', ')}</span>
                      </td>
                      <td className={`px-4 align-middle text-gres-ink tabular-nums ${cellBorder}`}>
                        {piece.price.toFixed(2)} USD
                      </td>
                      <td className={`px-4 align-middle text-right ${cellBorder}`}>
                        <button
                          type="button"
                          aria-label={`Acciones de ${piece.title}`}
                          className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-gres-muted hover:text-gres-ink hover:bg-gres-elevated transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
                        >
                          <MoreHorizontal
                            className="w-5 h-5"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </button>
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
  );
}
