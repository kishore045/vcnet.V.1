create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  name text,
  role text default 'user',
  status text default 'active',
  subscription text default 'starter',
  created_at timestamptz default now()
);

create table if not exists whatsapp_instances (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  instance_name text not null,
  phone text,
  status text default 'disconnected',
  created_at timestamptz default now()
);

create table if not exists contacts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  name text,
  phone text not null,
  tags text[] default '{}',
  source text default 'manual',
  created_at timestamptz default now()
);

create table if not exists campaigns (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  name text not null,
  message text not null,
  status text default 'draft',
  total int default 0,
  sent int default 0,
  failed int default 0,
  created_at timestamptz default now()
);

create table if not exists automation_rules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  type text not null,
  keyword text,
  response text not null,
  enabled boolean default true,
  schedule_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists message_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  instance_name text,
  phone text not null,
  message text,
  status text default 'queued',
  error text,
  created_at timestamptz default now()
);
