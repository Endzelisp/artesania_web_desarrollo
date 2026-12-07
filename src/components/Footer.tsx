export function Footer() {
  return (
    <footer className="border-t border-gres-border bg-gres-surface/60 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gres-muted">
        <div className="flex items-center gap-2.5">
          <span className="font-serif text-base text-gres-ink">
            Artesanía en Cerámica y Madera
          </span>
          <span>·</span>
          <span>Piezas a mano hechas con amor</span>
        </div>
        <p>Hecho a mano sin moldes · Prototipo inicial (Fase 1)</p>
      </div>
    </footer>
  );
}
