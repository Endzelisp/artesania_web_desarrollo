import { Plus } from 'lucide-react';

export default function AdminRoutePage() {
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
        className="flex-1 rounded-2xl bg-gres-surface/55 border border-gres-border p-8 sm:p-12 min-h-[280px] flex items-center justify-center text-center"
      >
        <p className="text-sm sm:text-base text-gres-muted">
          aquí irá el listado de productos publicados
        </p>
      </section>
    </section>
  );
}
