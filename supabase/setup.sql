-- Run this ONCE in Supabase: SQL Editor > New query > paste > Run.
-- Before running, replace admin@example.com (appears 5 times) with the admin's real email.
-- To allow more than one admin, use:  in ('one@email.com', 'two@email.com')

create table if not exists public.site_content (
  id int primary key default 1,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  constraint single_row check (id = 1)
);

alter table public.site_content enable row level security;

-- Everyone can read the website content.
create policy "Anyone can read site content"
  on public.site_content for select using (true);

-- Only the admin email can change it.
create policy "Admin can insert site content"
  on public.site_content for insert to authenticated
  with check ((auth.jwt() ->> 'email') in ('admin@example.com'));

create policy "Admin can update site content"
  on public.site_content for update to authenticated
  using ((auth.jwt() ->> 'email') in ('admin@example.com'))
  with check ((auth.jwt() ->> 'email') in ('admin@example.com'));

-- Storage for uploaded photos and videos.
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "Anyone can view media"
  on storage.objects for select using (bucket_id = 'media');

create policy "Admin can upload media"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and (auth.jwt() ->> 'email') in ('admin@example.com'));

create policy "Admin can replace media"
  on storage.objects for update to authenticated
  using (bucket_id = 'media' and (auth.jwt() ->> 'email') in ('admin@example.com'));

create policy "Admin can delete media"
  on storage.objects for delete to authenticated
  using (bucket_id = 'media' and (auth.jwt() ->> 'email') in ('admin@example.com'));
