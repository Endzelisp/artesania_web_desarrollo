'use server';

import { randomInt } from 'node:crypto';
import { revalidatePath } from 'next/cache';
import { ADMIN_SESSION_REQUIRED, isAdmin } from '../../lib/auth';
import { deleteImageKitFile } from '../../lib/imagekit';
import { slugify } from '../../lib/piece-url';
import { getSupabase } from '../../lib/supabase';
import type { PieceStatus } from '../../types/ceramic';

const MAX_SHORT_DESCRIPTION = 80;
const MAX_PRICE = 99_999_999.99;
const MAX_MEASURE = 9999.9;
const MAX_INT = 2_147_483_647;
const MAX_PHOTOS = 20;
const MAX_TAGS = 50;
const INVALID = Symbol('invalid');

export interface CreatePieceInput {
  title: string;
  shortDescription: string;
  description: string;
  price: number | null;
  quantity: number;
  heightCm: number | null;
  widthCm: number | null;
  depthCm: number | null;
  diameterCm: number | null;
  weightGrams: number | null;
  status: PieceStatus;
  photos: Array<{ url: string; fileId: string }>;
  tags: string[];
}

export type CreatePieceResult =
  | { ok: true; warning: null }
  | { ok: false; error: string; sessionExpired?: boolean };

interface NormalizedPiece {
  title: string | null;
  short_description: string | null;
  description: string | null;
  price: number | null;
  quantity: number;
  height_cm: number | null;
  width_cm: number | null;
  depth_cm: number | null;
  diameter_cm: number | null;
  weight_g: number | null;
  status: PieceStatus;
}

type Validated =
  | {
      ok: true;
      piece: NormalizedPiece;
      photos: Array<{ url: string; fileId: string }>;
      tags: Array<{ name: string; slug: string }>;
    }
  | { ok: false; error: string; sessionExpired?: boolean };

function generateShortId(): string {
  return randomInt(0, 36 ** 6).toString(36).padStart(6, '0');
}

function asText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function asMeasure(value: unknown): number | null | typeof INVALID {
  if (value == null) return null;
  if (typeof value !== 'number' || !Number.isFinite(value)) return INVALID;
  if (value <= 0 || value > MAX_MEASURE) return INVALID;
  return value;
}

function asWeight(value: unknown): number | null | typeof INVALID {
  if (value == null) return null;
  if (typeof value !== 'number' || !Number.isInteger(value)) return INVALID;
  if (value <= 0 || value > MAX_INT) return INVALID;
  return value;
}

function asPrice(value: unknown): number | null | typeof INVALID {
  if (value == null) return null;
  if (typeof value !== 'number' || !Number.isFinite(value)) return INVALID;
  if (value < 0 || value > MAX_PRICE) return INVALID;
  return value;
}

