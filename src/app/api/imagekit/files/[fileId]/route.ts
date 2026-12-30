import { deleteImageKitFile, imageKitWritesEnabled } from '../../../../../lib/imagekit';

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ fileId: string }> }
): Promise<Response> {
  if (!imageKitWritesEnabled()) {
    return Response.json(
      { error: 'Las publicaciones están deshabilitadas en producción.' },
      { status: 403 }
    );
  }

  const { fileId } = await params;
  if (!fileId) {
    return Response.json({ error: 'Falta el identificador de la imagen.' }, { status: 400 });
  }

  try {
    await deleteImageKitFile(fileId);
    return Response.json({ ok: true });
  } catch (error) {
    return Response.json(
      {
        error: error instanceof Error ? error.message : 'No se pudo eliminar la imagen.',
      },
      { status: 502 }
    );
  }
}
