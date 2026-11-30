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

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;
alter table public.admin_users enable row level security;

-- Anyone can view storefront products.
drop policy if exists "Public can view products" on public.products;
create policy "Public can view products"
  on public.products for select using (true);

-- An admin can only see their own allowlist row. Rows are added by the project owner in SQL Editor.
drop policy if exists "Admins can view own admin record" on public.admin_users;
create policy "Admins can view own admin record"
  on public.admin_users for select to authenticated
  using (user_id = auth.uid());

-- Only user IDs explicitly added to admin_users can manage products.
drop policy if exists "Authenticated admins can insert products" on public.products;
drop policy if exists "Allowlisted admins can insert products" on public.products;
create policy "Allowlisted admins can insert products"
  on public.products for insert to authenticated
  with check (exists (select 1 from public.admin_users where user_id = auth.uid()));

drop policy if exists "Authenticated admins can update products" on public.products;
drop policy if exists "Allowlisted admins can update products" on public.products;
create policy "Allowlisted admins can update products"
  on public.products for update to authenticated
  using (exists (select 1 from public.admin_users where user_id = auth.uid()))
  with check (exists (select 1 from public.admin_users where user_id = auth.uid()));

drop policy if exists "Authenticated admins can delete products" on public.products;
drop policy if exists "Allowlisted admins can delete products" on public.products;
create policy "Allowlisted admins can delete products"
  on public.products for delete to authenticated
  using (exists (select 1 from public.admin_users where user_id = auth.uid()));

create index if not exists products_category_idx on public.products(category);
create index if not exists products_created_at_idx on public.products(created_at desc);

-- After creating your admin account in Supabase Authentication, add its UUID:
-- insert into public.admin_users (user_id) values ('YOUR_AUTH_USER_UUID');
