export type PieceStatus = 'draft' | 'published';

export interface PieceImageRow {
  url: string;
  position: number;
  alt: string | null;
}

export interface PieceRow {
  id: string;
  short_id: string;
  title: string;
  description: string | null;
  tags: string[];
  dimensions: string | null;
  price: number;
  status: PieceStatus;
  created_at: string;
  piece_images: PieceImageRow[];
}
