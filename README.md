# Trailmix Companion App (External)

External app for Salesforce Admin Trailmix guidance—progress sync from Trailhead Tracker via Salesforce API, knowledge checks, practice tests, cadence nudges, and career track guidance.

## Stack Choices
- **Frontend:** Next.js 14 (App Router) on **Netlify**
- **Auth (learners):** Google OAuth via NextAuth (JWT sessions)
- **Backend/API:** Next.js API routes + **Netlify Functions** for cron/webhooks
- **DB:** Postgres (use Supabase/Railway/RDS)
- **Email:** Postmark (transactional templates)
- **Salesforce:** Connected App + **JWT Bearer** server-to-server OAuth using an **integration user**

## Quick Start
1. Create a Postgres DB and set `DATABASE_URL`.
2. Copy `.env.example` to `.env.local` and fill values.
3. `npm install` then `npm run dev`.
4. Run migrations: `npm run migrate:apply`.
5. Deploy to Netlify; scheduled function `sf-sync` runs every 10 minutes.

## Salesforce Setup (JWT)
- Create a Connected App with JWT Bearer flow enabled.
- Upload your public key (generated from a PKCS8 private key).
- Grant OAuth scope: `api` + `refresh_token` (if needed).
- Create/assign an **integration user** with read access to Trailhead Tracker objects.
- Set env vars: `SF_CLIENT_ID`, `SF_USERNAME`, `SF_JWT_PRIVATE_KEY_B64` (base64 of your PEM private key), `SF_LOGIN_URL`.

## Endpoints
- `/api/progress`, `/api/timeline`, `/api/quizzes/next`, `/api/tests`, `/api/tests/[id]/submit`, `/api/career/tasks`
- Netlify functions: `sf-sync` (cron), `email-webhook`

## Notes
- Replace placeholder UI with your CloudStrategik branding.
- Add role-based access and link users to Trailhead emails (we assume they match).

## Roadmap
- Implement DB queries in API routes
- Upsert logic in `netlify/functions/sf-sync.ts`
- Postmark template keys & webhook verification
- SRS scheduling job (additional scheduled function)
- Career wizard forms & templates
