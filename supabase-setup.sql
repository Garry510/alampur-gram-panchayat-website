-- Run this once in your Supabase Dashboard -> SQL Editor
-- Sets up Notices, Works, Inquiries, Slider Photos, Suvichar, and Crop Rates for Alampur GP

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

create table if not exists public.slider_photos (
  id uuid primary key default gen_random_uuid(),
  tag text not null default 'Panchayat Gallery',
  title text not null,
  image_url text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.suvichar_items (
  id uuid primary key default gen_random_uuid(),
  text text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.crop_rates (
  id uuid primary key default gen_random_uuid(),
  crop_name text not null,
  badge_text text not null default 'Govt MSP 2026–27',
  price text not null,
  unit text not null default '/ Quintal',
  note text not null default '',
  icon_class text not null default 'bi-flower2',
  photo_url text default '',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.notices enable row level security;
alter table public.works enable row level security;
alter table public.inquiries enable row level security;
alter table public.slider_photos enable row level security;
alter table public.suvichar_items enable row level security;
alter table public.crop_rates enable row level security;

-- Public read access
create policy "Public can view notices"
  on public.notices for select using (true);

create policy "Public can view works"
  on public.works for select using (true);

create policy "Public can view slider_photos"
  on public.slider_photos for select using (true);

create policy "Public can view suvichar_items"
  on public.suvichar_items for select using (true);

create policy "Public can view crop_rates"
  on public.crop_rates for select using (true);

-- Public can submit citizen inquiries
create policy "Public can submit inquiries"
  on public.inquiries for insert
  with check (status = 'Pending');

-- Authenticated Admin users
create policy "Admin manages notices"
  on public.notices for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admin manages works"
  on public.works for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admin manages slider_photos"
  on public.slider_photos for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admin manages suvichar_items"
  on public.suvichar_items for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admin manages crop_rates"
  on public.crop_rates for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admin views inquiries"
  on public.inquiries for select
  using (auth.role() = 'authenticated');

create policy "Admin updates inquiries"
  on public.inquiries for update
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admin deletes inquiries"
  on public.inquiries for delete
  using (auth.role() = 'authenticated');
