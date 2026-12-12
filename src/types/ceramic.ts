export type PieceCategory = 'botanica' | 'ludica' | 'utilitaria';

export type PieceFilter = 'all' | PieceCategory;

export interface CeramicPiece {
  id: string;
  title: string;
  category: PieceCategory;
  categoryLabel: string;
  glaze: string;
  technique: string;
  dimensions: string;
  price: number;
  createAt: string;
  accentBgClass: string;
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
  numberColorClass: string;
}

export interface GlazeSample {
  name: string;
  finish: string;
  description: string;
  swatchClass: string;
  badgeClass: string;
}

export type InquiryType = 'pregunta' | 'encargo-medida' | 'regalo';

export type NavRoute =
  | '/'
  | '/piezas'
  | '/nosotros'
  | '/lista-de-deseos'
  | '/encuentra-tu-pieza';
