import { PROCESS_STEPS } from '../data/pieces';

export function CraftSection() {
  return (
    <section id="oficio" className="py-16 sm:py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-28">
          <span className="text-xs uppercase tracking-[0.16em] text-gres-heart font-semibold">
            Honestidad de Taller
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-gres-ink leading-tight">
            Sin moldes de forma. Cada curva responde al pulso de la mano.
          </h2>
          <p className="text-gres-muted leading-relaxed">
            A diferencia de la cerámica vaciada en serie, aquí ninguna pieza se conforma con molde.
            El gres se levanta mediante pellizco, planchas y churros, usando únicamente herramientas
            manuales y sellos puntuales para texturas.
          </p>
          <div className="pt-2">
            <div className="p-4 rounded-2xl bg-gres-surface border border-gres-border">
              <p className="font-serif italic text-gres-ink text-base">
                “El gres guarda la memoria de la presión de los dedos; el horno de alta temperatura
                la vuelve piedra.”
              </p>
              <p className="text-xs text-gres-muted mt-2">— Notas del taller de Erika</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {PROCESS_STEPS.map((step) => (
            <article
              key={step.number}
              className="p-6 rounded-2xl bg-gres-surface border border-gres-border space-y-3"
            >
              <span
                className={`inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gres-bg border border-gres-border font-serif ${step.numberColorClass}`}
              >
                {step.number}
              </span>
              <h3 className="font-serif text-xl text-gres-ink">{step.title}</h3>
              <p className="text-sm text-gres-muted leading-relaxed">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
