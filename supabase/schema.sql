-- Initial schema: pieces, images and tags.
-- Run once in the Supabase SQL Editor. It is all-or-nothing (single transaction).
-- Access model: only the app server reads and writes, using the secret key (service_role).

begin;

create type public.piece_status as enum ('draft', 'active', 'paused', 'reserved', 'sold');

create table public.pieces (
  id                uuid primary key default gen_random_uuid(),
  short_id          text not null unique check (short_id ~ '^[a-z0-9]{6}$'),
  title             text,
  short_description text check (char_length(short_description) <= 80),
  description       text,
  quantity          integer not null default 1 check (quantity >= 0),
  height_cm         numeric(6,1) check (height_cm > 0),
  width_cm          numeric(6,1) check (width_cm > 0),
  depth_cm          numeric(6,1) check (depth_cm > 0),
  diameter_cm       numeric(6,1) check (diameter_cm > 0),
  weight_g          integer check (weight_g > 0),
  price             numeric(10,2) check (price >= 0),
  status            public.piece_status not null default 'draft',
  created_at        timestamptz not null default now(),
  updated_at        timestamptz,

  -- Only drafts may be incomplete.
  constraint pieces_publishable check (
    status = 'draft' or (
      btrim(coalesce(title, '')) <> ''
      and btrim(coalesce(short_description, '')) <> ''
      and price is not null
    )
  ),
  -- A piece without stock cannot be listed.
  constraint pieces_stock check (quantity > 0 or status not in ('active', 'reserved'))
);

create index pieces_status_created_at_idx on public.pieces (status, created_at desc);

create table public.piece_images (
  id               uuid primary key default gen_random_uuid(),
  piece_id         uuid not null references public.pieces (id) on delete cascade,
  url              text not null,
  imagekit_file_id text,
  position         integer not null check (position >= 0),
  alt              text,
  -- Deferrable so photos can be reordered in a single statement.
  unique (piece_id, position) deferrable initially immediate
);

create table public.tags (
  id   uuid primary key default gen_random_uuid(),
  name text collate "es-VE-x-icu" not null check (btrim(name) <> ''),
  -- 'all' is reserved by the catalog filter.
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and slug <> 'all')
);

create table public.piece_tags (
  piece_id uuid not null references public.pieces (id) on delete cascade,
  tag_id   uuid not null references public.tags (id) on delete cascade,
  primary key (piece_id, tag_id)
);

create index piece_tags_tag_id_idx on public.piece_tags (tag_id);

create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger pieces_set_updated_at
  before update on public.pieces
  for each row execute function public.set_updated_at();

-- RLS on with no policies: the public keys cannot read or write anything.
alter table public.pieces       enable row level security;
alter table public.piece_images enable row level security;
alter table public.tags         enable row level security;
alter table public.piece_tags   enable row level security;

revoke all on public.pieces, public.piece_images, public.tags, public.piece_tags
  from anon, authenticated;
grant select, insert, update, delete
  on public.pieces, public.piece_images, public.tags, public.piece_tags
  to service_role;

insert into public.tags (name, slug) values ('utilitaria', 'utilitaria');

commit;