function validate(input: CreatePieceInput, allowSold: boolean): Validated {
  const title = asText(input.title);
  const shortDescription = asText(input.shortDescription);
  const description = asText(input.description);

  if (shortDescription.length > MAX_SHORT_DESCRIPTION) {
    return { ok: false, error: 'La descripción corta no puede superar los 80 caracteres.' };
  }

  const price = asPrice(input.price);
  if (price === INVALID) return { ok: false, error: 'El precio no es válido.' };

  if (
    typeof input.quantity !== 'number' ||
    !Number.isInteger(input.quantity) ||
    input.quantity < 0 ||
    input.quantity > MAX_INT
  ) {
    return { ok: false, error: 'La cantidad no es válida.' };
  }

  const heightCm = asMeasure(input.heightCm);
  if (heightCm === INVALID) return { ok: false, error: 'La medida Alto no es válida.' };
  const widthCm = asMeasure(input.widthCm);
  if (widthCm === INVALID) return { ok: false, error: 'La medida Ancho no es válida.' };
  const depthCm = asMeasure(input.depthCm);
  if (depthCm === INVALID) return { ok: false, error: 'La medida Profundidad no es válida.' };
  const diameterCm = asMeasure(input.diameterCm);
  if (diameterCm === INVALID) return { ok: false, error: 'La medida Diámetro no es válida.' };
  const weightGrams = asWeight(input.weightGrams);
  if (weightGrams === INVALID) return { ok: false, error: 'El peso no es válido.' };

  const status = input.status;
  const allowedStatuses = allowSold
    ? ['draft', 'active', 'paused', 'reserved', 'sold']
    : ['draft', 'active', 'paused', 'reserved'];
  if (typeof status !== 'string' || !allowedStatuses.includes(status)) {
    return { ok: false, error: 'El estado no es válido.' };
  }

  const publishing = status !== 'draft';
  if (publishing && title === '') {
    return { ok: false, error: 'Falta el título para publicar la pieza.' };
  }
  if (publishing && shortDescription === '') {
    return { ok: false, error: 'Falta la descripción corta para publicar la pieza.' };
  }
  if (publishing && price == null) {
    return { ok: false, error: 'Falta el precio para publicar la pieza.' };
  }
  if ((status === 'active' || status === 'reserved') && input.quantity === 0) {
    return { ok: false, error: 'Una pieza sin stock no puede estar activa ni reservada.' };
  }

  const rawPhotos = Array.isArray(input.photos) ? input.photos : [];
  if (rawPhotos.length > MAX_PHOTOS) {
    return { ok: false, error: `No se pueden subir más de ${MAX_PHOTOS} fotos por pieza.` };
  }
  const photos: Array<{ url: string; fileId: string }> = [];
  for (const photo of rawPhotos) {
    const url = typeof photo?.url === 'string' ? photo.url : '';
    const fileId = typeof photo?.fileId === 'string' ? photo.fileId : '';
    if (!url.startsWith('https://') || url.length > 2048) {
      return { ok: false, error: 'Una foto tiene una dirección no válida.' };
    }
    if (fileId === '' || fileId.length > 256) {
      return { ok: false, error: 'Una foto no tiene identificador válido.' };
    }
    photos.push({ url, fileId });
  }

  const rawTags = Array.isArray(input.tags) ? input.tags : [];
  if (rawTags.length > MAX_TAGS) {
    return { ok: false, error: `No se pueden añadir más de ${MAX_TAGS} etiquetas.` };
  }
  const tags: Array<{ name: string; slug: string }> = [];
  const seen = new Set<string>();
  for (const raw of rawTags) {
    const name = asText(raw);
    if (name === '') return { ok: false, error: 'Una etiqueta no puede estar vacía.' };
    const slug = slugify(name);
    if (slug === 'all') return { ok: false, error: '"all" no es una etiqueta válida.' };
    if (seen.has(slug)) continue;
    seen.add(slug);
    tags.push({ name, slug });
  }

  return {
    ok: true,
    piece: {
      title: title === '' ? null : title,
      short_description: shortDescription === '' ? null : shortDescription,
      description: description === '' ? null : description,
      price,
      quantity: input.quantity,
      height_cm: heightCm,
      width_cm: widthCm,
      depth_cm: depthCm,
      diameter_cm: diameterCm,
      weight_g: weightGrams,
      status,
    },
    photos,
    tags,
  };
}

type SupabaseClientInstance = ReturnType<typeof getSupabase>;

async function insertPiece(
  supabase: SupabaseClientInstance,
  piece: NormalizedPiece
): Promise<string> {
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const shortId = generateShortId();
    const { data, error } = await supabase
      .from('pieces')
      .insert({ ...piece, short_id: shortId })
      .select('id')
      .single();

    if (error) {
      // 23505 = unique_violation: a short_id collision. Try another id.
      if (error.code === '23505') continue;
      throw new Error('No se pudo crear la pieza.');
    }
    return data.id;
  }
  throw new Error('No se pudo crear la pieza: identificador repetido.');
}

async function cleanupUploadedFiles(photos: Array<{ fileId: string }>): Promise<void> {
  await Promise.allSettled(photos.map((photo) => deleteImageKitFile(photo.fileId)));
}

