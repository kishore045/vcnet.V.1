# VCNet

VCNet is a production-ready WhatsApp automation SaaS starter built with Next.js, React, Express, Supabase, Evolution API, JWT auth, and OpenAI.

## Features

- WhatsApp QR login with session management and multi-device instance support
- Premium dark responsive SaaS UI with dashboards, glass cards, and smooth interactions
- Quick Blast page for instant bulk WhatsApp sending with queue, delay, duplicate detection, retry, and delivery status
- CSV/manual contact upload, personalization, media metadata, progress tracking, and reports
- Automation rules for auto replies, welcomes, away messages, keywords, and scheduled messages
- AI chatbot service with OpenAI, Tamil/English support, and FAQ context
- Contacts with tags, search, filtering, export-ready data model
- Admin panel for users, subscriptions, analytics, and account status controls
- Secure Express API with Helmet, CORS, rate limits, JWT middleware, and Supabase service wrapper

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env.local
cp .env.example .env
```

3. Fill Supabase, Evolution API, OpenAI, and JWT values.

4. Run both apps:

```bash
npm run dev
```

5. Open:

- Frontend: http://localhost:3000
- API health: http://localhost:4000/api/health

## Supabase Tables

Create these tables in Supabase:

```sql
create table profiles (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  name text,
  role text default 'user',
  status text default 'active',
  subscription text default 'starter',
  created_at timestamptz default now()
);

create table whatsapp_instances (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  instance_name text not null,
  phone text,
  status text default 'disconnected',
  created_at timestamptz default now()
);

create table contacts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  name text,
  phone text not null,
  tags text[] default '{}',
  source text default 'manual',
  created_at timestamptz default now()
);

create table campaigns (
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

create table automation_rules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  type text not null,
  keyword text,
  response text not null,
  enabled boolean default true,
  schedule_at timestamptz,
  created_at timestamptz default now()
);

create table message_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  instance_name text,
  phone text not null,
  message text,
  status text default 'queued',
  error text,
  created_at timestamptz default now()
);
```

## Deployment Guide

### Frontend

Deploy the Next.js app to Vercel, Netlify, or any Node host. Set `NEXT_PUBLIC_API_URL` to your Express API URL and add Supabase public variables.

### Backend

Deploy `server/index.js` to Render, Railway, Fly.io, or a VPS. Set `PORT`, `JWT_SECRET`, `CORS_ORIGIN`, Supabase service credentials, Evolution API credentials, and OpenAI credentials.

### Production Checklist

- Use HTTPS for frontend, API, Evolution API, and Supabase
- Rotate `JWT_SECRET` and keep service-role keys server-side only
- Enable Supabase Row Level Security for user-owned tables
- Configure Evolution API webhooks to call `/api/webhooks/evolution`
- Add a queue provider such as BullMQ/Redis for very large campaigns
- Configure observability with Sentry/OpenTelemetry and API logs
- Set strict CORS to your production frontend domain
