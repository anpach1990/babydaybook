# BabyBrief

BabyBrief is a full couple-focused newborn operations system for first-time parents. It helps exhausted caregivers coordinate night care, hand off responsibilities, share invisible work, request relief, organize baby admin, ask for support, and prepare factual pediatrician conversations without providing medical advice.

## Product guardrails

- BabyBrief does **not** provide medical advice, diagnosis, treatment, medication dosing, or medical decision-making.
- It only summarizes parent-entered observations, organizes care logistics, drafts pediatrician questions/messages, and shows a conservative urgent banner for explicit emergency keywords.
- Current private-beta storage is local/demo-first unless real backend auth and persistence are connected.

## Stack

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- Prisma schema scaffolded for PostgreSQL
- Auth.js / NextAuth credentials scaffold
- Zod validation helpers
- Vitest test suite

## Current MVP coverage

- Public landing page at `/`
- Onboarding at `/onboarding`
- Shared dashboard at `/dashboard`
- Shared log at `/log`
- Night Shift Mode at `/night`
- Parent handoff at `/handoff`
- Takeover request flow at `/takeover`
- While-you-slept recap at `/while-you-slept`
- Shift schedule at `/shifts`
- Night care plan at `/night-care-plan`
- Workload dashboard at `/workload`
- Invisible work dashboard at `/invisible-work`
- Pattern summaries from logs at `/patterns`
- Pediatrician prep at `/visit-prep`
- Doctor message draft at `/doctor-message`
- Export preview at `/export`
- Newborn checklist at `/checklist`
- Baby Admin Vault at `/admin-vault`
- Support Circle at `/support-circle`
- Partner Check-In at `/partner-check-in`
- Public pricing at `/pricing`
- Upgrade flow at `/upgrade`
- Billing settings at `/settings/billing`
- Subscription result pages at `/subscription-success` and `/subscription-cancelled`
- Login and signup pages
- Privacy and safety pages under `/privacy`, `/settings/privacy`, and `/settings/safety`

## Demo mode and backend status

- The UI currently runs in a **private-beta demo mode** that does not require a database during build.
- Prisma is scaffolded in `prisma/schema.prisma` for a future PostgreSQL-backed rollout.
- Auth.js is scaffolded in `app/api/auth/[...nextauth]/route.ts` and `lib/auth-config.ts`.
- Current in-browser auth/storage remains local for fast MVP iteration.

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Optional: add environment variables if you want to prepare real backend wiring later.

Example values to add in `.env.local` when you connect production services:

```bash
DATABASE_URL=postgresql://...
NEXTAUTH_SECRET=replace-me
NEXTAUTH_URL=http://localhost:3000
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_PLUS_MONTHLY=price_...
STRIPE_PRICE_PLUS_ANNUAL=price_...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

3. Start the app:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
```

5. Run tests:

```bash
npm test
```

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm test
npm run test:watch
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

## Stripe setup

BabyBrief uses Stripe Checkout and the Stripe Customer Portal for subscriptions.

Required environment variables:

- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `STRIPE_PRICE_PLUS_MONTHLY`
- `STRIPE_PRICE_PLUS_ANNUAL`
- `NEXT_PUBLIC_APP_URL`

Recommended product setup in Stripe:

1. Create one product for `BabyBrief Plus Monthly`.
2. Create one recurring monthly price at `$5.99/month`.
3. Create one product for `BabyBrief Plus Annual` or add an annual recurring price to the same product.
4. Create one recurring annual price at `$49/year`.
5. Copy those Stripe price ids into:
   - `STRIPE_PRICE_PLUS_MONTHLY`
   - `STRIPE_PRICE_PLUS_ANNUAL`

Checkout behavior:

- Both paid plans are configured to use a `3-day free trial`.
- Free plan stays `$0 forever` and does not use a trial.

Webhook endpoint:

- Configure Stripe to send events to:

```bash
POST /api/stripe/webhook
```

Handled events:

- `checkout.session.completed`
- `customer.subscription.created`
- `customer.subscription.updated`
- `customer.subscription.deleted`
- `invoice.payment_succeeded`
- `invoice.payment_failed`

Local testing ideas:

1. Run the app locally:

```bash
npm run dev
```

2. Expose your local app with a tunnel if needed.
3. Point Stripe webhooks to your local `/api/stripe/webhook` endpoint.
4. Test checkout from `/pricing`, `/upgrade`, or `/settings/billing`.
5. Use `npm test` after billing changes to verify access rules and trial copy.

## Data model scaffold

Prisma models are scaffolded for:

- User
- Family
- Baby
- CaregiverMembership
- CaregiverInvite
- BabyLog
- FeedingLog
- DiaperLog
- SleepLog
- TemperatureLog
- ObservationLog
- MedicationLog
- CaregiverShift
- NightCarePlan
- HandoffSummary
- TakeoverRequest
- WhileYouSleptRecap
- QuickNotePreset
- CaregiverWorkloadStats
- InvisibleWorkTask
- PediatricianQuestion
- DoctorMessageDraft
- ExportedVisitSummary
- NewbornChecklistItem
- BabyAdminDocument
- SupportCircleMember
- SupportTask
- PartnerCheckIn

## Tests included

`tests/babybrief.test.tsx` covers:

- handoff summary generation
- current shift calculation
- night care plan display logic
- takeover request generation
- while-you-slept recap generation
- workload stats
- invisible work stats
- newborn pattern summary
- pediatrician visit prep summary
- doctor message draft generation
- emergency keyword detection
- forbidden medical phrase detection
- support circle permissions
- one-hand mode accessibility helper basics

## Important implementation note

The current build intentionally avoids requiring `DATABASE_URL` at build time so private beta deploys can succeed before the PostgreSQL backend is fully connected.
