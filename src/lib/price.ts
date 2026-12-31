// Shared numeric-field helpers for the publication and price dialogs.

export function sanitizeNumeric(raw: string): string {
  return raw.replace(/-/g, '').replace(/,/g, '.');
}

export function parseNumeric(value: string): number | null {
  const trimmed = value.trim();
  if (trimmed === '') return null;
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : null;
}

export function decimalPlaces(value: string): number {
  const dot = value.indexOf('.');
  return dot === -1 ? 0 : value.length - dot - 1;
}

export function priceError(value: string): string | null {
  if (value.trim() === '') return null;
  const parsed = parseNumeric(value);
  if (parsed == null || parsed < 0) return 'Debe ser un número válido.';
  if (decimalPlaces(value) > 2) return 'Máximo 2 decimales.';
  return null;
}
