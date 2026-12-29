import type { PieceStatus } from './ceramic';

export interface PieceImageRow {
  url: string;
  imagekit_file_id: string | null;
  position: number;
  alt: string | null;
}

export interface PieceRow {
  id: string;
  short_id: string;
  title: string | null;
  short_description: string | null;
  description: string | null;
  quantity: number;
  height_cm: number | null;
  width_cm: number | null;
  depth_cm: number | null;
  diameter_cm: number | null;
  weight_g: number | null;
  price: number | null;
  status: PieceStatus;
  created_at: string;
  updated_at: string | null;
  piece_images: PieceImageRow[];
}

export interface TagRow {
  id: string;
  name: string;
  slug: string;
}

export interface PieceTagRow {
  piece_id: string;
  tag_id: string;
}
