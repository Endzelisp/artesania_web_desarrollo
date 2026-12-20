export type FilterTag = 'botanica' | 'ludica' | 'utilitaria';

export type PieceFilter = 'all' | FilterTag;

export type SwatchClass =
  | 'bg-[#2F7A78]'
  | 'bg-[#2B5B84]'
  | 'bg-[#C85A48]'
  | 'bg-[#E5D9C5] border border-gres-border';

export type BadgeClass = 'text-white/90 bg-black/20' | 'text-gres-ink bg-white/60';

export interface PieceImage {
  url: string;
  alt: string;
}

export interface CeramicPiece {
  id: string;
  shortId: string;
  title: string;
  description: string | null;
  tags: string[];
  dimensions: string | null;
  price: number;
  createdAt: string;
  images: PieceImage[];
}

export interface FilterOption {
  value: PieceFilter;
  label: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface GlazeSample {
  name: string;
  finish: string;
  description: string;
  swatchClass: SwatchClass;
  badgeClass: BadgeClass;
}

export type InquiryType = 'pregunta' | 'encargo-medida' | 'regalo';
