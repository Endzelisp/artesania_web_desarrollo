export type PieceCategory = 'botanica' | 'ludica' | 'utilitaria';

export type PieceFilter = 'all' | PieceCategory;

export type AccentBgClass =
  | 'bg-gres-muted'
  | 'bg-gres-glaze'
  | 'bg-gres-heart'
  | 'bg-gres-cobalt';

export type SwatchClass =
  | 'bg-[#2F7A78]'
  | 'bg-[#2B5B84]'
  | 'bg-[#C85A48]'
  | 'bg-[#E5D9C5] border border-gres-border';

export type BadgeClass = 'text-white/90 bg-black/20' | 'text-gres-ink bg-white/60';

export interface CeramicPiece {
  id: string;
  title: string;
  category: PieceCategory;
  categoryLabel: string;
  glaze: string;
  technique: string;
  dimensions: string;
  price: number;
  accentBgClass: AccentBgClass;
  images: string[];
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