function revalidatePiecePages(): void {
  revalidatePath('/admin');
  revalidatePath('/piezas', 'page');
  revalidatePath('/piezas/[slugAndId]', 'page');
  revalidatePath('/', 'page');
  revalidatePath('/lista-de-deseos', 'page');
  revalidatePath('/encuentra-tu-pieza', 'page');
}

export async function createPiece(input: CreatePieceInput): Promise<CreatePieceResult> {
  if (!(await isAdmin())) {
    return { ok: false, error: ADMIN_SESSION_REQUIRED, sessionExpired: true };
  }

  const result = validate(input, false);
  if (!result.ok) {
    // The client uploads photos before calling this action; drop them if the
    // payload does not pass server validation.
    await cleanupUploadedFiles(Array.isArray(input.photos) ? input.photos : []);
    return { ok: false, error: result.error };
  }

  let pieceId: string | null = null;

  try {
    const supabase = getSupabase();
    const id = await insertPiece(supabase, result.piece);
    pieceId = id;

    if (result.photos.length > 0) {
      const { error } = await supabase.from('piece_images').insert(
        result.photos.map((photo, index) => ({
          piece_id: id,
          url: photo.url,
          imagekit_file_id: photo.fileId,
          position: index,
        }))
      );
      if (error) throw new Error('No se pudieron guardar las fotos.');
    }

    if (result.tags.length > 0) {
      const { error: upsertError } = await supabase
        .from('tags')
        .upsert(result.tags, { onConflict: 'slug', ignoreDuplicates: true });
      if (upsertError) throw new Error('No se pudieron guardar las etiquetas.');

      const { data: tagRows, error: selectError } = await supabase
        .from('tags')
        .select('id, slug')
        .in('slug', result.tags.map((tag) => tag.slug));
      if (selectError) throw new Error('No se pudieron guardar las etiquetas.');

      const slugToId = new Map((tagRows ?? []).map((row) => [row.slug, row.id]));
      const links = result.tags
        .map((tag) => slugToId.get(tag.slug))
        .filter((tagId): tagId is string => tagId != null)
        .map((tagId) => ({ piece_id: id, tag_id: tagId }));

      if (links.length > 0) {
        const { error: linkError } = await supabase.from('piece_tags').insert(links);
        if (linkError) throw new Error('No se pudieron guardar las etiquetas.');
      }
    }

    revalidatePath('/admin');
    return { ok: true, warning: null };
  } catch (error) {
    // Roll the piece back (images and tags cascade) and drop the uploaded files
    // so a failure leaves no partial piece or orphaned photos behind.
    if (pieceId) {
      await getSupabase().from('pieces').delete().eq('id', pieceId);
    }
    await cleanupUploadedFiles(result.photos);
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'No se pudo guardar la pieza.',
    };
  }
}

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MAX_DELETE = 100;

export type DeletePiecesResult =
  | { ok: true; warning: string | null }
  | { ok: false; error: string; sessionExpired?: boolean };

