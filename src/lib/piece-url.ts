import type { CeramicPiece } from '../types/ceramic';

const FALLBACK_SLUG = 'pieza';
const SHORT_ID_SUFFIX = /-([a-z0-9]{6})$/;

export function slugify(text: string): string {
  // NFD + removing combining marks strips accents and turns "ñ" into "n".
  const slug = text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, 60)
    .replace(/^-+|-+$/g, '');
  // FALLBACK_SLUG is the last line of defense for titles with no usable letters or digits (e.g. only emojis).
  return slug || FALLBACK_SLUG;
}

export function buildPieceSlugAndId(piece: Pick<CeramicPiece, 'title' | 'shortId'>): string {
  return `${slugify(piece.title ?? '')}-${piece.shortId}`;
}

export function buildPieceHref(piece: Pick<CeramicPiece, 'title' | 'shortId'>): string {
  return `/piezas/${buildPieceSlugAndId(piece)}`;
}

export function parseShortId(slugAndId: string): string | null {
  // Short ids never contain "-", so splitting on the last hyphen is safe.
  const match = SHORT_ID_SUFFIX.exec(slugAndId);
  return match ? match[1] : null;
}
