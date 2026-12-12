-- Run this once in your Supabase Dashboard -> SQL Editor
-- Sets up Public Notices, Development Works, and Citizen Inquiries for Alampur GP

create table if not exists public.notices (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Gram Sabha',
  notice_date date not null default current_date,
  details text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.works (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  financial_year text not null default '2026-27',
  scheme text not null default 'XV Finance Commission',
  estimated_cost text not null default '',
  expenditure text not null default '',
  status text not null default 'Ongoing',
  created_at timestamptz not null default now()
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  ward text not null,
  phone text default '',
  message text not null,
  status text not null default 'Pending',
  created_at timestamptz not null default now()
);

alter table public.notices enable row level security;
alter table public.works enable row level security;
alter table public.inquiries enable row level security;

-- Public read access for notices and works
create policy "Public can view notices"
  on public.notices for select
  using (true);

create policy "Public can view works"
  on public.works for select
  using (true);

-- Public can submit citizen inquiries
create policy "Public can submit inquiries"
  on public.inquiries for insert
  with check (status = 'Pending');

-- Authenticated Admin users (create your admin account in Supabase Auth -> Users)
create policy "Admin manages notices"
  on public.notices for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admin manages works"
  on public.works for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admin views and updates inquiries"
  on public.inquiries for select
  using (auth.role() = 'authenticated');

create policy "Admin updates inquiries"
  on public.inquiries for update
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admin deletes inquiries"
  on public.inquiries for delete
  using (auth.role() = 'authenticated');