export async function deletePieces(ids: string[]): Promise<DeletePiecesResult> {
  if (!(await isAdmin())) {
    return { ok: false, error: ADMIN_SESSION_REQUIRED, sessionExpired: true };
  }

  if (!Array.isArray(ids) || ids.length === 0) {
    return { ok: false, error: 'No se indicó ninguna pieza para eliminar.' };
  }
  const uniqueIds = [...new Set(ids)];
  if (uniqueIds.length > MAX_DELETE) {
    return { ok: false, error: `No se pueden eliminar más de ${MAX_DELETE} piezas a la vez.` };
  }
  for (const id of uniqueIds) {
    if (typeof id !== 'string' || !UUID_PATTERN.test(id)) {
      return { ok: false, error: 'Uno de los identificadores de pieza no es válido.' };
    }
  }

  const supabase = getSupabase();

  // Read the stored file ids (and labels for the warning) BEFORE deleting rows.
  const [imagesResult, piecesResult] = await Promise.all([
    supabase.from('piece_images').select('piece_id, imagekit_file_id').in('piece_id', uniqueIds),
    supabase.from('pieces').select('id, title, short_id').in('id', uniqueIds),
  ]);
  if (imagesResult.error || piecesResult.error) {
    return { ok: false, error: 'No se pudieron leer las piezas antes de eliminarlas.' };
  }

  const fileIdsByPiece = new Map<string, string[]>();
  for (const image of imagesResult.data ?? []) {
    if (!image.imagekit_file_id) continue;
    const list = fileIdsByPiece.get(image.piece_id) ?? [];
    list.push(image.imagekit_file_id);
    fileIdsByPiece.set(image.piece_id, list);
  }
  const labelById = new Map<string, string>();
  for (const piece of piecesResult.data ?? []) {
    labelById.set(piece.id, piece.title ?? piece.short_id);
  }

  // Delete the rows first (image and tag links cascade), then the ImageKit files.
  const { error: deleteError } = await supabase.from('pieces').delete().in('id', uniqueIds);
  if (deleteError) {
    return { ok: false, error: 'No se pudieron eliminar las piezas.' };
  }

  const deletions = [...fileIdsByPiece.entries()].flatMap(([pieceId, fileIds]) =>
    fileIds.map((fileId) => ({ pieceId, fileId }))
  );
  const results = await Promise.allSettled(
    deletions.map(({ fileId }) => deleteImageKitFile(fileId))
  );

  const failedPieceIds = new Set<string>();
  results.forEach((result, index) => {
    if (result.status === 'rejected') {
      failedPieceIds.add(deletions[index].pieceId);
    }
  });

  revalidatePath('/admin');

  if (failedPieceIds.size > 0) {
    const names = [...failedPieceIds].map((id) => `«${labelById.get(id) ?? 'pieza'}»`);
    const subject = names.length === 1 ? 'La pieza' : 'Las piezas';
    const verb = names.length === 1 ? 'se eliminó' : 'se eliminaron';
    return {
      ok: true,
      warning: `${subject} ${verb}, pero quedaron fotos sin borrar en ImageKit de ${names.join(', ')}.`,
    };
  }

  return { ok: true, warning: null };
}

export interface UpdatePieceInput extends CreatePieceInput {
  id: string;
}

export type UpdatePieceResult =
  | { ok: true; warning: string | null }
  | { ok: false; error: string; sessionExpired?: boolean };

function rawPhotoFileIds(photos: unknown): string[] {
  if (!Array.isArray(photos)) return [];
  return photos
    .map((photo) =>
      photo && typeof photo === 'object' && 'fileId' in photo
        ? (photo as { fileId: unknown }).fileId
        : null
    )
    .filter((fileId): fileId is string => typeof fileId === 'string' && fileId !== '');
}

