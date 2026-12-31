'use client';

import { upload } from '@imagekit/javascript';
import { ChevronLeft, ChevronRight, ImagePlus, Loader2, X } from 'lucide-react';
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
  type SyntheticEvent,
} from 'react';
import { createPiece, updatePiece } from '../app/admin/actions';
import { slugify } from '../lib/piece-url';
import type { CeramicPiece, PieceStatus, PieceTag } from '../types/ceramic';

const MAX_SHORT_DESCRIPTION = 80;
const MAX_PHOTO_SIZE = 5 * 1024 * 1024; // 5 MB
const ACCEPTED_MIME = new Set(['image/jpeg', 'image/png', 'image/webp']);
const ACCEPTED_EXT = /\.(jpe?g|png|webp)$/i;

type DraftStatus = 'active' | 'paused' | 'reserved';

interface PhotoItem {
  id: string;
  file: File | null;
  url: string;
  imagekitFileId: string | null;
}

interface UploadAuth {
  token: string;
  expire: number;
  signature: string;
  publicKey: string;
  folder: string;
}

interface PiecePublicationDialogProps {
  tags: PieceTag[];
  piece: CeramicPiece | null;
  onClose: () => void;
  onSaved: (warning: string | null) => void;
}

interface InitialForm {
  title: string;
  shortDescription: string;
  description: string;
  price: string;
  quantity: string;
  heightCm: string;
  widthCm: string;
  depthCm: string;
  diameterCm: string;
  weightGrams: string;
  status: DraftStatus | null;
  tagIds: string[];
  photos: PhotoItem[];
}

const INPUT_CLASS =
  'w-full px-3.5 py-2.5 rounded-xl bg-gres-bg border border-gres-border text-sm text-gres-ink placeholder:text-gres-muted/55 focus:outline-none focus:border-gres-glaze focus-visible:ring-2 focus-visible:ring-gres-glaze/30';
const LABEL_CLASS = 'block text-xs font-medium text-gres-ink mb-1.5';
const SECONDARY_BUTTON_CLASS =
  'inline-flex items-center justify-center min-h-11 px-5 rounded-full bg-gres-surface border border-gres-border text-sm font-medium text-gres-ink hover:bg-gres-elevated transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50';

function sanitizeNumeric(raw: string): string {
  return raw.replace(/-/g, '').replace(/,/g, '.');
}

// Integer fields keep what the user typed (minus the sign) so a decimal separator
// is never silently swallowed; it is flagged as invalid instead.
function sanitizeInteger(raw: string): string {
  return raw.replace(/-/g, '');
}

function parseNumeric(value: string): number | null {
  const trimmed = value.trim();
  if (trimmed === '') return null;
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : null;
}

function decimalPlaces(value: string): number {
  const dot = value.indexOf('.');
  return dot === -1 ? 0 : value.length - dot - 1;
}

function measureError(value: string): string | null {
  if (value.trim() === '') return null;
  const parsed = parseNumeric(value);
  if (parsed == null || parsed <= 0) return 'Debe ser un número mayor que 0.';
  if (decimalPlaces(value) > 1) return 'Máximo 1 decimal.';
  return null;
}

function weightError(value: string): string | null {
  if (value.trim() === '') return null;
  const parsed = parseNumeric(value);
  if (parsed == null || !Number.isInteger(parsed) || parsed <= 0) {
    return 'Debe ser un número entero mayor que 0.';
  }
  return null;
}

function priceError(value: string): string | null {
  if (value.trim() === '') return null;
  const parsed = parseNumeric(value);
  if (parsed == null || parsed < 0) return 'Debe ser un número válido.';
  if (decimalPlaces(value) > 2) return 'Máximo 2 decimales.';
  return null;
}

function quantityError(value: string): string | null {
  if (value.trim() === '') return null;
  const parsed = parseNumeric(value);
  if (parsed == null || !Number.isInteger(parsed) || parsed < 0) {
    return 'Debe ser un número entero.';
  }
  return null;
}

async function requestUploadAuth(): Promise<UploadAuth> {
  const response = await fetch('/api/imagekit/upload-auth', { method: 'POST' });
  if (!response.ok) {
    let message = 'No se pudieron preparar las credenciales de subida.';
    try {
      const body = (await response.json()) as { error?: string };
      if (body.error) message = body.error;
    } catch {
      // Keep the fallback message.
    }
    throw new Error(message);
  }
  return (await response.json()) as UploadAuth;
}

