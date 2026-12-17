# Walkthrough video script (~3 minutes)

Record at 1280×800 with a screen recorder (Loom / OBS). Have the deployed preview and the repo open.

**0:00 – Intro (15 s)**
"This is the public site and booking flow for a Gujarati news portal, built with Next.js 15, a shadcn/ui component library, React Hook Form and Zod, connected to my Stage 1 backend."

**0:15 – Public pages & SEO (45 s)**
- Home page: lead story, latest list, category sections. Click a category, then an article.
- View source (Ctrl+U) on the article: show the `<title>`, description, canonical, `og:` tags and the `NewsArticle` JSON-LD in the HTML — proves server rendering.
- Open `/sitemap.xml` and `/robots.txt`.
- Mention: home/category/article are statically generated with ISR every 5 minutes.

**1:00 – States (25 s)**
- Open `/category/education` → empty state.
- Throttle network to Slow 3G in DevTools and click a story → skeleton loading state.

**1:25 – Booking flow (60 s)**
- Click "જાહેરાત બુક કરો". Press Continue with nothing filled → inline errors, focus jumps to the first field.
- Pick a service, edition and a Sunday → "No slots" empty state. Pick a weekday → loading, then slots (one fully booked).
- Step 2: type a bad phone and GSTIN to show validation, then fix them.
- Step 3: review, use an Edit link to jump back, return, tick consent, Confirm → confirmation page with the reference.
- Show the received confirmation email in your inbox (or the server log line if email isn't configured).

**2:25 – Accessibility & responsive (25 s)**
- Tab through the form showing focus rings and the stepper; mention labels, aria-describedby and live regions.
- Toggle the device toolbar to a phone width.

**2:50 – Code tour (10 s)**
- `src/lib/booking-schema.ts` (one schema for client + server), `src/app/api/bookings/route.ts` (email trigger), `src/lib/api.ts` (backend client).
