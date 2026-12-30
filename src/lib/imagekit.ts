import 'server-only';

import { getUploadAuthParams } from '@imagekit/next/server';

export const IMAGEKIT_PIECES_FOLDER = '/piezas';

export interface ImageKitUploadAuth {
  token: string;
  expire: number;
  signature: string;
  publicKey: string;
  folder: string;
}

export function imageKitWritesEnabled(): boolean {
  return process.env.NODE_ENV !== 'production';
}

export function getImageKitUploadAuth(): ImageKitUploadAuth {
  if (!imageKitWritesEnabled()) {
    throw new Error('Las publicaciones están deshabilitadas en producción.');
  }

  const publicKey = process.env.IMAGEKIT_PUBLIC_KEY;
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  if (!publicKey || !privateKey) {
    throw new Error('Faltan IMAGEKIT_PUBLIC_KEY o IMAGEKIT_PRIVATE_KEY en el entorno.');
  }

  const { token, expire, signature } = getUploadAuthParams({ publicKey, privateKey });
  return { token, expire, signature, publicKey, folder: IMAGEKIT_PIECES_FOLDER };
}

export async function deleteImageKitFile(fileId: string): Promise<void> {
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  if (!privateKey) {
    throw new Error('Falta IMAGEKIT_PRIVATE_KEY en el entorno.');
  }

  const credentials = Buffer.from(`${privateKey}:`).toString('base64');
  const response = await fetch(
    `https://api.imagekit.io/v1/files/${encodeURIComponent(fileId)}`,
    {
      method: 'DELETE',
      headers: { Authorization: `Basic ${credentials}` },
    }
  );

  // 404 means the file is already gone, which is the outcome we want.
  if (!response.ok && response.status !== 404) {
    throw new Error(`No se pudo eliminar la imagen de ImageKit (${response.status}).`);
  }
}
