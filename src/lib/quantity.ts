// Shared integer-field helpers for the publication and quantity dialogs.

export function sanitizeInteger(raw: string): string {
  return raw.replace(/-/g, '');
}

export function quantityError(value: string): string | null {
  const trimmed = value.trim();
  if (trimmed === '') return null;
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed) || !Number.isInteger(parsed) || parsed < 0) {
    return 'Debe ser un número entero.';
  }
  return null;
}
