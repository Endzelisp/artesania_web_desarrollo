'use client';

import { ImageOff } from 'lucide-react';
import { useState } from 'react';

interface HeroImageProps {
  src: string;
  alt: string;
  title: string;
}

export function HeroImage({ src, alt, title }: HeroImageProps) {
  const [hasImageError, setHasImageError] = useState(false);

  return (
    <div className="aspect-[4/3] w-full rounded-2xl relative overflow-hidden flex items-center justify-center hero-soft-edges">
      {src && !hasImageError ? (
        <img
          src={src}
          alt={alt}
          loading="eager"
          referrerPolicy="no-referrer"
          onError={() => setHasImageError(true)}
          className="w-full h-full object-cover select-none"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-b from-[#EFE7DA] to-[#E2D6C3] flex flex-col items-center justify-center gap-2 p-6 text-center text-gres-muted">
          <ImageOff className="w-7 h-7 opacity-60" strokeWidth={1.5} aria-hidden="true" />
          <span className="font-serif text-base text-gres-ink">{title}</span>
        </div>
      )}
    </div>
  );
}
