import type { PieceTag } from '../types/ceramic';

export const FILTER_SEARCH_PARAM = 'filtro';
export const ALL_PIECES_FILTER = 'all';

export interface PieceFilterOption {
  value: string;
  label: string;
}

export function buildFilterOptions(tags: PieceTag[]): PieceFilterOption[] {
  return [
    { value: ALL_PIECES_FILTER, label: 'Todas las piezas' },
    ...tags.map((tag) => ({ value: tag.slug, label: tag.name })),
  ];
}

export function parsePieceFilter(raw: string | string[] | undefined, tags: PieceTag[]): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!value) return ALL_PIECES_FILTER;
  return tags.some((tag) => tag.slug === value) ? value : ALL_PIECES_FILTER;
}

export function buildPiezasHref(filter: string): string {
  return filter === ALL_PIECES_FILTER ? '/piezas' : `/piezas?${FILTER_SEARCH_PARAM}=${filter}`;
}
