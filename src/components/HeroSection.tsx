import Link from 'next/link';
import { PIECES } from '../data/pieces';
import { HeroImage } from './HeroImage';

const HERO_PIECE = PIECES.find((piece) => piece.id === 'pincho_01');
const HERO_IMAGE_URL = HERO_PIECE?.images[0] ?? '';
const HERO_IMAGE_TITLE = HERO_PIECE?.title ?? 'Pinchos para macetas';

export function HeroSection() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Columna Narrativa */}
        <div className="lg:col-span-6 space-y-6">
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
            <Link
              href="/nosotros"
              className="px-6 py-3.5 rounded-full bg-gres-surface border border-gres-border text-gres-ink font-medium text-sm hover:bg-gres-elevated transition-colors"
            >
              Conocer el proceso
            </Link>
          </div>
        </div>

        {/* Columna Visual */}
        <div className="lg:col-span-6">
          <HeroImage
            src={HERO_IMAGE_URL}
            alt={HERO_PIECE?.title ?? 'Pinchos para macetas en gres'}
            title={HERO_IMAGE_TITLE}
          />
        </div>
      </div>
    </section>
  );
}
