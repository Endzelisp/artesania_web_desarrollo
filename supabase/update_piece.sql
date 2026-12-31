-- Transactional piece update: fields, images and tag links in one statement.
-- Run once in the Supabase SQL Editor. It does not touch tags themselves
-- (they are upserted by slug) and it never changes the piece's short_id.
--
-- The application reads the current piece_images before calling this function,
-- so it can delete removed photos from ImageKit only after this succeeds.

create or replace function public.update_piece(
  p_id uuid,
  p_title text,
  p_short_description text,
  p_description text,
  p_price numeric,
  p_quantity integer,
  p_height_cm numeric,
  p_width_cm numeric,
  p_depth_cm numeric,
  p_diameter_cm numeric,
  p_weight_g integer,
  p_status public.piece_status,
  p_photos jsonb,
  p_tags jsonb
)
returns void
language plpgsql
set search_path = ''
as $$
begin
  update public.pieces
     set title = p_title,
         short_description = p_short_description,
         description = p_description,
         price = p_price,
         quantity = p_quantity,
         height_cm = p_height_cm,
         width_cm = p_width_cm,
         depth_cm = p_depth_cm,
         diameter_cm = p_diameter_cm,
         weight_g = p_weight_g,
         status = p_status
   where id = p_id;

  if not found then
    raise exception 'pieza no encontrada';
  end if;

  -- Replace images; array order becomes position (first is the cover).
  delete from public.piece_images where piece_id = p_id;

  insert into public.piece_images (piece_id, url, imagekit_file_id, position)
  select p_id,
         photo.value->>'url',
         nullif(photo.value->>'file_id', ''),
         (photo.ordinality - 1)::integer
    from jsonb_array_elements(p_photos) with ordinality as photo(value, ordinality);

  -- Upsert tags by slug, then relink the piece.
  insert into public.tags (name, slug)
  select tag->>'name', tag->>'slug'
    from jsonb_array_elements(p_tags) as tag
  on conflict (slug) do nothing;

  delete from public.piece_tags where piece_id = p_id;

  insert into public.piece_tags (piece_id, tag_id)
  select p_id, t.id
    from jsonb_array_elements(p_tags) as tag
    join public.tags t on t.slug = tag->>'slug';
end;
$$;
revoke execute on function public.update_piece from public, anon, authenticated;
grant execute on function public.update_piece to service_role;