async function deleteUploadedFile(fileId: string): Promise<void> {
  try {
    await fetch(`/api/imagekit/files/${encodeURIComponent(fileId)}`, { method: 'DELETE' });
  } catch {
    // Best-effort cleanup: a failed cleanup must not mask the original error.
  }
}

function numberToString(value: number | null): string {
  return value == null ? '' : String(value);
}

function photoKey(photo: PhotoItem): string {
  return photo.file ? photo.id : photo.imagekitFileId ?? photo.url;
}

function buildInitialForm(piece: CeramicPiece | null): InitialForm {
  const status: DraftStatus | null =
    piece == null
      ? 'active'
      : piece.status === 'sold'
        ? null
        : piece.status === 'draft'
          ? 'active'
          : piece.status;

  return {
    title: piece?.title ?? '',
    shortDescription: piece?.shortDescription ?? '',
    description: piece?.description ?? '',
    price: piece?.price == null ? '' : String(piece.price),
    quantity: piece == null ? '1' : String(piece.quantity),
    heightCm: numberToString(piece?.dimensions.heightCm ?? null),
    widthCm: numberToString(piece?.dimensions.widthCm ?? null),
    depthCm: numberToString(piece?.dimensions.depthCm ?? null),
    diameterCm: numberToString(piece?.dimensions.diameterCm ?? null),
    weightGrams: numberToString(piece?.weightGrams ?? null),
    status,
    tagIds: piece?.tags.map((tag) => tag.id) ?? [],
    photos:
      piece?.images.map((image, index) => ({
        id: `existing-${index}`,
        file: null,
        url: image.url,
        imagekitFileId: image.imagekitFileId,
      })) ?? [],
  };
}

function toSignature(f: {
  title: string;
  shortDescription: string;
  description: string;
  price: string;
  quantity: string;
  heightCm: string;
  widthCm: string;
  depthCm: string;
  diameterCm: string;
  weightGrams: string;
  status: DraftStatus | null;
  tagIds: string[];
  photoKeys: string[];
}): string {
  return JSON.stringify(f);
}

