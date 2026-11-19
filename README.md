# BOLEKA — Peer-to-Peer Rental & Selling Platform

BOLEKA (operated by E-BOLEKA (PTY) LTD) is a South African peer-to-peer marketplace for renting and selling items locally — cameras, tools, electronics, party equipment, textbooks and more. Users get dual profiles (client and business), can list items, request items, chat, and get paid through an escrow-style wallet with bank payouts.

**Canonical domain:** [`https://eboleka.co.za`](https://eboleka.co.za) — bare domain only. `www.eboleka.co.za` issues a `308 Permanent Redirect` to the bare domain.

## Key Features

- **Dual profiles** — switch between client and business profiles
- **Listings** — list items for rent, sale, or both (photos, pricing, location, delivery options)
- **Search & discovery** — category filtering and nearby listings
- **Requests & rental agreements** — request items, sign agreements, generate PDFs
- **Messaging** — in-app chat between owners and requesters
- **Payments** — PayFast online payments plus cash collection with QR verification
- **Wallet & payouts** — escrow-style balances, anti-fraud payout state machine, bank payouts
- **Reviews & rewards** — trust signals and user rewards
- **QR scanning** — order pickup and return verification
- **PWA** — installable app shell with offline support
- **SEO** — dynamic sitemap, robots.txt, llms.txt, JSON-LD structured data

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4, Radix UI, Headless UI |
| Database | PostgreSQL (Neon) via Prisma ORM |
| Authentication | Clerk |
| Storage | Cloudflare R2 (S3-compatible) |
| Payments | PayFast |
| Email | Resend |
| Image AI | Google Cloud Vision |
| Push notifications | Firebase Cloud Messaging (FCM) |
| Validation | Zod |
| Client state | Zustand |

## Architecture

- **Agent-native, feature-scoped layout** — new product code lives in `src/features/<feature>/` (e.g. `src/features/orders/`).
- **Server Actions** handle all database mutations (`src/features/<feature>/actions/`); client components only read state or trigger actions.
- **Path alias** `@/*` → project root, so `@/lib/...`, `@/src/...`, and `@/app/...` all resolve.
- **Environment validation** via Zod in `src/lib/env.ts`; client files must never import server secrets.
- See [`.clinerules`](.clinerules) for the full architecture and safety rules.

## Prerequisites

- Node.js 18+ (Node 20 recommended)
- npm
- A PostgreSQL database (e.g. [Neon](https://neon.tech))
- A [Clerk](https://clerk.com) account
- A [Cloudflare R2](https://developers.cloudflare.com/r2/) bucket (for image storage)
- A [PayFast](https://www.payfast.co.za) merchant account (for payments)

## Getting Started

1. Clone the repository
2. Install dependencies:

   ```bash
   npm install
   # or, if peer-dependency conflicts occur:
   npm install --legacy-peer-deps
   ```

3. Create your local environment file:

   ```bash
   cp .env.example .env.local
   ```

   Fill in the values (see [Environment Variables](#environment-variables)).

4. Generate the Prisma client and sync the schema:

   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. (Optional) Seed the database:

   ```bash
   npx prisma db seed
   ```

6. Start the development server:

   ```bash
   npm run dev
   ```

## Environment Variables

Copy `.env.example` to `.env.local` for local development. Production variables are configured in Vercel (see `vercel.json` and `.env.production.example`).

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | ✅ | Neon/PostgreSQL connection string |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | ✅ | Clerk publishable key |
| `CLERK_SECRET_KEY` | ✅ | Clerk secret key |
| `NEXT_PUBLIC_CLERK_SIGN_IN_URL` | — | Clerk sign-in path (default `/auth/login`) |
| `NEXT_PUBLIC_CLERK_SIGN_UP_URL` | — | Clerk sign-up path (default `/auth/signup`) |
| `NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL` | — | Post sign-in redirect (default `/dashboard`) |
| `NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL` | — | Post sign-up redirect (default `/auth/profile-setup`) |
| `NEXT_PUBLIC_APP_URL` | ✅ | Canonical base URL — `https://eboleka.co.za` (no `www`) |
| `PAYFAST_MERCHANT_ID` | ✅ | PayFast merchant ID |
| `PAYFAST_MERCHANT_KEY` | ✅ | PayFast merchant key |
| `PAYFAST_PASS_PHRASE` | — | PayFast passphrase (optional) |
| `R2_ACCESS_KEY_ID` | ✅ | Cloudflare R2 access key |
| `R2_SECRET_ACCESS_KEY` | ✅ | Cloudflare R2 secret key |
| `R2_BUCKET_NAME` | ✅ | R2 bucket name |
| `R2_ACCOUNT_ID` | ✅ | Cloudflare account ID |
| `R2_PUBLIC_URL` | ✅ | Public URL for R2 assets |
| `R2_ENDPOINT` | — | S3 endpoint (optional override) |
| `RESEND_API_KEY` | ✅ | Resend API key for transactional email |
| `GOOGLE_APPLICATION_CREDENTIALS` | — | GCP service account path for Vision |
| `NEXT_PUBLIC_FCM_VAPID_KEY` | — | FCM VAPID key for push notifications |
| `NEXT_PUBLIC_META_PIXEL_ID` | — | Meta Pixel ID |
| `META_ACCESS_TOKEN` | — | Meta Conversions API access token |
| `CRON_SECRET` | — | Secret used to protect cron endpoints |
| `GCE_METADATA_HOST` | — | Set to `disabled` on Vercel to suppress GCP probing |

> `NEXT_PUBLIC_APP_URL` must remain the **bare** `https://eboleka.co.za`. Do not use `www.eboleka.co.za` — it 308-redirects to the bare domain and triggers Google Search Console "Redirect error" warnings.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run check` | Type-check (`tsc --noEmit`) + lint — run before committing |
| `npm run build:prod` | Production build with `NODE_ENV=production` |
| `npm run build:export` | Build + static export (legacy) |

## Project Structure

```
app/                    # Next.js App Router (pages, layouts, API routes, SEO routes)
├── api/                # Route handlers (REST API)
├── auth/               # Clerk auth pages (login, signup, profile setup)
├── dashboard/          # Authenticated dashboard
├── items/              # Item detail pages
├── categories/         # Category pages
├── search/             # Search
├── sitemap.ts          # Dynamic sitemap (force-dynamic)
├── robots.ts           # robots.txt with sitemap reference
├── llms.txt/           # llms.txt route for AI crawlers
└── layout.tsx          # Root layout, metadata, JSON-LD
src/
├── components/         # Reusable UI components
├── features/           # Agent-native feature modules (e.g. orders/)
├── hooks/              # React hooks
├── lib/                # Shared libs (env, services, payfast, pdf, etc.)
├── types/              # TypeScript types
└── context/            # React context providers
lib/                    # Prisma client, listings, email, Clerk auth helpers, etc.
prisma/                 # Prisma schema, migrations, seed
public/                 # Static assets (icons, manifest.json, etc.)
```

## Database

- **ORM:** Prisma
- **Provider:** PostgreSQL (Neon)
- **Models:** `User`, `Item`, `ItemImage`, `Favourite`, `Review`, `RentalAgreement`, `UserRewards`, `Request`, `Message`, `Notification`, `Payment`, `BankAccount`, `Wallet`, `Payout`, `WeeklyPick`
- **Migrations:** `prisma/migrations/`
- **Seed:** `prisma/seed.ts`

Schema changes are applied with:

```bash
npx prisma migrate dev --name <migration-name>   # local development
npx prisma migrate deploy                        # production
npx prisma db push                               # rapid prototyping (used by vercel.json build)
```

## Authentication (Clerk)

Authentication and sessions are handled by **Clerk**. The Prisma `User` model extends Clerk's user data with Boleka-specific fields (profile completion, business profile, location, wallet, etc.). Public routes are declared in `middleware.ts`; everything else is protected with `clerkMiddleware`.

## Storage (Cloudflare R2)

Item images are stored in **Cloudflare R2** (S3-compatible) using the AWS SDK (`@aws-sdk/client-s3`). Configure the `R2_*` variables and add the R2 public hostname to `images.remotePatterns` in `next.config.js`.

## Payments (PayFast)

Payments use **PayFast** for online checkout, plus cash collection with QR-code verification. The platform charges an **8% platform fee** on transactions; business earnings, fees, and net amounts are tracked in the `Wallet` and `Payout` models.

## Deployment (Vercel)

1. Push the repository to GitHub
2. Import the repository in Vercel
3. Configure the environment variables listed above (see `.env.production.example`)
4. Vercel runs the build command defined in `vercel.json`:

   ```bash
   npx prisma generate && npx prisma db push --skip-generate && npm run build
   ```

   (Install uses `npm install --legacy-peer-deps`.)

`vercel.json` already sets `NEXT_PUBLIC_APP_URL` to `https://eboleka.co.za`.

### Scheduled jobs (Vercel Cron)

- `/api/cron/process-payouts` — Tuesdays 02:00 SAST
- `/api/items/weekly-refresh` — Mondays 00:00 SAST

## SEO & Canonical Domain

- **Canonical base URL:** `https://eboleka.co.za` (bare, no `www`)
- `app/sitemap.ts` generates `/sitemap.xml` (dynamic, always reflects live listings)
- `app/robots.ts` exposes `/robots.txt` and references `https://eboleka.co.za/sitemap.xml`
- `app/llms.txt/route.ts` serves `/llms.txt` for AI crawlers
- Page metadata, canonical links, and Open Graph URLs use the bare domain
- JSON-LD structured data (Organization, Product, BreadcrumbList, FAQ) is emitted in `app/layout.tsx` and page components

> Keep all generated URLs on `https://eboleka.co.za` (no `www`) to avoid Google Search Console redirect errors.

## License

Proprietary — private repository. All rights reserved.
