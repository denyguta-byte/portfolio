# Deny Gutawan Portfolio

Next.js 16 portfolio site with a lightweight Supabase CMS.

## Stack

- Next.js App Router
- React 19
- Supabase Auth, Database, Storage
- Tailwind CSS

## Routes

- `/` public homepage
- `/case-study` public case study page
- `/admin/login` admin login
- `/admin/works` manage featured work cards
- `/admin/case-study` edit the single case study record

## Local Development

```bash
npm install
npm run dev
```

Required env vars:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

## Supabase Setup

Run the SQL in [supabase/schema.sql](./supabase/schema.sql) inside Supabase SQL Editor.

That script creates:

- `works`
- `case_study`
- RLS policies
- public `portfolio-assets` bucket

## Deploy

1. Push this repo to GitHub
2. Import it into Vercel
3. Add the env vars in Vercel Project Settings
4. Deploy

## Verification

```bash
npm run lint
npm run build
```