export function PiecePublicationDialog({
  tags,
  piece,
  onClose,
  onSaved,
}: PiecePublicationDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const photoIdRef = useRef(0);
  const tagIdRef = useRef(0);
  const dragSourceRef = useRef<number | null>(null);

  const isEditing = piece !== null;
  const originalStatus: PieceStatus | null = piece?.status ?? null;
  const isNonDraftEdit = isEditing && originalStatus !== 'draft';
  const canBeDraft = !isEditing || originalStatus === 'draft';

  const initial = useMemo(() => buildInitialForm(piece), [piece]);

  const [confirmingClose, setConfirmingClose] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const [title, setTitle] = useState(initial.title);
  const [shortDescription, setShortDescription] = useState(initial.shortDescription);
  const [description, setDescription] = useState(initial.description);
  const [price, setPrice] = useState(initial.price);
  const [quantity, setQuantity] = useState(initial.quantity);
  const [heightCm, setHeightCm] = useState(initial.heightCm);
  const [widthCm, setWidthCm] = useState(initial.widthCm);
  const [depthCm, setDepthCm] = useState(initial.depthCm);
  const [diameterCm, setDiameterCm] = useState(initial.diameterCm);
  const [weightGrams, setWeightGrams] = useState(initial.weightGrams);
  const [status, setStatus] = useState<DraftStatus | null>(initial.status);
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>(initial.tagIds);
  const [customTags, setCustomTags] = useState<PieceTag[]>([]);
  const [newTagName, setNewTagName] = useState('');
  const [tagMessage, setTagMessage] = useState<string | null>(null);
  const [photos, setPhotos] = useState<PhotoItem[]>(initial.photos);
  const [rejectedMessage, setRejectedMessage] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  const allTags = [...tags, ...customTags];

  const quantityValue = parseNumeric(quantity);
  const isOutOfStock = quantity.trim() !== '' && quantityValue === 0;
  const effectiveStatus: DraftStatus | null =
    status === null ? null : isOutOfStock ? 'paused' : status;

  const heightErrorMsg = measureError(heightCm);
  const widthErrorMsg = measureError(widthCm);
  const depthErrorMsg = measureError(depthCm);
  const diameterErrorMsg = measureError(diameterCm);
  const weightErrorMsg = weightError(weightGrams);
  const priceErrorMsg = priceError(price);
  const quantityErrorMsg = quantityError(quantity);

  const invalidReasons: string[] = [];
  if (heightErrorMsg) invalidReasons.push('la medida Alto');
  if (widthErrorMsg) invalidReasons.push('la medida Ancho');
  if (depthErrorMsg) invalidReasons.push('la medida Profundidad');
  if (diameterErrorMsg) invalidReasons.push('la medida Diámetro');
  if (weightErrorMsg) invalidReasons.push('el peso');
  if (priceErrorMsg) invalidReasons.push('el precio');
  if (quantityErrorMsg) invalidReasons.push('la cantidad');
  const hasInvalidValues = invalidReasons.length > 0;

  const missingReasons: string[] = [];
  if (title.trim() === '') missingReasons.push('el título');
  if (shortDescription.trim() === '') missingReasons.push('la descripción corta');
  if (price.trim() === '') missingReasons.push('el precio');
  if (photos.length === 0) missingReasons.push('al menos una foto');

  const canPublish = !hasInvalidValues && missingReasons.length === 0;

  const initialSignature = useMemo(
    () =>
      toSignature({
        title: initial.title,
        shortDescription: initial.shortDescription,
        description: initial.description,
        price: initial.price,
        quantity: initial.quantity,
        heightCm: initial.heightCm,
        widthCm: initial.widthCm,
        depthCm: initial.depthCm,
        diameterCm: initial.diameterCm,
        weightGrams: initial.weightGrams,
        status: initial.status,
        tagIds: [...initial.tagIds].sort(),
        photoKeys: initial.photos.map(photoKey),
      }),
    [initial]
  );

  const currentSignature = toSignature({
    title,
    shortDescription,
    description,
    price,
    quantity,
    heightCm,
    widthCm,
    depthCm,
    diameterCm,
    weightGrams,
    status,
    tagIds: [...selectedTagIds].sort(),
    photoKeys: photos.map(photoKey),
  });

  const isDirty = currentSignature !== initialSignature;

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  useEffect(() => {
    const prevent = (event: Event) => event.preventDefault();
    window.addEventListener('dragover', prevent);
    window.addEventListener('drop', prevent);
    return () => {
      window.removeEventListener('dragover', prevent);
      window.removeEventListener('drop', prevent);
    };
  }, []);

  const clearPhotos = () => {
    photos.forEach((photo) => {
      if (photo.file) URL.revokeObjectURL(photo.url);
    });
    setPhotos([]);
  };

  const closeModal = () => {
    dialogRef.current?.close();
    onClose();
  };

  const requestClose = () => {
    if (saving) return;
    if (isDirty) setConfirmingClose(true);
    else closeModal();
  };

  const discardAndClose = () => {
    if (saving) return;
    clearPhotos();
    setConfirmingClose(false);
    closeModal();
  };

  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    if (saving) return;
    if (confirmingClose) {
      setConfirmingClose(false);
    } else if (isDirty) {
      setConfirmingClose(true);
    } else {
      closeModal();
    }
  };

  const addFiles = (fileList: FileList | File[]) => {
    if (saving) return;
    const files = Array.from(fileList);
    const accepted: File[] = [];
    const rejectedType: string[] = [];
    const rejectedSize: string[] = [];
    for (const file of files) {
      const isImage = ACCEPTED_MIME.has(file.type) || ACCEPTED_EXT.test(file.name);
      if (!isImage) rejectedType.push(file.name);
      else if (file.size > MAX_PHOTO_SIZE) rejectedSize.push(file.name);
      else accepted.push(file);
    }

    const messages: string[] = [];
    if (rejectedType.length > 0) {
      messages.push(
        `No se pudo añadir ${rejectedType.join(', ')}: solo se aceptan imágenes JPG, PNG o WebP.`
      );
    }
    if (rejectedSize.length > 0) {
      messages.push(
        `No se pudo añadir ${rejectedSize.join(', ')}: cada foto debe pesar menos de 5 MB.`
      );
    }
    setRejectedMessage(messages.length > 0 ? messages.join(' ') : null);

    if (accepted.length > 0) {
      const added: PhotoItem[] = accepted.map((file) => ({
        id: `photo-${++photoIdRef.current}`,
        file,
        url: URL.createObjectURL(file),
        imagekitFileId: null,
      }));
      setPhotos((prev) => [...prev, ...added]);
    }
  };

  const handleFileInput = (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) addFiles(files);
    event.target.value = '';
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragOver(false);
    if (event.dataTransfer.files.length > 0) addFiles(event.dataTransfer.files);
  };

  const removePhoto = (index: number) => {
    if (saving) return;
    setPhotos((prev) => {
      const photo = prev[index];
      if (photo && photo.file) URL.revokeObjectURL(photo.url);
      return prev.filter((_, i) => i !== index);
    });
  };

  const movePhoto = (index: number, delta: number) => {
    if (saving) return;
    setPhotos((prev) => {
      const target = index + delta;
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const reorderPhoto = (from: number, to: number) => {
    if (saving || from === to) return;
    setPhotos((prev) => {
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
  };

  const toggleTag = (id: string) => {
    if (saving) return;
    setSelectedTagIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const createTag = () => {
    if (saving) return;
    const name = newTagName.trim();
    if (!name) {
      setTagMessage('Escribe un nombre para la etiqueta.');
      return;
    }
    const lettersOnly = name.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (!/[0-9a-z]/i.test(lettersOnly)) {
      setTagMessage('La etiqueta debe tener letras o números.');
      return;
    }
    const slug = slugify(name);
    if (slug === 'all') {
      setTagMessage('"all" no es una etiqueta válida.');
      return;
    }
    if (allTags.some((tag) => tag.slug === slug)) {
      setTagMessage('Ya existe una etiqueta con ese nombre.');
      return;
    }
    const tag: PieceTag = { id: `tag-${++tagIdRef.current}`, name, slug };
    setCustomTags((prev) => [...prev, tag]);
    setSelectedTagIds((prev) => [...prev, tag.id]);
    setNewTagName('');
    setTagMessage(null);
  };

  const uploadPhotos = async (): Promise<Array<{ url: string; fileId: string }>> => {
    const result: Array<{ url: string; fileId: string }> = [];
    const uploadedNew: string[] = [];
    const newCount = photos.filter((photo) => photo.file).length;
    let newIndex = 0;

    try {
      for (const photo of photos) {
        if (!photo.file) {
          if (photo.imagekitFileId && photo.url) {
            result.push({ url: photo.url, fileId: photo.imagekitFileId });
          }
          continue;
        }
        newIndex += 1;
        setSaveMessage(`Subiendo foto ${newIndex} de ${newCount}…`);
        const auth = await requestUploadAuth();
        const uploaded = await upload({
          file: photo.file,
          fileName: photo.file.name,
          folder: auth.folder,
          publicKey: auth.publicKey,
          token: auth.token,
          expire: auth.expire,
          signature: auth.signature,
          useUniqueFileName: true,
        });
        if (!uploaded.url || !uploaded.fileId) {
          throw new Error('La subida de una foto no devolvió los datos esperados.');
        }
        result.push({ url: uploaded.url, fileId: uploaded.fileId });
        uploadedNew.push(uploaded.fileId);
      }
      return result;
    } catch (error) {
      // No server call happened yet: remove only the photos uploaded this attempt.
      await Promise.allSettled(uploadedNew.map((fileId) => deleteUploadedFile(fileId)));
      throw error;
    }
  };

  const handleSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (saving) return;

    if (hasInvalidValues) {
      setSaveError('Revisa los campos marcados: hay valores que no son válidos.');
      return;
    }

    if (isNonDraftEdit && !canPublish) {
      setSaveError(
        `Falta: ${missingReasons.join(', ')}. Una pieza publicada no puede quedar incompleta.`
      );
      return;
    }

    const finalStatus: PieceStatus =
      status === null
        ? (originalStatus ?? 'sold')
        : canPublish
          ? (isOutOfStock ? 'paused' : status)
          : 'draft';

    setSaving(true);
    setSaveError(null);

    try {
      const uploadedPhotos = await uploadPhotos();
      setSaveMessage('Guardando la pieza…');

      const payload = {
        title,
        shortDescription,
        description,
        price: parseNumeric(price),
        quantity: quantityValue ?? 1,
        heightCm: parseNumeric(heightCm),
        widthCm: parseNumeric(widthCm),
        depthCm: parseNumeric(depthCm),
        diameterCm: parseNumeric(diameterCm),
        weightGrams: parseNumeric(weightGrams),
        status: finalStatus,
        photos: uploadedPhotos,
        tags: selectedTagIds
          .map((id) => allTags.find((tag) => tag.id === id))
          .filter((tag): tag is PieceTag => tag != null)
          .map((tag) => tag.name),
      };

      const result = piece
        ? await updatePiece({ id: piece.id, ...payload })
        : await createPiece(payload);

      if (!result.ok) {
        throw new Error(result.error);
      }

      clearPhotos();
      onSaved(result.warning);
    } catch (error) {
      setSaveError(
        error instanceof Error ? error.message : 'No se pudo guardar la pieza. Inténtalo de nuevo.'
      );
    } finally {
      setSaving(false);
      setSaveMessage(null);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={handleCancel}
      aria-labelledby={titleId}
      className="m-0 w-full max-w-none max-h-none h-[100dvh] p-0 border border-gres-border bg-gres-bg text-gres-ink overflow-hidden [&::backdrop]:bg-gres-ink/40 [&::backdrop]:backdrop-blur-xs sm:h-[90dvh] sm:w-[min(64rem,96vw)] sm:rounded-2xl sm:m-auto sm:shadow-ceramic"
    >
      <div className="flex h-full flex-col">
        <header className="shrink-0 flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-gres-border">
          <h2 id={titleId} className="font-serif text-xl sm:text-2xl font-normal text-gres-ink">
            {isEditing ? 'Editar publicación' : 'Nueva publicación'}
          </h2>
          <button
            type="button"
            onClick={requestClose}
            disabled={saving}
            aria-label="Cerrar"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full text-gres-muted hover:text-gres-ink hover:bg-gres-elevated transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
          >
            <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </header>

        {confirmingClose ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center px-6 py-10">
            <p className="font-serif text-xl text-gres-ink">¿Descartar los cambios?</p>
            <p className="text-sm text-gres-muted max-w-sm">
              Los datos que has modificado se perderán.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={discardAndClose}
                className="inline-flex items-center justify-center min-h-11 px-5 rounded-full bg-gres-heart text-gres-bg text-sm font-medium hover:bg-gres-heart/90 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-heart/50"
              >
                Descartar cambios
              </button>
              <button
                type="button"
                onClick={() => setConfirmingClose(false)}
                autoFocus
                className={SECONDARY_BUTTON_CLASS}
              >
                Seguir editando
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSave} aria-busy={saving} className="flex-1 min-h-0 flex flex-col">
            <div className="flex-1 min-h-0 overflow-y-auto px-5 sm:px-6 py-5 sm:py-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
                {/* Fotos */}
                <section aria-labelledby="np-fotos" className="space-y-3">
                  <h3 id="np-fotos" className="text-sm font-semibold text-gres-ink">
                    Fotos
                  </h3>
                  <div
                    onDragOver={(event) => {
                      event.preventDefault();
                      setDragOver(true);
                    }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleDrop}
                    className={`rounded-2xl border-2 border-dashed p-6 flex flex-col items-center justify-center gap-3 text-center transition-colors ${
                      dragOver
                        ? 'border-gres-glaze bg-gres-glaze/5'
                        : 'border-gres-border bg-gres-surface/40'
                    }`}
                  >
                    <ImagePlus className="w-7 h-7 text-gres-muted" strokeWidth={1.5} aria-hidden="true" />
                    <p className="text-sm text-gres-muted">Arrastra tus fotos aquí</p>
                    <button type="button" onClick={() => fileInputRef.current?.click()} className={SECONDARY_BUTTON_CLASS}>
                      Elegir archivos
                    </button>
                    <p className="text-xs text-gres-muted">
                      JPG, PNG o WebP. Puedes añadir varias a la vez.
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      hidden
                      onChange={handleFileInput}
                    />
                  </div>

                  {rejectedMessage && (
                    <p
                      role="alert"
                      className="p-3 rounded-xl bg-gres-heart/10 border border-gres-heart/30 text-xs text-gres-heart"
                    >
                      {rejectedMessage}
                    </p>
                  )}

                  {photos.length > 0 && (
                    <>
                      <p className="text-xs text-gres-muted">
                        La primera foto es la portada. Arrastra o usa las flechas para reordenar.
                      </p>
                      <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {photos.map((photo, index) => (
                          <li
                            key={photo.id}
                            draggable
                            onDragStart={() => {
                              dragSourceRef.current = index;
                            }}
                            onDragOver={(event) => event.preventDefault()}
                            onDrop={() => {
                              const from = dragSourceRef.current;
                              if (from != null) reorderPhoto(from, index);
                            }}
                            onDragEnd={() => {
                              dragSourceRef.current = null;
                            }}
                            className="rounded-xl border border-gres-border bg-gres-surface/40 overflow-hidden"
                          >
                            <div className="relative aspect-square bg-gres-elevated">
                              <img
                                src={photo.url}
                                alt={photo.file?.name ?? `Foto ${index + 1}`}
                                className="w-full h-full object-cover"
                              />
                              {index === 0 && (
                                <span className="absolute left-2 top-2 px-2 py-0.5 rounded-full bg-gres-ink/80 text-gres-bg text-[11px] font-medium">
                                  Portada
                                </span>
                              )}
                            </div>
                            <div className="flex border-t border-gres-border">
                              <button
                                type="button"
                                onClick={() => movePhoto(index, -1)}
                                disabled={index === 0}
                                aria-label="Mover foto a la izquierda"
                                className="flex-1 flex items-center justify-center min-h-11 text-gres-muted hover:text-gres-ink hover:bg-gres-elevated transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
                              >
                                <ChevronLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={() => movePhoto(index, 1)}
                                disabled={index === photos.length - 1}
                                aria-label="Mover foto a la derecha"
                                className="flex-1 flex items-center justify-center min-h-11 text-gres-muted hover:text-gres-ink hover:bg-gres-elevated transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-default border-l border-gres-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
                              >
                                <ChevronRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={() => removePhoto(index)}
                                aria-label={`Quitar ${photo.file?.name ?? `foto ${index + 1}`}`}
                                className="flex-1 flex items-center justify-center min-h-11 text-gres-heart hover:bg-gres-heart/10 transition-colors cursor-pointer border-l border-gres-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-heart/50"
                              >
                                <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                              </button>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </section>

                {/* Datos */}
                <section className="space-y-4">
                  <div>
                    <label htmlFor="np-titulo" className={LABEL_CLASS}>
                      Título
                    </label>
                    <input
                      id="np-titulo"
                      type="text"
                      value={title}
                      onChange={(event) => setTitle(event.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between mb-1.5">
                      <label htmlFor="np-desc-corta" className="text-xs font-medium text-gres-ink">
                        Descripción corta
                      </label>
                      <span className="text-xs text-gres-muted tabular-nums">
                        {shortDescription.length}/{MAX_SHORT_DESCRIPTION}
                      </span>
                    </div>
                    <textarea
                      id="np-desc-corta"
                      rows={2}
                      maxLength={MAX_SHORT_DESCRIPTION}
                      value={shortDescription}
                      onChange={(event) => setShortDescription(event.target.value)}
                      className={`${INPUT_CLASS} resize-none`}
                    />
                  </div>

                  <div>
                    <label htmlFor="np-desc" className={LABEL_CLASS}>
                      Descripción <span className="text-gres-muted font-normal">(opcional)</span>
                    </label>
                    <textarea
                      id="np-desc"
                      rows={4}
                      value={description}
                      onChange={(event) => setDescription(event.target.value)}
                      className={`${INPUT_CLASS} resize-y`}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="np-precio" className={LABEL_CLASS}>
                        Precio (USD)
                      </label>
                      <div className="relative">
                        <input
                          id="np-precio"
                          type="text"
                          inputMode="decimal"
                          value={price}
                          onChange={(event) => setPrice(sanitizeNumeric(event.target.value))}
                          placeholder="0.00"
                          aria-invalid={priceErrorMsg != null}
                          className={`${INPUT_CLASS} pr-12`}
                        />
                        <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-gres-muted">
                          USD
                        </span>
                      </div>
                      {priceErrorMsg && (
                        <p role="alert" className="mt-1.5 text-xs text-gres-heart">
                          {priceErrorMsg}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="np-cantidad" className={LABEL_CLASS}>
                        Cantidad
                      </label>
                      <input
                        id="np-cantidad"
                        type="text"
                        inputMode="numeric"
                        value={quantity}
                        onChange={(event) => setQuantity(sanitizeInteger(event.target.value))}
                        aria-invalid={quantityErrorMsg != null}
                        className={INPUT_CLASS}
                      />
                      {quantityErrorMsg && (
                        <p role="alert" className="mt-1.5 text-xs text-gres-heart">
                          {quantityErrorMsg}
                        </p>
                      )}
                      {isOutOfStock && (
                        <p role="alert" className="mt-1.5 text-xs text-gres-heart">
                          Sin stock: la pieza se guardará como pausada.
                        </p>
                      )}
                    </div>
                  </div>

                  <fieldset>
                    <legend className={LABEL_CLASS}>Medidas (cm)</legend>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="np-alto" className="block text-xs text-gres-muted mb-1.5">
                          Alto
                        </label>
                        <div className="relative">
                          <input
                            id="np-alto"
                            type="text"
                            inputMode="decimal"
                            value={heightCm}
                            onChange={(event) => setHeightCm(sanitizeNumeric(event.target.value))}
                            placeholder="—"
                            aria-invalid={heightErrorMsg != null}
                            className={`${INPUT_CLASS} pr-9`}
                          />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gres-muted">
                            cm
                          </span>
                        </div>
                        {heightErrorMsg && (
                          <p role="alert" className="mt-1.5 text-xs text-gres-heart">
                            {heightErrorMsg}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="np-ancho" className="block text-xs text-gres-muted mb-1.5">
                          Ancho
                        </label>
                        <div className="relative">
                          <input
                            id="np-ancho"
                            type="text"
                            inputMode="decimal"
                            value={widthCm}
                            onChange={(event) => setWidthCm(sanitizeNumeric(event.target.value))}
                            placeholder="—"
                            aria-invalid={widthErrorMsg != null}
                            className={`${INPUT_CLASS} pr-9`}
                          />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gres-muted">
                            cm
                          </span>
                        </div>
                        {widthErrorMsg && (
                          <p role="alert" className="mt-1.5 text-xs text-gres-heart">
                            {widthErrorMsg}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="np-profundidad" className="block text-xs text-gres-muted mb-1.5">
                          Profundidad
                        </label>
                        <div className="relative">
                          <input
                            id="np-profundidad"
                            type="text"
                            inputMode="decimal"
                            value={depthCm}
                            onChange={(event) => setDepthCm(sanitizeNumeric(event.target.value))}
                            placeholder="—"
                            aria-invalid={depthErrorMsg != null}
                            className={`${INPUT_CLASS} pr-9`}
                          />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gres-muted">
                            cm
                          </span>
                        </div>
                        {depthErrorMsg && (
                          <p role="alert" className="mt-1.5 text-xs text-gres-heart">
                            {depthErrorMsg}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="np-diametro" className="block text-xs text-gres-muted mb-1.5">
                          Diámetro
                        </label>
                        <div className="relative">
                          <input
                            id="np-diametro"
                            type="text"
                            inputMode="decimal"
                            value={diameterCm}
                            onChange={(event) => setDiameterCm(sanitizeNumeric(event.target.value))}
                            placeholder="—"
                            aria-invalid={diameterErrorMsg != null}
                            className={`${INPUT_CLASS} pr-9`}
                          />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gres-muted">
                            cm
                          </span>
                        </div>
                        {diameterErrorMsg && (
                          <p role="alert" className="mt-1.5 text-xs text-gres-heart">
                            {diameterErrorMsg}
                          </p>
                        )}
                      </div>
                    </div>
                  </fieldset>

                  <div>
                    <label htmlFor="np-peso" className={LABEL_CLASS}>
                      Peso <span className="text-gres-muted font-normal">(opcional)</span>
                    </label>
                    <div className="relative">
                      <input
                        id="np-peso"
                        type="text"
                        inputMode="numeric"
                        value={weightGrams}
                        onChange={(event) => setWeightGrams(sanitizeInteger(event.target.value))}
                        placeholder="—"
                        aria-invalid={weightErrorMsg != null}
                        className={`${INPUT_CLASS} pr-8`}
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gres-muted">
                        g
                      </span>
                    </div>
                    {weightErrorMsg && (
                      <p role="alert" className="mt-1.5 text-xs text-gres-heart">
                        {weightErrorMsg}
                      </p>
                    )}
                  </div>

                  <fieldset>
                    <legend className={LABEL_CLASS}>Etiquetas</legend>
                    <div className="flex flex-wrap gap-2">
                      {allTags.map((tag) => {
                        const selected = selectedTagIds.includes(tag.id);
                        return (
                          <button
                            key={tag.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => toggleTag(tag.id)}
                            className={`inline-flex items-center justify-center min-h-11 px-4 rounded-full text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50 ${
                              selected
                                ? 'bg-gres-ink text-gres-bg'
                                : 'bg-gres-bg border border-gres-border text-gres-muted hover:text-gres-ink'
                            }`}
                          >
                            {tag.name}
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex gap-2 mt-3">
                      <input
                        type="text"
                        value={newTagName}
                        onChange={(event) => {
                          setNewTagName(event.target.value);
                          if (tagMessage) setTagMessage(null);
                        }}
                        onKeyDown={(event) => {
                          if (event.key === 'Enter') {
                            event.preventDefault();
                            createTag();
                          }
                        }}
                        placeholder="Nueva etiqueta"
                        aria-label="Nueva etiqueta"
                        className={INPUT_CLASS}
                      />
                      <button type="button" onClick={createTag} className={SECONDARY_BUTTON_CLASS}>
                        Añadir
                      </button>
                    </div>
                    {tagMessage && (
                      <p role="alert" className="mt-1.5 text-xs text-gres-heart">
                        {tagMessage}
                      </p>
                    )}
                  </fieldset>

                  <fieldset>
                    <legend className={LABEL_CLASS}>Estado</legend>
                    <div className="flex flex-wrap gap-2">
                      {(
                        [
                          ['active', 'Activa'],
                          ['paused', 'Pausada'],
                          ['reserved', 'Reservada'],
                        ] as const
                      ).map(([value, label]) => {
                        const disabled = isOutOfStock && value !== 'paused';
                        const checked = effectiveStatus === value;
                        return (
                          <label
                            key={value}
                            className={`relative inline-flex items-center justify-center min-h-11 px-4 rounded-full text-sm font-medium transition-colors border focus-within:ring-2 focus-within:ring-gres-glaze/50 ${
                              disabled
                                ? 'opacity-45 cursor-not-allowed border-gres-border bg-gres-surface/60 text-gres-muted'
                                : checked
                                  ? 'bg-gres-ink text-gres-bg border-gres-ink cursor-pointer'
                                  : 'bg-gres-bg border-gres-border text-gres-muted hover:text-gres-ink cursor-pointer'
                            }`}
                          >
                            <input
                              type="radio"
                              name="np-estado"
                              value={value}
                              checked={checked}
                              disabled={disabled}
                              onChange={() => setStatus(value)}
                              className="sr-only"
                            />
                            {label}
                          </label>
                        );
                      })}
                    </div>
                    {isEditing && originalStatus === 'sold' && status === null && (
                      <p className="mt-1.5 text-xs text-gres-muted">
                        Estado actual: Vendida. Elige otro estado si quieres cambiarlo.
                      </p>
                    )}
                    {isOutOfStock && (
                      <p className="mt-1.5 text-xs text-gres-muted">
                        Sin stock: el estado queda fijado en Pausada.
                      </p>
                    )}
                  </fieldset>
                </section>
              </div>
            </div>

            <footer className="shrink-0 border-t border-gres-border px-5 sm:px-6 py-4 flex flex-col gap-3">
              {saveError && (
                <p
                  role="alert"
                  className="p-3 rounded-xl bg-gres-heart/10 border border-gres-heart/30 text-sm text-gres-heart"
                >
                  {saveError}
                </p>
              )}
              {saving && (
                <p
                  role="status"
                  aria-live="polite"
                  className="flex items-center gap-2 text-sm text-gres-muted"
                >
                  <Loader2 className="w-4 h-4 animate-spin text-gres-glaze" aria-hidden="true" />
                  {saveMessage ?? 'Guardando…'}
                </p>
              )}
              {!saving && !canPublish && (
                <p className="text-xs text-gres-muted">
                  Revisa: {[...missingReasons, ...invalidReasons].join(', ')}.
                </p>
              )}
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center justify-center min-h-11 px-6 rounded-full bg-gres-glaze text-gres-bg text-sm font-medium hover:bg-gres-glazeDark transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:bg-gres-glaze focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
              >
                {saving
                  ? 'Guardando…'
                  : canBeDraft && !canPublish
                    ? 'Guardar borrador'
                    : 'Guardar'}
              </button>
            </footer>
          </form>
        )}
      </div>
    </dialog>
  );
}
