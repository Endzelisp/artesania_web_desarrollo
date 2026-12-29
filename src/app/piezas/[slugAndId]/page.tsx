import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { cache } from 'react';
import { PieceInquiryButton } from '../../../components/PieceInquiryButton';
import { PieceMediaCarousel } from '../../../components/PieceMediaCarousel';
import { getPieceByShortId } from '../../../lib/pieces';
import { buildPieceSlugAndId, parseShortId } from '../../../lib/piece-url';
import type { CeramicPiece } from '../../../types/ceramic';

interface PageProps {
  params: Promise<{ slugAndId: string }>;
}

interface MeasureLine {
  label: string;
  value: number;
  unit: string;
}

function buildMeasures(piece: CeramicPiece): MeasureLine[] {
  return [
    { label: 'Alto', value: piece.dimensions.heightCm, unit: 'cm' },
    { label: 'Ancho', value: piece.dimensions.widthCm, unit: 'cm' },
    { label: 'Profundidad', value: piece.dimensions.depthCm, unit: 'cm' },
    { label: 'Diámetro', value: piece.dimensions.diameterCm, unit: 'cm' },
    { label: 'Peso', value: piece.weightGrams, unit: 'g' },
  ].filter((measure): measure is MeasureLine => measure.value != null);
}

const resolvePiece = cache(async (slugAndId: string): Promise<CeramicPiece | null> => {
  const shortId = parseShortId(slugAndId);
  if (!shortId) return null;
  return getPieceByShortId(shortId);
});

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slugAndId } = await params;
  const piece = await resolvePiece(slugAndId);

  if (!piece) {
    return { title: 'Pieza no encontrada' };
  }

  const title = `${piece.title} — Artesanía en Cerámica y Madera`;
  const description =
    piece.description ?? `${piece.title}: pieza hecha a mano con amor en nuestro taller.`;
  const firstImage = piece.images[0];

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      ...(firstImage ? { images: [{ url: firstImage.url, alt: firstImage.alt }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function PieceDetailPage({ params }: PageProps) {
  const { slugAndId } = await params;
  const piece = await resolvePiece(slugAndId);

  if (!piece) notFound();

  const canonical = buildPieceSlugAndId(piece);
  if (slugAndId !== canonical) permanentRedirect(`/piezas/${canonical}`);

  const measures = buildMeasures(piece);
  const canInquire = piece.status === 'active' || piece.status === 'reserved';

  return (
    <section
      id="pieza-detalle"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16"
    >
      <Link
        href="/piezas"
        className="inline-flex items-center gap-2 text-sm font-medium text-gres-muted hover:text-gres-glaze transition-colors mb-8 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
      >
        <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
        Volver a las piezas
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-7">
          <PieceMediaCarousel piece={piece} variant="detail" />
        </div>
        <div className="lg:col-span-5 space-y-5">
          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-gres-ink leading-tight">
            {piece.title}
          </h1>
          <p className="text-lg font-semibold text-gres-ink tabular-nums">
            {piece.price != null ? `${piece.price.toFixed(2)} USD` : '—'}
          </p>
          {piece.description && (
            <p className="text-gres-muted leading-relaxed">{piece.description}</p>
          )}
          {measures.length > 0 && (
            <dl className="space-y-1.5 text-sm text-gres-ink">
              {measures.map((measure) => (
                <div key={measure.label} className="flex items-baseline gap-2">
                  <dt className="text-gres-muted">{measure.label}</dt>
                  <dd className="tabular-nums">
                    {measure.value} {measure.unit}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {canInquire && <PieceInquiryButton piece={piece} />}
        </div>
      </div>
    </section>
  );
}