export async function updatePiece(input: UpdatePieceInput): Promise<UpdatePieceResult> {
  if (!(await isAdmin())) {
    return { ok: false, error: ADMIN_SESSION_REQUIRED, sessionExpired: true };
  }

  if (typeof input?.id !== 'string' || !UUID_PATTERN.test(input.id)) {
    return { ok: false, error: 'El identificador de la pieza no es válido.' };
  }

  let supabase: SupabaseClientInstance;
  try {
    supabase = getSupabase();
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'No se pudo conectar con la base de datos.',
    };
  }

  // Read the current file ids BEFORE any write so we can tell which photos are
  // new uploads and which are removed, without trusting the client.
  const { data: existingImages, error: readError } = await supabase
    .from('piece_images')
    .select('imagekit_file_id')
    .eq('piece_id', input.id);
  if (readError) {
    return { ok: false, error: 'No se pudieron leer las fotos actuales de la pieza.' };
  }
  const oldFileIds = new Set(
    (existingImages ?? [])
      .map((image) => image.imagekit_file_id)
      .filter((fileId): fileId is string => fileId != null)
  );

  const result = validate(input, true);
  if (!result.ok) {
    const added = rawPhotoFileIds(input.photos).filter((fileId) => !oldFileIds.has(fileId));
    await Promise.allSettled(added.map((fileId) => deleteImageKitFile(fileId)));
    return { ok: false, error: result.error };
  }

  const newFileIds = result.photos.map((photo) => photo.fileId);
  const newFileIdSet = new Set(newFileIds);
  const added = newFileIds.filter((fileId) => !oldFileIds.has(fileId));
  const removed = [...oldFileIds].filter((fileId) => !newFileIdSet.has(fileId));

  const { error: rpcError } = await supabase.rpc('update_piece', {
    p_id: input.id,
    p_title: result.piece.title,
    p_short_description: result.piece.short_description,
    p_description: result.piece.description,
    p_price: result.piece.price,
    p_quantity: result.piece.quantity,
    p_height_cm: result.piece.height_cm,
    p_width_cm: result.piece.width_cm,
    p_depth_cm: result.piece.depth_cm,
    p_diameter_cm: result.piece.diameter_cm,
    p_weight_g: result.piece.weight_g,
    p_status: result.piece.status,
    p_photos: result.photos.map((photo) => ({ url: photo.url, file_id: photo.fileId })),
    p_tags: result.tags,
  });

  if (rpcError) {
    // The piece is unchanged (the function rolled back); drop the new uploads.
    await Promise.allSettled(added.map((fileId) => deleteImageKitFile(fileId)));
    return { ok: false, error: 'No se pudo guardar la pieza.' };
  }

  // Database updated: now delete the removed photos from ImageKit.
  const removedResults = await Promise.allSettled(
    removed.map((fileId) => deleteImageKitFile(fileId))
  );
  const failedRemoved = removed.filter((_, index) => removedResults[index].status === 'rejected');

  revalidatePiecePages();

  if (failedRemoved.length > 0) {
    const verb = failedRemoved.length === 1 ? 'se pudo' : 'se pudieron';
    const noun = failedRemoved.length === 1 ? 'foto' : 'fotos';
    return {
      ok: true,
      warning: `Se guardaron los cambios, pero no ${verb} borrar ${failedRemoved.length} ${noun} de ImageKit.`,
    };
  }

  return { ok: true, warning: null };
}

export interface UpdatePiecePriceInput {
  id: string;
  price: number | null;
}

export type UpdatePiecePriceResult = { ok: true } | { ok: false; error: string; sessionExpired?: boolean };

export async function updatePiecePrice(
  input: UpdatePiecePriceInput
): Promise<UpdatePiecePriceResult> {
  if (!(await isAdmin())) {
    return { ok: false, error: ADMIN_SESSION_REQUIRED, sessionExpired: true };
  }

  if (typeof input?.id !== 'string' || !UUID_PATTERN.test(input.id)) {
    return { ok: false, error: 'El identificador de la pieza no es válido.' };
  }

  const price = input.price;
  if (
    price != null &&
    (typeof price !== 'number' || !Number.isFinite(price) || price < 0 || price > MAX_PRICE)
  ) {
    return { ok: false, error: 'El precio no es válido.' };
  }

  let supabase: SupabaseClientInstance;
  try {
    supabase = getSupabase();
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'No se pudo conectar con la base de datos.',
    };
  }

  const { data: pieceRow, error: readError } = await supabase
    .from('pieces')
    .select('status')
    .eq('id', input.id)
    .maybeSingle();
  if (readError) {
    return { ok: false, error: 'No se pudo leer la pieza.' };
  }
  if (!pieceRow) {
    return { ok: false, error: 'La pieza no existe.' };
  }

  if (price == null && pieceRow.status !== 'draft') {
    return { ok: false, error: 'Esta pieza requiere un precio.' };
  }

  const { error: updateError } = await supabase
    .from('pieces')
    .update({ price })
    .eq('id', input.id);
  if (updateError) {
    return { ok: false, error: 'No se pudo actualizar el precio.' };
  }

  revalidatePiecePages();
  return { ok: true };
}

