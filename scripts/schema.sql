-- Skema GrowTech
-- Dijalankan berulang kali dengan aman (idempotent).

create table if not exists services (
  id serial primary key,
  icon text not null,
  title text not null,
  description text not null,
  tags text[] not null default '{}',
  sort_order int not null default 0
);

create table if not exists plans (
  id serial primary key,
  name text not null,
  audience text not null,
  price text not null,
  price_note text not null default '',
  features text[] not null default '{}',
  highlighted boolean not null default false,
  cta_label text not null default 'Pilih paket',
  sort_order int not null default 0
);

create table if not exists posts (
  id serial primary key,
  slug text unique not null,
  title text not null,
  excerpt text not null,
  body text not null,
  category text not null,
  cover text not null default 'code',
  published_at date not null default current_date
);

create table if not exists faqs (
  id serial primary key,
  question text not null,
  answer text not null,
  sort_order int not null default 0
);

create table if not exists leads (
  id serial primary key,
  name text not null,
  email text not null,
  phone text,
  service text,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists admin_credentials (
  id smallint primary key default 1 check (id = 1),
  email text not null,
  password_hash text not null,
  session_version int not null default 1,
  updated_at timestamptz not null default now()
);

create table if not exists admin_password_reset_tokens (
  id serial primary key,
  token_hash text unique not null,
  expires_at timestamptz not null,
  used_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx on leads (created_at desc);
create index if not exists posts_published_at_idx on posts (published_at desc);
create index if not exists admin_password_reset_tokens_expires_idx
  on admin_password_reset_tokens (expires_at);

-- Kolom tambahan untuk panel admin (idempotent, aman untuk database lama).
alter table services add column if not exists category text not null default 'Build';
alter table services add column if not exists updated_at timestamptz not null default now();
alter table plans add column if not exists updated_at timestamptz not null default now();
alter table posts add column if not exists updated_at timestamptz not null default now();
alter table faqs add column if not exists updated_at timestamptz not null default now();
alter table leads add column if not exists status text not null default 'baru';
alter table leads add column if not exists updated_at timestamptz not null default now();

-- Slug & kategori paket: membedakan paket proyek dan paket maintenance.
alter table plans add column if not exists slug text;
alter table plans add column if not exists category text not null default 'project';
update plans
set slug = trim(both '-' from regexp_replace(lower(name), '[^a-z0-9]+', '-', 'g'))
where slug is null or slug = '';
create unique index if not exists plans_slug_idx on plans (slug);

-- Portofolio / studi kasus.
create table if not exists projects (
  id serial primary key,
  slug text unique not null,
  title text not null,
  client text not null default '',
  summary text not null,
  problem text not null default '',
  solution text not null default '',
  result text not null default '',
  services text[] not null default '{}',
  stack text[] not null default '{}',
  cover text not null default 'code',
  url text not null default '',
  year text not null default '',
  published_at date not null default current_date,
  sort_order int not null default 0,
  updated_at timestamptz not null default now()
);

-- Lowongan karir.
create table if not exists careers (
  id serial primary key,
  slug text unique not null,
  title text not null,
  type text not null default 'Full-time',
  location text not null default 'Remote / Indonesia',
  summary text not null,
  description text not null,
  requirements text[] not null default '{}',
  is_open boolean not null default true,
  sort_order int not null default 0,
  updated_at timestamptz not null default now()
);

-- Pendaftaran program partner.
create table if not exists partner_applications (
  id serial primary key,
  name text not null,
  email text not null,
  phone text,
  company text,
  website text,
  message text not null,
  status text not null default 'baru',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists projects_published_at_idx on projects (published_at desc);
create index if not exists partner_applications_created_at_idx on partner_applications (created_at desc);

-- Logo dan kategori proyek untuk tampilan portofolio produk.
alter table projects add column if not exists logo text not null default '';
alter table projects add column if not exists category text not null default '';
