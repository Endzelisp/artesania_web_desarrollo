import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, useState, type MouseEvent } from 'react';
import type { ArtworkView, CeramicPiece } from '../types/ceramic';
import { PieceArtwork } from './PieceArtwork';

interface PieceMediaCarouselProps {
  piece: CeramicPiece;
  variant?: 'card' | 'modal';
}

type MediaSlide =
  | { kind: 'image'; src: string; alt: string }
  | { kind: 'svg'; view: ArtworkView };

export function PieceMediaCarousel({ piece, variant = 'card' }: PieceMediaCarouselProps) {
  const slides = useMemo<MediaSlide[]>(() => {
    if (piece.images && piece.images.length > 0) {
      return piece.images.map((src, index) => ({
        kind: 'image',
        src,
        alt: `${piece.title} — foto ${index + 1}`,
      }));
    }

    const views: ArtworkView[] =
      piece.previewViews && piece.previewViews.length > 0 ? piece.previewViews : ['main'];

    return views.map((view) => ({
      kind: 'svg',
      view,
    }));
  }, [piece.images, piece.previewViews, piece.title]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [failedUrls, setFailedUrls] = useState<Record<string, true>>({});
  const safeIndex = activeIndex < slides.length ? activeIndex : 0;
  const activeSlide = slides[safeIndex];
  const hasMultiple = slides.length > 1;

  const handlePrev = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const containerClassName =
    variant === 'modal'
      ? 'aspect-[4/3] w-full rounded-2xl bg-gradient-to-b from-[#EFE7DA] to-[#E5D9C5] border border-gres-border relative overflow-hidden flex items-center justify-center'
      : 'aspect-[4/3] bg-gradient-to-b from-[#EFE7DA] to-[#E5D9C5] border-b border-gres-border/70 relative overflow-hidden flex items-center justify-center';

  const isFailedImage = activeSlide.kind === 'image' && Boolean(failedUrls[activeSlide.src]);

  return (
    <div className={containerClassName}>
      {activeSlide.kind === 'image' && !isFailedImage ? (
        <img
          src={activeSlide.src}
          alt={activeSlide.alt}
          referrerPolicy="no-referrer"
          loading={variant === 'modal' ? 'eager' : 'lazy'}
          onError={() =>
            setFailedUrls((prev) => ({
              ...prev,
              [activeSlide.src]: true,
            }))
          }
          className={`w-full h-full object-cover ${
            variant === 'card' ? 'transition-transform duration-500 group-hover:scale-105' : ''
          }`}
        />
      ) : (
        <div
          className={`w-full h-full p-5 ${
            variant === 'card' ? 'transition-transform duration-500 group-hover:scale-105' : ''
          }`}
        >
          <PieceArtwork
            type={piece.illustrationType}
            title={piece.title}
            view={activeSlide.kind === 'svg' ? activeSlide.view : 'main'}
          />
        </div>
      )}

      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label={`Foto anterior de ${piece.title}`}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gres-bg/65 hover:bg-gres-bg/95 backdrop-blur-xs border border-gres-border/80 text-gres-ink/65 hover:text-gres-glaze flex items-center justify-center shadow-xs transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label={`Siguiente foto de ${piece.title}`}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gres-bg/65 hover:bg-gres-bg/95 backdrop-blur-xs border border-gres-border/80 text-gres-ink/65 hover:text-gres-glaze flex items-center justify-center shadow-xs transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <div
            className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-2 py-1 rounded-full bg-gres-bg/55 backdrop-blur-xs border border-gres-border/60"
            aria-label="Indicador de fotos"
          >
            {slides.map((_, index) => {
              const isCurrent = index === safeIndex;
              return (
                <button
                  key={index}
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setActiveIndex(index);
                  }}
                  aria-label={`Ver foto ${index + 1} de ${slides.length}`}
                  aria-current={isCurrent ? 'true' : undefined}
                  className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    isCurrent
                      ? 'w-3 bg-gres-glaze/85'
                      : 'w-1.5 bg-gres-ink/25 hover:bg-gres-ink/45'
                  }`}
                />
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
