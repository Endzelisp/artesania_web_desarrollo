import { useState, type FormEvent } from 'react';
import type { InquiryType } from '../types/ceramic';

interface InquirySectionProps {
  message: string;
  onMessageChange: (value: string) => void;
}

export function InquirySection({ message, onMessageChange }: InquirySectionProps) {
  const [visitorName, setVisitorName] = useState('');
  const [interestType, setInterestType] = useState<InquiryType>('pieza-catalogo');
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = visitorName.trim();
    if (!trimmedName) return;

    setSubmittedName(trimmedName);
    setVisitorName('');
    setInterestType('pieza-catalogo');
    onMessageChange('');
  };

  return (
    <section id="encargos" className="py-16 sm:py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] bg-gres-surface border border-gres-border p-6 sm:p-10 lg:p-12 shadow-ceramic">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs uppercase tracking-[0.16em] text-gres-glaze font-semibold">
              Taller &amp; Encargos
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-gres-ink leading-tight">
              ¿Buscas una pieza única o un encargo especial?
            </h2>
            <p className="text-sm sm:text-base text-gres-muted leading-relaxed">
              Al trabajar sin moldes, cada pieza disponible es irrepetible. Puedes consultar por
              piezas de la serie actual o conversar sobre un encargo personalizado en gres de alta
              temperatura.
            </p>
            <div className="pt-2 space-y-2 text-sm text-gres-ink">
              <p className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-gres-glaze" />
                <span>
                  Aptas para uso alimentario (esmaltes libres de plomo vitrificados en alta)
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-gres-cobalt" />
                <span>Envíos cuidados y embalaje artesanal</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="bg-gres-bg border border-gres-border rounded-2xl p-5 sm:p-6 space-y-4"
            >
              <div>
                <label
                  htmlFor="visitorName"
                  className="block text-xs font-medium text-gres-ink mb-1.5"
                >
                  Tu nombre
                </label>
                <input
                  id="visitorName"
                  type="text"
                  required
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  placeholder="Ej. Camila"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gres-surface/60 border border-gres-border text-sm text-gres-ink placeholder:text-gres-muted/60 focus:outline-none focus:border-gres-glaze"
                />
              </div>

              <div>
                <label
                  htmlFor="interestType"
                  className="block text-xs font-medium text-gres-ink mb-1.5"
                >
                  ¿Qué te interesa?
                </label>
                <select
                  id="interestType"
                  value={interestType}
                  onChange={(e) => setInterestType(e.target.value as InquiryType)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gres-surface/60 border border-gres-border text-sm text-gres-ink focus:outline-none focus:border-gres-glaze"
                >
                  <option value="pieza-catalogo">Consultar disponibilidad de una pieza</option>
                  <option value="encargo-medida">
                    Encargo personalizado (taza, florero, figura)
                  </option>
                  <option value="regalo">Pieza especial para regalo</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="visitorMsg"
                  className="block text-xs font-medium text-gres-ink mb-1.5"
                >
                  Mensaje o pieza de referencia
                </label>
                <textarea
                  id="visitorMsg"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => onMessageChange(e.target.value)}
                  placeholder="Cuéntame qué pieza te llamó la atención o qué idea tienes en mente..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gres-surface/60 border border-gres-border text-sm text-gres-ink placeholder:text-gres-muted/60 focus:outline-none focus:border-gres-glaze"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-5 rounded-full bg-gres-glaze text-gres-bg font-medium text-sm hover:bg-gres-glazeDark transition-colors cursor-pointer"
              >
                Preparar consulta para el taller
              </button>

              {submittedName && (
                <div
                  role="status"
                  className="p-3.5 rounded-xl bg-gres-glaze/12 border border-gres-glaze/30 text-xs text-gres-ink leading-relaxed"
                >
                  <strong>¡Gracias, {submittedName}!</strong> Tu mensaje quedó listo en esta vista
                  previa. Cuando conectemos el canal directo de Erika (WhatsApp o correo del
                  taller), se enviará al instante.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
