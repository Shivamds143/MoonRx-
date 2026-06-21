# MoonRx - Smart M.Pharm Companion

MoonRx is a polished React dashboard for M.Pharm students to manage syllabus progress, notes, flashcards, research papers, exam planning, CGPA goals, study analytics, and daily reflection. The interface uses a subtle moon-inspired academic theme without becoming a novelty site.

## Tech Stack

- React 19, Vite, TypeScript
- Tailwind CSS, Framer Motion, lucide-react, Recharts
- React Router, React Hook Form, Zustand
- Supabase Auth, PostgreSQL, Storage

## Run Locally

```bash
npm install
cp .env.example .env
npm run dev
```

Open the local URL shown by Vite.

## Supabase Setup

1. Create a Supabase project.
2. Copy `.env.example` to `.env`.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. In Supabase SQL Editor, run `supabase/schema.sql`.
5. Enable Google OAuth in Supabase Auth if you want Google login.
6. Add your local and Vercel URLs to Supabase Auth redirect URLs.

## Deployment

1. Push this folder to GitHub.
2. Import the repository in Vercel.
3. Add the same environment variables in Vercel.
4. Deploy with the default Vite settings.

## Project Structure

```text
src/
  components/      Shared layout, glass cards, moon motivation, progress ring
  data/            Demo seed data for subjects, notes, cards, papers, exams
  lib/             Supabase client setup
  pages/           Product modules and routes
  store/           Zustand app state
  styles.css       Tailwind layers and product styling
supabase/
  schema.sql       PostgreSQL tables, RLS policies, storage bucket
```

## Notes

The app includes local demo data so the UI is useful immediately. Supabase integration is prepared in `src/lib/supabase.ts` and the schema is ready for persistence. Replace or extend the demo store actions with Supabase queries as you connect production data.
