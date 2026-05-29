# VCNet Deployment Guide

## Environments

Use two deployed services:

- `vcnet-web`: Next.js frontend
- `vcnet-api`: Express backend

## Frontend Deployment

Recommended: Vercel.

1. Import this repository.
2. Set build command to `npm run build`.
3. Set output/runtime to Next.js defaults.
4. Add environment variables:
   - `NEXT_PUBLIC_APP_URL`
   - `NEXT_PUBLIC_API_URL`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Deploy.

## Backend Deployment

Recommended: Render, Railway, Fly.io, or a VPS process manager.

1. Set start command to `npm run start:api`.
2. Add environment variables:
   - `PORT`
   - `NODE_ENV=production`
   - `JWT_SECRET`
   - `CORS_ORIGIN`
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `EVOLUTION_API_URL`
   - `EVOLUTION_API_KEY`
   - `OPENAI_API_KEY`
   - `OPENAI_MODEL`
3. Configure health checks against `/api/health`.

## Evolution API

1. Deploy or subscribe to an Evolution API instance.
2. Create an API key.
3. Set webhook URL to `https://your-api-domain.com/api/webhooks/evolution`.
4. Enable message-upsert events for AI auto reply.

## Security Hardening

- Keep Supabase service-role keys only on the backend.
- Enable Supabase RLS policies for user-owned rows.
- Restrict CORS to the frontend production URL.
- Put the API behind HTTPS.
- Add Redis/BullMQ before sending very large broadcasts.
- Store media uploads in Supabase Storage or S3 with signed URLs.
