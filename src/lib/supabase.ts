import 'server-only';

import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { PieceImageRow, PieceRow, PieceTagRow, TagRow } from '../types/piece-row';

type RowTable<T> = {
  Row: T;
  Insert: Partial<T>;
  Update: Partial<T>;
  Relationships: [];
};

export type Database = {
  public: {
    Tables: {
      pieces: RowTable<PieceRow>;
      piece_images: RowTable<PieceImageRow>;
      tags: RowTable<TagRow>;
      piece_tags: RowTable<PieceTagRow>;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
};

let client: SupabaseClient<Database> | null = null;

export function getSupabase(): SupabaseClient<Database> {
  if (!client) {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY;
    if (!url || !key) {
      throw new Error('Faltan SUPABASE_URL o SUPABASE_SECRET_KEY en el entorno.');
    }
    client = createClient<Database>(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return client;
}
