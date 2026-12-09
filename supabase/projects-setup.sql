create extension if not exists pgcrypto;
create table if not exists public.plumbing_projects (
 id uuid primary key default gen_random_uuid(),
 title text not null,
 category text not null,
 description text not null,
 location text not null default '',
 image_url text not null,
 image_path text not null,
 completed_at date,
 published boolean not null default true,
 created_at timestamptz not null default now()
);
alter table public.plumbing_projects enable row level security;
-- Reads and writes are performed by the server using SUPABASE_SERVICE_ROLE_KEY.
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('plumbing-projects','plumbing-projects',true,8388608,array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public=true,file_size_limit=8388608,allowed_mime_types=array['image/jpeg','image/png','image/webp'];
