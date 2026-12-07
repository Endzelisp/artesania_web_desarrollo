import { GLAZE_SAMPLES } from '../data/pieces';

export function GlazesSection() {
  return (
    <section
      id="esmaltes"
      className="py-16 sm:py-20 border-t border-gres-border bg-gres-surface/45"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 space-y-2">
          <span className="text-xs uppercase tracking-[0.16em] text-gres-cobalt font-semibold">
            Cromatismo de Horno
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-gres-ink">
            Esmaltes &amp; pastas que definen la colección
          </h2>
          <p className="text-sm sm:text-base text-gres-muted">
            La identidad visual de esta web nace directamente de las materias primas del taller:
            tonos minerales que dialogan sin competir con la pieza.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {GLAZE_SAMPLES.map((sample) => (
            <div
              key={sample.name}
              className="p-4 rounded-2xl bg-gres-bg border border-gres-border space-y-3"
            >
              <div
                className={`h-24 rounded-xl shadow-inner flex items-end p-3 ${sample.swatchClass}`}
              >
                <span
                  className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${sample.badgeClass}`}
                >
                  {sample.finish}
                </span>
              </div>
              <div>
                <h3 className="font-serif text-base text-gres-ink">{sample.name}</h3>
                <p className="text-xs text-gres-muted mt-0.5">{sample.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
