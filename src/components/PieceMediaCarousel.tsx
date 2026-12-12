import { ChevronLeft, ChevronRight, ImageOff } from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import type { CeramicPiece } from '../types/ceramic';

interface PieceMediaCarouselProps {
  piece: CeramicPiece;
  variant?: 'card' | 'modal';
}

interface MediaSlide {
  src: string;
  alt: string;
}

export function PieceMediaCarousel({ piece, variant = 'card' }: PieceMediaCarouselProps) {
  const slides = useMemo<MediaSlide[]>(
    () =>
      piece.images.map((src, index) => ({
        src,
        alt: `${piece.title} — foto ${index + 1}`,
      })),
    [piece.images, piece.title]
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [failedUrls, setFailedUrls] = useState<Record<string, true>>({});
  const trackRef = useRef<HTMLDivElement>(null);

  const safeIndex = slides.length > 0 ? Math.min(activeIndex, slides.length - 1) : 0;
  const activeIndexRef = useRef(safeIndex);
  activeIndexRef.current = safeIndex;

  const hasMultiple = slides.length > 1;
  const isFirst = safeIndex === 0;
  const isLast = safeIndex >= slides.length - 1;

  useEffect(() => {
    setActiveIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [piece.id]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || !hasMultiple || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => {
      el.scrollTo({
        left: activeIndexRef.current * el.clientWidth,
        behavior: 'auto',
      });
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMultiple]);

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0 || slides.length === 0) return;

    const nextIndex = Math.round(el.scrollLeft / el.clientWidth);
    const clamped = Math.max(0, Math.min(slides.length - 1, nextIndex));
    setActiveIndex((prev) => (prev === clamped ? prev : clamped));
  };

  const scrollToIndex = (targetIndex: number) => {
    if (slides.length === 0) return;
    const clamped = Math.max(0, Math.min(slides.length - 1, targetIndex));
    const el = trackRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    el.scrollTo({
      left: clamped * el.clientWidth,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
    setActiveIndex(clamped);
  };

  const handlePrev = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    if (!isFirst) {
      scrollToIndex(safeIndex - 1);
    }
  };

  const handleNext = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    if (!isLast) {
      scrollToIndex(safeIndex + 1);
    }
  };

  const containerClassName =
    variant === 'modal'
      ? 'aspect-[4/3] w-full rounded-2xl bg-gradient-to-b from-[#EFE7DA] to-[#E5D9C5] border border-gres-border relative overflow-hidden flex items-center justify-center'
      : 'aspect-[4/3] bg-gradient-to-b from-[#EFE7DA] to-[#E5D9C5] border-b border-gres-border/70 relative overflow-hidden flex items-center justify-center';

  const renderFallback = () => (
    <div
      className={`w-full h-full p-6 flex flex-col items-center justify-center gap-2 text-center text-gres-muted ${
        variant === 'card' ? 'organic-card-media' : ''
      }`}
    >
      <ImageOff className="w-6 h-6 opacity-60" strokeWidth={1.5} aria-hidden="true" />
      <span className="font-serif text-sm text-gres-ink">{piece.title}</span>
    </div>
  );

  const renderSlideContent = (slide: MediaSlide, index: number) => {
    if (failedUrls[slide.src]) {
      return renderFallback();
    }

    return (
      <img
        src={slide.src}
        alt={slide.alt}
        draggable={false}
        referrerPolicy="no-referrer"
        loading={variant === 'modal' || index <= safeIndex + 1 ? 'eager' : 'lazy'}
        onError={() =>
          setFailedUrls((prev) => ({
            ...prev,
            [slide.src]: true,
          }))
        }
        className={`w-full h-full object-cover select-none ${
          variant === 'card' ? 'organic-card-media' : ''
        }`}
      />
    );
  };

  if (slides.length === 0) {
    return <div className={containerClassName}>{renderFallback()}</div>;
  }

  if (!hasMultiple) {
    return <div className={containerClassName}>{renderSlideContent(slides[0], 0)}</div>;
  }

  return (
    <div className={containerClassName}>
      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        aria-roledescription="carrusel"
        aria-label={`Galería de ${piece.title}`}
        className="flex w-full h-full overflow-x-auto snap-x snap-mandatory overscroll-x-contain [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, index) => (
          <div
            key={slide.src}
            className="w-full h-full shrink-0 snap-center snap-always overflow-hidden flex items-center justify-center"
          >
            {renderSlideContent(slide, index)}
          </div>
        ))}
      </div>

      <button
        type="button"
        disabled={isFirst}
        onClick={handlePrev}
        aria-label={`Foto anterior de ${piece.title}`}
        className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-gres-bg/70 hover:bg-gres-bg/95 backdrop-blur-xs border border-gres-border/80 text-gres-ink/70 hover:text-gres-glaze disabled:opacity-30 disabled:cursor-default disabled:hover:bg-gres-bg/70 disabled:hover:text-gres-ink/70 flex items-center justify-center shadow-xs transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
      >
        <ChevronLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
      </button>

      <button
        type="button"
        disabled={isLast}
        onClick={handleNext}
        aria-label={`Siguiente foto de ${piece.title}`}
        className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-gres-bg/70 hover:bg-gres-bg/95 backdrop-blur-xs border border-gres-border/80 text-gres-ink/70 hover:text-gres-glaze disabled:opacity-30 disabled:cursor-default disabled:hover:bg-gres-bg/70 disabled:hover:text-gres-ink/70 flex items-center justify-center shadow-xs transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
      >
        <ChevronRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
      </button>

      <div
        className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-2 py-1 rounded-full bg-gres-bg/60 backdrop-blur-xs border border-gres-border/60"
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
                scrollToIndex(index);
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
    </div>
  );
}
