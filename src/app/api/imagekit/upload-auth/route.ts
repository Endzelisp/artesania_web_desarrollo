import { ADMIN_SESSION_REQUIRED, isAdmin } from '../../../../lib/auth';
import { getImageKitUploadAuth } from '../../../../lib/imagekit';

export async function POST(): Promise<Response> {
  if (!(await isAdmin())) {
    return Response.json({ error: ADMIN_SESSION_REQUIRED }, { status: 401 });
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
