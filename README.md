# Samachar Setu — Gujarati news portal (Stage 2 · Frontend)

Public website for a regional Gujarati news portal, with a 3-step online booking/enquiry flow
(display ads, sponsored stories, classifieds, event coverage) connected to the Stage 1 backend.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · shadcn/ui-style components
(Radix primitives) · React Hook Form + Zod · Resend (email) · Vitest

## Quick start

```bash
npm install
cp .env.example .env.local   # leave API_BASE_URL empty to use built-in sample data
npm run dev                  # http://localhost:3000
npm test                     # validation unit tests
npm run build && npm start   # production build (shows which pages are SSG/ISR)
```

## How it meets the brief

| Requirement | Where |
|---|---|
| React/Next.js + component library | `src/components/ui/*` (shadcn/ui conventions, Radix `Slot`/`Label`, `cva`) |
| API integration | `src/lib/api.ts` — typed client, timeouts, ISR cache tags; falls back to `src/lib/mock-data.ts` when `API_BASE_URL` is unset |
| Loading states | `loading.tsx` skeletons per route; "Checking availability…" in step 1; "Sending…" on submit |
| Error states | `error.tsx` boundary with retry; slot-loading error with Retry; submit errors (network, 409 slot taken, 422 field errors mapped back onto fields) |
| Empty states | Home with no stories; empty category (`/category/education` in sample data); no slots on a date (Sundays in sample data); no bookable packages |
| Multi-step form with validation | `src/components/booking/*` — one Zod schema (`src/lib/booking-schema.ts`) validates per step on the client **and** again on the server |
| SEO meta tags | Root `metadata` + per-page `generateMetadata`: title template, description, canonical, Open Graph, Twitter, robots; JSON-LD `NewsArticle`, `BreadcrumbList`, `NewsMediaOrganization`, `CollectionPage`; generated OG image |
| Sitemap | `src/app/sitemap.ts` → `/sitemap.xml` (home, categories, every article, booking page); `robots.ts` → `/robots.txt` |
| Confirmation email trigger | `POST /api/bookings` → backend `POST /bookings` → if the backend didn't send the email (`emailSent !== true`) it sends one via Resend (`src/lib/email.ts`) |
| SSR/SSG for all public pages | See table below |
| Responsive & accessible | See accessibility section |

### Rendering strategy

| Route | Mode |
|---|---|
| `/` | SSG + ISR (revalidate 300 s) |
| `/news/[slug]` | SSG via `generateStaticParams` + ISR; unseen slugs render on first request then cache |
| `/category/[slug]` | SSG + ISR |
| `/book` | SSG (packages fetched at build, revalidate 1 h); form hydrates on the client |
| `/book/confirmation` | SSR (reads `?ref=`), `noindex` |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/opengraph-image` | Generated at build |

To refresh content instantly when an editor publishes, add a revalidation webhook that calls
`revalidateTag('articles')` — the fetches are already tagged.

## Backend contract

Set `API_BASE_URL` (and optional `API_KEY`, sent as `Authorization: Bearer …`). Expected endpoints,
all JSON. If your Stage 1 API differs, adapt only `src/lib/api.ts`; types are in `src/lib/types.ts`.

| Method & path | Returns |
|---|---|
| `GET /categories` | `Category[]` — `{ slug, name, nameEn }` |
| `GET /articles?category=&limit=` | `Article[]`, newest first |
| `GET /articles/:slug` | `Article` or 404 |
| `GET /booking/packages` | `BookingPackage[]` — `{ id, name, nameGu, description, priceFrom, unit }` |
| `GET /booking/availability?packageId=&date=YYYY-MM-DD` | `Slot[]` — `{ id, label, available }` |
| `POST /bookings` | `{ reference, emailSent? }` (201); 409 if slot taken; 422 `{ fieldErrors }` |

Booking request body: `packageId, edition, date, slotId, name, email, phone, company, gstin, message, consent`.

### Booking flow

1. **Service & schedule** — package (radio cards), edition, date (tomorrow → +90 days), live slot availability
2. **Your details** — name, email, Indian mobile, optional business and GSTIN, requirement
3. **Review & confirm** — summary with Edit links, consent checkbox, submit

The server route re-validates the payload, re-checks the package and slot (rejects stale or tampered
requests), creates the booking, triggers the email, and redirects to `/book/confirmation?ref=…`.
A hidden honeypot field filters simple bots.

## Confirmation email

1. Create a free account at resend.com, verify a sending domain (or use `onboarding@resend.dev` to send to your own address while testing).
2. Set `RESEND_API_KEY`, `EMAIL_FROM`, `EMAIL_REPLY_TO`.
3. Without a key the app logs the email it would have sent and the confirmation page says email isn't configured, so the flow still works on a preview.

If the backend already sends emails, return `emailSent: true` from `POST /bookings` and the frontend won't send a duplicate.

## Accessibility

- Skip link, landmark regions, one `h1` per page, logical heading order
- `lang="gu"` on the document, `lang="en"` on English sections so screen readers switch voices
- Every field has a visible label; hints and errors are tied with `aria-describedby`; invalid fields get `aria-invalid`
- On a failed step, focus moves to the first invalid field; on step change, focus moves to the step heading
- Stepper uses `aria-current="step"`; completed steps are buttons to go back
- Live regions for slot loading/results and submit errors
- Native radios/checkbox/select for reliable keyboard and mobile screen-reader behaviour
- Visible focus rings, 44 px touch targets, AA colour contrast, dark mode, `prefers-reduced-motion` respected

## Deploy (Vercel)

1. Push to GitHub → "Import project" on vercel.com.
2. Add env vars from `.env.example` (`API_BASE_URL`, `RESEND_API_KEY`, `EMAIL_FROM`, `NEXT_PUBLIC_SITE_URL`).
3. Deploy. Every PR gets a preview URL; `NEXT_PUBLIC_SITE_URL` falls back to the Vercel URL if unset.

CI (`.github/workflows/ci.yml`) runs lint, type-check, tests and build on every push.

## Project structure

```
src/
  app/                 routes, metadata, sitemap, robots, API route handlers
    api/availability   GET proxy → backend availability
    api/bookings       POST: validate → create booking → send email
  components/
    ui/                component library (button, input, select, card, alert…)
    booking/           wizard, steps, stepper, availability hook
  lib/                 api client, schema, email, config, mock data
```

> Sample news in `mock-data.ts` is fictional placeholder content for demos.
