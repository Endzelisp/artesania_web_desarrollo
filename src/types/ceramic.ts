export type PieceCategory = 'botanica' | 'ludica' | 'utilitaria';

export type PieceFilter = 'all' | PieceCategory;

export type IllustrationType =
  | 'vase'
  | 'mug-heart'
  | 'cup-botanical'
  | 'owl'
  | 'bowl'
  | 'mug-flower';

export interface CeramicPiece {
  id: string;
  title: string;
  category: PieceCategory;
  categoryLabel: string;
  glaze: string;
  technique: string;
  dimensions: string;
  accentColor: string;
  accentBgClass: string;
  secondaryColor: string;
  illustrationType: IllustrationType;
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

export type InquiryType = 'pieza-catalogo' | 'encargo-medida' | 'regalo';

export type NavRoute = '/' | '/piezas' | '/nosotros' | '/encuentra-tu-pieza';
