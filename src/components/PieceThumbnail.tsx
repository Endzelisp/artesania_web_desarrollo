'use client';

import { Image as ImageIcon } from 'lucide-react';
import { useState } from 'react';

interface PieceThumbnailProps {
  src: string | null;
}

export function PieceThumbnail({ src }: PieceThumbnailProps) {
  const [failed, setFailed] = useState(false);

  return (
    <span
      aria-hidden="true"
      className="w-10 h-10 shrink-0 rounded-lg bg-gres-elevated border border-gres-border overflow-hidden flex items-center justify-center text-gres-muted"
    >
      {!src || failed ? (
        <ImageIcon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <img
          src={src}
          alt=""
          loading="lazy"
          draggable={false}
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
        />
      )}
    </span>
  );
}
