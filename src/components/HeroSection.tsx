export function HeroSection() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Columna Narrativa */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gres-surface border border-gres-border text-xs font-medium text-gres-muted">
            <span className="w-2 h-2 rounded-full bg-gres-glaze" />
            <span>Modelado 100% a mano</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-normal tracking-tight text-gres-ink leading-[1.12]">
            Gres vivo, esmaltes de{' '}
            <span className="italic text-gres-glaze">alta temperatura</span> y la huella de cada
            día.
          </h1>

          <p className="text-base sm:text-lg text-gres-muted leading-relaxed max-w-xl">
            Cada taza, florero y pequeña escultura nace directamente de las manos y herramientas
            manuales—nunca de un molde en serie. Piezas vitrificadas a más de 1.240 °C donde el
            mineral, el fuego y lo cotidiano se encuentran.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#coleccion"
              className="px-6 py-3.5 rounded-full bg-gres-glaze text-gres-bg font-medium text-sm hover:bg-gres-glazeDark transition-colors shadow-ceramic"
            >
              Explorar piezas recientes
            </a>
            <a
              href="#oficio"
              className="px-6 py-3.5 rounded-full bg-gres-surface border border-gres-border text-gres-ink font-medium text-sm hover:bg-gres-elevated transition-colors"
            >
              Conocer el proceso
            </a>
          </div>
        </div>

        {/* Columna Visual / Composición tipo Bodegón Editorial */}
        <div className="lg:col-span-6">
          <div className="relative bg-gres-surface border border-gres-border rounded-[1.75rem] p-5 sm:p-8 shadow-ceramic">
            <div className="aspect-[4/3] w-full rounded-2xl bg-gradient-to-b from-[#EFE7DA] to-[#E2D6C3] border border-gres-border/70 flex items-end justify-center p-6 relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-56 h-56 rounded-full bg-gres-bg/60 blur-2xl" />

              <svg
                viewBox="0 0 420 280"
                className="w-full h-full max-h-72 drop-shadow-sm"
                role="img"
                aria-label="Ilustración de piezas en gres: florero botánico verde agua y taza modelada a mano con detalle coral"
              >
                <ellipse cx="210" cy="246" rx="175" ry="18" fill="#D5C5AE" />

                {/* Rama silvestre en el florero */}
                <path
                  d="M148 135 C142 95, 128 65, 114 38"
                  stroke="#665B52"
                  strokeWidth="2.4"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M144 102 C160 86, 174 75, 186 62"
                  stroke="#665B52"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                />
                <ellipse
                  cx="111"
                  cy="36"
                  rx="7"
                  ry="12"
                  transform="rotate(-28 111 36)"
                  fill="#588B76"
                />
                <ellipse
                  cx="131"
                  cy="68"
                  rx="6"
                  ry="11"
                  transform="rotate(32 131 68)"
                  fill="#2F7A78"
                />
                <ellipse
                  cx="188"
                  cy="60"
                  rx="6"
                  ry="11"
                  transform="rotate(42 188 60)"
                  fill="#6C9A86"
                />

                {/* Pieza 1: Florero acanalado en Verde Agua Esmalte con base de gres crudo */}
                <g>
                  <path
                    d="M122 132 C116 155, 112 195, 118 225 L178 225 C184 195, 180 155, 174 132 Z"
                    fill="#2F7A78"
                  />
                  <path
                    d="M132 138 C128 162, 126 190, 129 216"
                    stroke="#85C2BE"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity="0.55"
                  />
                  <path
                    d="M148 136 L148 220 M162 136 L160 220"
                    stroke="#205957"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    opacity="0.6"
                  />
                  <path
                    d="M118 225 L178 225 L176 239 C160 242, 136 242, 120 239 Z"
                    fill="#D8C7B0"
                  />
                  <ellipse cx="148" cy="132" rx="26" ry="5.5" fill="#235E5C" />
                </g>

                {/* Pieza 2: Taza modelada a mano en crema moteado con asa cobalto y corazón coral */}
                <g>
                  <path
                    d="M294 166 C320 164, 324 206, 292 210"
                    stroke="#2B5B84"
                    strokeWidth="9"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M214 152 C212 185, 216 218, 224 236 C244 242, 272 242, 290 236 C297 218, 300 185, 298 152 Z"
                    fill="#FAF6F0"
                    stroke="#DFD3C1"
                    strokeWidth="1.5"
                  />
                  <ellipse cx="256" cy="152" rx="42" ry="7.5" fill="#2B5B84" />
                  <circle cx="233" cy="176" r="1.4" fill="#8C7B6B" />
                  <circle cx="277" cy="212" r="1.5" fill="#8C7B6B" />
                  <circle cx="238" cy="219" r="1.2" fill="#8C7B6B" />
                  <circle cx="281" cy="173" r="1.2" fill="#8C7B6B" />
                  <path
                    d="M256 203 C256 203, 244 194, 244 186 C244 181, 248 178, 252 178 C254.5 178, 256 180, 256 180 C256 180, 257.5 178, 260 178 C264 178, 268 181, 268 186 C268 194, 256 203, 256 203 Z"
                    fill="#C85A48"
                  />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
