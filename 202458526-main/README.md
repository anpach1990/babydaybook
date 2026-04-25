# Baby Admin

Baby Admin is a polished MVP web app for new parents built around one promise: help exhausted parents know what to do next. It combines tracking signals with practical, age-aware guidance.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Supabase-ready data layer scaffolding

## Features

- Homepage
- Calm dashboard centered on one next recommended action
- Age-based routine suggestions and personalized summaries
- Baby profile (name, birth date, sex, notes)
- Feeding tracker form + recent logs
- Sleep tracker form + recent logs
- Diaper tracker form + recent logs
- Growth tracking section
- Vaccine and checkup reminders section
- Practical AI assistant that returns concrete next steps
- Mobile-first responsive UI with calm, soft styling
- Sample data for one baby

## Local Run

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables:

```bash
cp .env.example .env.local
```

Set these values in `.env.local` when you are ready to connect Supabase:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

3. Start the development server:

```bash
npm run dev
```

4. Open the app:

- [http://localhost:3000](http://localhost:3000)

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Supabase Notes

- Client setup: `lib/supabase/client.ts`
- Server helper: `lib/supabase/server.ts`
- Starter schema: `supabase/schema.sql`

The current MVP uses local sample data from `lib/data/sample-data.ts` so it runs immediately.
