create extension if not exists pgcrypto;

create table if not exists public.works (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text not null,
  image_url text not null,
  tags text[] not null default '{}',
  is_featured_tab text not null,
  sort_order int4 not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.case_study (
  id int4 primary key check (id = 1),
  hero_title text not null,
  hero_subtitle text not null,
  hero_image_url text not null,
  category text not null,
  role text not null,
  client text not null,
  overview_body text not null,
  challenge_body text not null,
  objectives text[] not null default '{}',
  role_description text not null,
  image_mid_left_url text not null,
  image_mid_right_url text not null,
  outcome_quote text not null,
  reflection_body text not null,
  updated_at timestamptz not null default now()
);

create or replace function public.set_case_study_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists case_study_set_updated_at on public.case_study;

create trigger case_study_set_updated_at
before update on public.case_study
for each row
execute function public.set_case_study_updated_at();

insert into public.case_study (
  id,
  hero_title,
  hero_subtitle,
  hero_image_url,
  category,
  role,
  client,
  overview_body,
  challenge_body,
  objectives,
  role_description,
  image_mid_left_url,
  image_mid_right_url,
  outcome_quote,
  reflection_body
)
values (
  1,
  'Dualangka SEO Article.',
  'Strategizing and executing a content ecosystem for Dualangka to bridge the gap between technical authority and organic search visibility through editorial excellence.',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB_hSDTt8kkOCjQkJYiuwS3t-waC-G98o1a0K1MTmgYaOrJb6QE7Fy1opiML5JBHduu-szTJUaw6c2nghpHRHHxQ4XHt2RhneX1l7Y3zua-r-eNBd5Nvp1CWSSlL7Lw8JiMR32qICVqujwg3d0Sc_WI2oXT02uandaCf9vO9KdUUvyv2OSEM5LzC7kOSs2ZOedG4Sf3Oxjg3REFsYjMEvXsjVfj0l94QBzda2gH1b3MUVQoZshDhKVjf9IU48dIuvJ5ApUadsGcS5c',
  'SEO Content Writing',
  'SEO Content Writer',
  'Real Project',
  'Dualangka faced a significant challenge in its digital footprint. While the core product was robust, the lack of original blog content created a content vacuum that hindered organic discovery.',
  'Zero blog presence meant no entry points for informational search queries. The brand needed to transition from being a silent utility to an industry voice while ensuring all content perfectly aligned with brand identity and technical accuracy.',
  array[
    'Create authoritative SEO-optimized articles',
    'Build a sustainable content ecosystem',
    'Expand brand reach via long-tail keywords'
  ]::text[],
  'Owned the entire content lifecycle: from the initial spark of an idea through deep keyword research, structuring complex information, drafting, and final SEO refinement.',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCHz7QkHuc7-q4d8lMEeFJnl25EoKAozHRH8AvZg359TZOpeEwH-p09NOLSAhBzX7-2qJr97pTT93MoYPAA7ICYiraozKwtsqg_MTttYFiAUVHpLAf1B7m51dWPafuJ2HHhy50npzS05hQzHSCeEyqyxGOnD-hWTC_g4gkucXbVbUhcLtUhyOngk8PGdqUV-CqStJO7xMXX0XQ-ZfsJ8G_3m-elbQQ11SyMTsWQxrLQKwUvgGy_LmkbZGtPQQtPTSFRfosB7Dfd29c',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAlhTwl19-JN0TreGPYCax0MrM_o9-hK9CuCinJQ-pg-LQC_oFMO-o08Qtq4qLYlYDdREW9Y8QORpSx2uXKX2Z_eppSSW8O5es7VTxwXjBVkJmbg7PXzgTYXTHlg3f6WOYKF9G7ZB1KQoGFBzFxsDhSGeI7YJQ0tdEx-LGR2ibhQMhqTy6pOJPwxy0F75xHmM-EubcOezolCQqmUjvSds5eqwSfDd6NWIWXbnodGriDV6A_qzas5Qycell9mPyGcxSWYeTMxMWvGCs',
  'The published article helped strengthen the website''s content foundation and contributed to improved SEO visibility.',
  'Writing for Dualangka was an exercise in balancing algorithmic demands with human utility. It reaffirmed that SEO isn''t just about keywords; it''s about building trust.'
)
on conflict (id) do nothing;

alter table public.works enable row level security;
alter table public.case_study enable row level security;

drop policy if exists "Public can read works" on public.works;
create policy "Public can read works"
on public.works
for select
to anon, authenticated
using (true);

drop policy if exists "Authenticated can manage works" on public.works;
create policy "Authenticated can manage works"
on public.works
for all
to authenticated
using (true)
with check (true);

drop policy if exists "Public can read case study" on public.case_study;
create policy "Public can read case study"
on public.case_study
for select
to anon, authenticated
using (true);

drop policy if exists "Authenticated can update case study" on public.case_study;
create policy "Authenticated can update case study"
on public.case_study
for update
to authenticated
using (true)
with check (true);

drop policy if exists "Authenticated can insert case study" on public.case_study;
create policy "Authenticated can insert case study"
on public.case_study
for insert
to authenticated
with check (true);

insert into storage.buckets (id, name, public)
values ('portfolio-assets', 'portfolio-assets', true)
on conflict (id) do nothing;

drop policy if exists "Public can view portfolio assets" on storage.objects;
create policy "Public can view portfolio assets"
on storage.objects
for select
to public
using (bucket_id = 'portfolio-assets');

drop policy if exists "Authenticated can upload portfolio assets" on storage.objects;
create policy "Authenticated can upload portfolio assets"
on storage.objects
for insert
to authenticated
with check (bucket_id = 'portfolio-assets');

drop policy if exists "Authenticated can update portfolio assets" on storage.objects;
create policy "Authenticated can update portfolio assets"
on storage.objects
for update
to authenticated
using (bucket_id = 'portfolio-assets')
with check (bucket_id = 'portfolio-assets');

drop policy if exists "Authenticated can delete portfolio assets" on storage.objects;
create policy "Authenticated can delete portfolio assets"
on storage.objects
for delete
to authenticated
using (bucket_id = 'portfolio-assets');