export interface UpdatePieceQuantityInput {
  id: string;
  quantity: number;
}

export type UpdatePieceQuantityResult =
  | { ok: true; warning: string | null }
  | { ok: false; error: string; sessionExpired?: boolean };

export async function updatePieceQuantity(
  input: UpdatePieceQuantityInput
): Promise<UpdatePieceQuantityResult> {
  if (!(await isAdmin())) {
    return { ok: false, error: ADMIN_SESSION_REQUIRED, sessionExpired: true };
  }

  if (typeof input?.id !== 'string' || !UUID_PATTERN.test(input.id)) {
    return { ok: false, error: 'El identificador de la pieza no es válido.' };
  }

  const quantity = input.quantity;
  if (
    typeof quantity !== 'number' ||
    !Number.isInteger(quantity) ||
    quantity < 0 ||
    quantity > MAX_INT
  ) {
    return { ok: false, error: 'La cantidad no es válida.' };
  }

  let supabase: SupabaseClientInstance;
  try {
    supabase = getSupabase();
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'No se pudo conectar con la base de datos.',
    };
  }

  const { data: pieceRow, error: readError } = await supabase
    .from('pieces')
    .select('status, quantity')
    .eq('id', input.id)
    .maybeSingle();
  if (readError) {
    return { ok: false, error: 'No se pudo leer la pieza.' };
  }
  if (!pieceRow) {
    return { ok: false, error: 'La pieza no existe.' };
  }

  // The server derives the status from the current row, never from the client.
  let nextStatus: PieceStatus = pieceRow.status;
  if (quantity === 0 && (pieceRow.status === 'active' || pieceRow.status === 'reserved')) {
    nextStatus = 'paused';
  }

  const warning =
    pieceRow.status === 'paused' && pieceRow.quantity === 0 && quantity > 0
      ? 'La pieza sigue pausada. Actívala con «Activar publicación» o desde «Editar».'
      : null;

  const { error: updateError } = await supabase
    .from('pieces')
    .update({ quantity, status: nextStatus })
    .eq('id', input.id);
  if (updateError) {
    return { ok: false, error: 'No se pudo actualizar la cantidad.' };
  }

  revalidatePiecePages();
  return { ok: true, warning };
}

export type ActivatePieceResult = { ok: true } | { ok: false; error: string; sessionExpired?: boolean };

export async function activatePiece(id: string): Promise<ActivatePieceResult> {
  if (!(await isAdmin())) {
    return { ok: false, error: ADMIN_SESSION_REQUIRED, sessionExpired: true };
  }

  if (typeof id !== 'string' || !UUID_PATTERN.test(id)) {
    return { ok: false, error: 'El identificador de la pieza no es válido.' };
  }

  let supabase: SupabaseClientInstance;
  try {
    supabase = getSupabase();
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'No se pudo conectar con la base de datos.',
    };
  }

  const { data: pieceRow, error: readError } = await supabase
    .from('pieces')
    .select('status, quantity, title, short_description, price')
    .eq('id', id)
    .maybeSingle();
  if (readError) {
    return { ok: false, error: 'No se pudo leer la pieza.' };
  }
  if (!pieceRow) {
    return { ok: false, error: 'La pieza no existe.' };
  }

  if (pieceRow.status !== 'paused') {
    return { ok: false, error: 'Solo se puede activar una pieza pausada.' };
  }
  if (pieceRow.quantity <= 0) {
    return { ok: false, error: 'La pieza no tiene stock; no se puede activar.' };
  }
  if (
    (pieceRow.title ?? '').trim() === '' ||
    (pieceRow.short_description ?? '').trim() === '' ||
    pieceRow.price == null
  ) {
    return { ok: false, error: 'La pieza no está completa para publicar.' };
  }

  const { error: updateError } = await supabase
    .from('pieces')
    .update({ status: 'active' })
    .eq('id', id);
  if (updateError) {
    return { ok: false, error: 'No se pudo activar la pieza.' };
  }

  revalidatePiecePages();
  return { ok: true };
}
