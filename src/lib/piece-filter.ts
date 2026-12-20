import { FILTER_OPTIONS } from '../data/pieces';
import type { PieceFilter } from '../types/ceramic';

export const FILTER_SEARCH_PARAM = 'filtro';

export function parsePieceFilter(raw: string | string[] | undefined): PieceFilter {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const match = FILTER_OPTIONS.find((option) => option.value === value);
  return match ? match.value : 'all';
}

export function buildPiezasHref(filter: PieceFilter): string {
  return filter === 'all' ? '/piezas' : `/piezas?${FILTER_SEARCH_PARAM}=${filter}`;
}
