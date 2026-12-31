export type PieceStatus = 'draft' | 'active' | 'paused' | 'reserved' | 'sold';

export interface PieceImage {
  url: string;
  imagekitFileId: string | null;
  alt: string;
}

export interface PieceTag {
  id: string;
  name: string;
  slug: string;
}

export interface PieceDimensions {
  heightCm: number | null;
  widthCm: number | null;
  depthCm: number | null;
  diameterCm: number | null;
}

// shortDescription is required to publish (max 80 characters), but drafts may be
// incomplete: title, shortDescription and price can be null until they are filled.
export interface CeramicPiece {
  id: string;
  shortId: string;
  title: string | null;
  shortDescription: string | null;
  description: string | null;
  quantity: number;
  dimensions: PieceDimensions;
  weightGrams: number | null;
  price: number | null;
  status: PieceStatus;
  createdAt: string;
  updatedAt: string | null;
  images: PieceImage[];
  tags: PieceTag[];
}

export type InquiryType = 'pregunta' | 'encargo-medida' | 'regalo';
