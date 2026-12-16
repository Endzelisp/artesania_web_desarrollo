'use client';

import { useState, type FormEvent } from 'react';
import type { InquiryType } from '../types/ceramic';
import { useStorefront } from './StorefrontProvider';

const COUNTRY_CODES = [
  { code: '+58', label: 'Venezuela +58' },
  { code: '+57', label: 'Colombia +57' },
  { code: '+34', label: 'España +34' },
  { code: '+1', label: 'EE. UU. +1' },
  { code: '+52', label: 'México +52' },
  { code: '+54', label: 'Argentina +54' },
  { code: '+56', label: 'Chile +56' },
  { code: '+51', label: 'Perú +51' },
  { code: '+593', label: 'Ecuador +593' },
  { code: '+507', label: 'Panamá +507' },
  { code: '+598', label: 'Uruguay +598' },
] as const;

const INQUIRY_TYPES: readonly InquiryType[] = ['pregunta', 'encargo-medida', 'regalo'];

function isInquiryType(value: string): value is InquiryType {
  return INQUIRY_TYPES.some((type) => type === value);
}

export function InquirySection() {
  const { inquiryMessage: message, setInquiryMessage: onMessageChange } = useStorefront();

  const [visitorName, setVisitorName] = useState('');
  const [preferEmail, setPreferEmail] = useState(false);
  const [preferPhone, setPreferPhone] = useState(false);
  const [visitorEmail, setVisitorEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+58');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [contactError, setContactError] = useState<string | null>(null);
  const [interestType, setInterestType] = useState<InquiryType>('pregunta');
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const toggleEmail = () => {
    setPreferEmail((prev) => {
      const next = !prev;
      if (next) setContactError(null);
      return next;
    });
  };

  const togglePhone = () => {
    setPreferPhone((prev) => {
      const next = !prev;
      if (next) setContactError(null);
      return next;
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = visitorName.trim();
    if (!trimmedName) return;

    if (!preferEmail && !preferPhone) {
      setContactError('Selecciona al menos una forma de contacto (correo electrónico o teléfono).');
      return;
    }

    setContactError(null);
    setSubmittedName(trimmedName);
    setVisitorName('');
    setVisitorEmail('');
    setVisitorPhone('');
    setCountryCode('+58');
    setPreferEmail(false);
    setPreferPhone(false);
    setInterestType('pregunta');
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
              El trabajo a mano hace que cada pieza sea única y en consecuencia irrepetible. Puedes
              consultar por piezas de la colección actual o conversar sobre un encargo
              personalizado.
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
                <span>Envíos bien embalados a toda Venezuela</span>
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

              {/* Selección condicional de contacto */}
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-medium text-gres-ink mb-2">
                    ¿Cómo prefieres que te contactemos?
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      aria-pressed={preferEmail}
                      aria-label="Correo electrónico"
                      title="Correo electrónico"
                      onClick={toggleEmail}
                      className={`min-h-[44px] py-2.5 px-3.5 rounded-xl border text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                        preferEmail
                          ? 'bg-gres-glaze text-gres-bg border-gres-glaze'
                          : 'bg-gres-surface/60 border-gres-border text-gres-muted hover:text-gres-ink hover:border-gres-glaze/50'
                      }`}
                    >
                      <svg
                        className="w-5 h-5 sm:hidden"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="3" y="5" width="18" height="14" rx="2.5" />
                        <path d="m4 7 8 6 8-6" />
                      </svg>
                      <span className="hidden sm:inline">Correo electrónico</span>
                    </button>
                    <button
                      type="button"
                      aria-pressed={preferPhone}
                      aria-label="Teléfono"
                      title="Teléfono"
                      onClick={togglePhone}
                      className={`min-h-[44px] py-2.5 px-3.5 rounded-xl border text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                        preferPhone
                          ? 'bg-gres-glaze text-gres-bg border-gres-glaze'
                          : 'bg-gres-surface/60 border-gres-border text-gres-muted hover:text-gres-ink hover:border-gres-glaze/50'
                      }`}
                    >
                      <svg
                        className="w-5 h-5 sm:hidden"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                      <span className="hidden sm:inline">Teléfono</span>
                    </button>
                  </div>
                </div>

                {contactError && (
                  <p role="alert" className="text-xs text-gres-heart font-medium">
                    {contactError}
                  </p>
                )}

                {preferEmail && (
                  <div>
                    <label
                      htmlFor="visitorEmail"
                      className="block text-xs font-medium text-gres-ink mb-1.5"
                    >
                      Correo electrónico
                    </label>
                    <div className="relative">
                      <span
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gres-muted pointer-events-none"
                        aria-hidden="true"
                      >
                        <svg
                          className="w-4 h-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect x="3" y="5" width="18" height="14" rx="2.5" />
                          <path d="m4 7 8 6 8-6" />
                        </svg>
                      </span>
                      <input
                        id="visitorEmail"
                        type="email"
                        required
                        value={visitorEmail}
                        onChange={(e) => setVisitorEmail(e.target.value)}
                        placeholder="Aquí tu correo"
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-gres-surface/60 border border-gres-border text-sm text-gres-ink placeholder:text-gres-muted/60 focus:outline-none focus:border-gres-glaze"
                      />
                    </div>
                  </div>
                )}

                {preferPhone && (
                  <div>
                    <label
                      htmlFor="visitorPhone"
                      className="block text-xs font-medium text-gres-ink mb-1.5"
                    >
                      Teléfono
                    </label>
                    <div className="flex items-center rounded-xl bg-gres-surface/60 border border-gres-border focus-within:border-gres-glaze overflow-hidden">
                      <span
                        className="pl-3.5 pr-1.5 text-gres-muted pointer-events-none shrink-0"
                        aria-hidden="true"
                      >
                        <svg
                          className="w-4 h-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                      </span>
                      <select
                        id="countryCode"
                        aria-label="Código internacional de país"
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="bg-transparent py-2.5 pl-1 pr-2 text-xs sm:text-sm text-gres-ink border-r border-gres-border/80 focus:outline-none shrink-0 cursor-pointer"
                      >
                        {COUNTRY_CODES.map((country) => (
                          <option key={country.code} value={country.code}>
                            {country.label}
                          </option>
                        ))}
                      </select>
                      <input
                        id="visitorPhone"
                        type="tel"
                        inputMode="tel"
                        required
                        value={visitorPhone}
                        onChange={(e) => setVisitorPhone(e.target.value)}
                        placeholder="412 123 4567"
                        className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm text-gres-ink placeholder:text-gres-muted/60 focus:outline-none"
                      />
                    </div>
                  </div>
                )}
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
                  onChange={(e) => {
                    if (isInquiryType(e.target.value)) {
                      setInterestType(e.target.value);
                    }
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gres-surface/60 border border-gres-border text-sm text-gres-ink focus:outline-none focus:border-gres-glaze"
                >
                  <option value="pregunta">Hacer una pregunta</option>
                  <option value="encargo-medida">
                    Encargo personalizado (Una taza, un florero, ¿el logo de Batman?)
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
                Enviar mensaje al taller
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
