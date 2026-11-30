-- Alkareem Matching Centre: run this file in Supabase SQL Editor.
create extension if not exists pgcrypto;
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  price numeric(12,2) not null default 0 check (price >= 0),
  description text not null default '',
  image_url text,
  in_stock boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.products enable row level security;
-- Storefront visitors may read products only.
drop policy if exists "Public can view products" on public.products;
create policy "Public can view products" on public.products for select using (true);
-- Only authenticated Supabase users can manage products.
drop policy if exists "Authenticated admins can insert products" on public.products;
create policy "Authenticated admins can insert products" on public.products for insert to authenticated with check (true);
drop policy if exists "Authenticated admins can update products" on public.products;
create policy "Authenticated admins can update products" on public.products for update to authenticated using (true) with check (true);
drop policy if exists "Authenticated admins can delete products" on public.products;
create policy "Authenticated admins can delete products" on public.products for delete to authenticated using (true);
create index if not exists products_category_idx on public.products(category);
create index if not exists products_created_at_idx on public.products(created_at desc);
-- IMPORTANT: Only create trusted administrator accounts in Supabase Authentication.
-- For stricter multi-admin control, add an admin allowlist and policies before inviting other users.