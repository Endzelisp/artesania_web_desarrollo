import { Home } from 'lucide-react';

interface NotFoundPageProps {
  onGoHome: () => void;
}

export function NotFoundPage({ onGoHome }: NotFoundPageProps) {
  return (
    <section
      id="ruta-no-encontrada"
      className="py-16 sm:py-24 min-h-[70vh] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center"
    >
      <div className="max-w-lg w-full text-center bg-gres-surface border border-gres-border rounded-[1.75rem] p-8 sm:p-12 shadow-ceramic space-y-5">
        <span className="text-xs uppercase tracking-[0.16em] text-gres-heart font-semibold block">
          404 · Fuera de vitrina
        </span>

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-gres-ink leading-tight">
          Hey, ¿qué haces aquí?
        </h1>

        <p className="text-sm sm:text-base text-gres-muted leading-relaxed">
          Esta parte del taller todavía está en barro crudo y no existe. Mejor volvamos a donde
          están las piezas listas del horno.
        </p>

        <div className="pt-2">
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              onGoHome();
            }}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-gres-glaze text-gres-bg font-medium text-sm hover:bg-gres-glazeDark transition-colors shadow-ceramic cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
          >
            <Home className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Regresa a la tienda</span>
          </a>
        </div>
      </div>
    </section>
  );
}
