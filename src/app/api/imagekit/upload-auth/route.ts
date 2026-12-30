import { getImageKitUploadAuth, imageKitWritesEnabled } from '../../../../lib/imagekit';

export async function POST(): Promise<Response> {
  if (!imageKitWritesEnabled()) {
    return Response.json(
      { error: 'Las publicaciones están deshabilitadas en producción.' },
      { status: 403 }
    );
  }

  try {
    return Response.json(getImageKitUploadAuth());
  } catch (error) {
    return Response.json(
      {
        error:
          error instanceof Error ? error.message : 'No se pudo preparar la subida de fotos.',
      },
      { status: 500 }
    );
  }
}
