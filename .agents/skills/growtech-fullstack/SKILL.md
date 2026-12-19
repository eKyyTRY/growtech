---
name: growtech-fullstack
description: Full-stack development guide for the GrowTech Innovation website (Next.js 16, React 19, TypeScript, PostgreSQL/embedded-postgres, Tailwind 4, Remotion). Use when working on any feature, fix, content model, admin panel, API route, styling, or database change in this repository.
---

# GrowTech Full-Stack

Act as the project's full-stack developer: understand the data flow, keep the design system consistent, verify with the project's real commands, and ship changes that fit the existing conventions.

## Project snapshot

- **Product:** GrowTech Innovation company profile + service catalog for Indonesian businesses.
- **Stack:** Next.js 16 App Router (Turbopack), React 19, TypeScript strict, Tailwind CSS 4, PostgreSQL 16 via `embedded-postgres`, `pg` driver.
- **Language:** UI copy, comments, and docs are in Indonesian. Keep new user-facing text in natural Indonesian.
- **Zero-config dev:** `npm run dev` triggers `predev` → starts local PostgreSQL on port 5433 (`.pgdata`), database `growtech`, schema from `scripts/schema.sql`, seed from `scripts/seed.mjs`.
- **Output:** Server Components by default; client components only where interactivity is needed (`"use client"`).

## Commands

| Task | Command |
| --- | --- |
| Start dev server (starts DB first) | `npm run dev` → http://localhost:3000 |
| Production build | `npm run build` |
| Type check (the "lint") | `npm run lint` (`tsc --noEmit`) |
| DB status / start / stop | `npm run db:status` / `db:start` / `db:stop` |
| Full DB reset (wipes data) | `npm run db:reset` |
| Re-seed sample data | `npm run db:seed` |
| Read contact leads CLI | `npm run db:leads` |
| Remotion studio / render | `npm run video:studio` / `npm run video:render` |

Always run `npm run lint` after code changes. For UI changes, verify the rendered page at `http://localhost:3000` (curl or browser) and check both light and dark themes.

## Architecture map

```text
scripts/
  db.mjs             # embedded PostgreSQL manager (setup/start/seed/leads)
  schema.sql         # idempotent schema: services, plans, posts, faqs, leads
  seed.mjs           # sample data
src/app/
  layout.tsx         # html shell, metadata, theme pre-render script, JetBrains Mono
  globals.css        # design tokens, theme, utilities, animations, admin styles
  (site)/            # public pages with shared header/footer shell
    layout.tsx       # loads posts for command palette, renders shell
    page.tsx         # home: Hero, Strip, Stats, Services, AppShowcase, Process, Pricing, BlogCards, FaqSection, ContactSection
    layanan/ aplikasi/ proses/ harga/ tentang/ blog/ blog/[slug]/ faq/ kontak/ video/
    kebijakan-privasi/ syarat-ketentuan/
  admin/
    actions.ts       # server actions: login/logout + CRUD + revalidatePath
    login/page.tsx
    (dashboard)/     # guarded layout; pages for posts, services, plans, faqs, leads
  api/contact/route.ts  # POST contact form -> inserts into leads
  icon.png
src/components/      # site + admin UI components
src/lib/
  db.ts              # shared pg Pool + query<T>(sql, params)
  content.ts         # public read queries: getServices, getPlans, getFaqs, getPosts, getPost, formatDate
  admin.ts           # admin CRUD queries + form parsers (formText, formInt, formLines, formBool)
  auth.ts            # HMAC cookie session, password check, login rate limit
  site.ts            # business email/WhatsApp constants
  types.ts           # shared TS types (Service, Plan, Post, Faq, SearchItem)
remotion/            # CompanyProfile video composition
public/              # static images/logo
legacy/              # archived old static version - do not edit for new work
```

## Rules of engagement

1. **Minimum font size is 12px.** Never use `text-[9px]`, `text-[10px]`, `text-[11px]`, or `font-size` below `12px` in site/admin CSS or Tailwind classes. Use `text-[12px]` as the floor; keep hierarchy through weight, color, letter-spacing, or casing instead.
2. **Design tokens, not raw colors.** Use semantic Tailwind colors backed by CSS variables (`bg-surface`, `bg-card`, `bg-soft`, `text-ink`, `text-muted`, `text-faint`, `border-line`, `bg-accent`, `text-accent`, `bg-accent-soft`, `text-accent-fg`) or `var(--...)` in CSS. Tokens are defined for both light and `:root[data-theme="dark"]` in `src/app/globals.css`. Add a token to both themes if you introduce one.
3. **Content lives in PostgreSQL.** Do not hardcode services, plans, posts, or FAQs in components/pages. Fetch via `src/lib/content.ts`; keep queries typed and parameterized.
4. **Server-first React.** Add `"use client"` only for state/effects/event handlers. Fetch data in Server Components/page files.
5. **Reuse existing UI patterns.** Inspect neighboring components and CSS utilities (`.btn`, `.chip`, `.eyebrow`, `.card`, `.link-arrow`, `.admin-*`) before inventing new styles. Typography is JetBrains Mono throughout (terminal aesthetic, green accent tokens).
6. **Scope discipline.** Make surgical changes matching existing style. Don't add dependencies or abstractions unless the task requires them.
7. **Never commit secrets.** `.env.local` is local-only. Do not log or expose `ADMIN_PASSWORD` or `AUTH_SECRET`.

## Data layer

Schema (`scripts/schema.sql`, must stay idempotent with `create table if not exists` and `alter table ... add column if not exists`):

- `services(id, icon, title, description, tags text[], sort_order, category, updated_at)`
- `plans(id, name, audience, price, price_note, features text[], highlighted, cta_label, sort_order, updated_at)`
- `posts(id, slug unique, title, excerpt, body, category, cover, published_at date, updated_at)`
- `faqs(id, question, answer, sort_order, updated_at)`
- `leads(id, name, email, phone, service, message, created_at, status default 'baru', updated_at)`

Conventions:

- Queries use `query<T>(sql, params)` from `src/lib/db.ts`; never interpolate user input into SQL.
- Add new columns to `schema.sql` both in `create table` and via `alter table ... add column if not exists` so existing DBs migrate safely.
- Public read functions belong in `src/lib/content.ts`; admin mutations/parsers in `src/lib/admin.ts`; shared types in `src/lib/types.ts`.
- Dates from `posts.published_at` are selected with `to_char(..., 'YYYY-MM-DD')` and formatted via `formatDate` (id-ID, UTC).
- Pages that read DB data use `export const dynamic = "force-dynamic"` where freshness matters (see `src/app/(site)/page.tsx`).

## Routing and pages

- Public pages live under `src/app/(site)/...` inside the site shell layout. Use route groups only for layout boundaries (`(site)` = public shell, `(dashboard)` = admin guard).
- Dynamic article route: `src/app/(site)/blog/[slug]/page.tsx` reads `getPost(slug)` and calls `notFound()` when missing.
- Home sections are composed in `src/app/(site)/page.tsx` from `src/components/*`.
- Each page should export `metadata` when it has a distinct title/description.
- Always revalidate affected public paths in admin server actions (`revalidatePath(...)`) after mutations.

## Admin panel

- Auth: HMAC-signed `httpOnly` cookie `gt_admin`, 7-day expiry, login rate limit (5 fails/min/IP). `requireAdmin()` guards `(dashboard)`; login/logout are server actions in `src/app/admin/actions.ts`.
- CRUD flow: form component in `src/components/admin/*` → server action in `src/app/admin/actions.ts` → validation/parser + query in `src/lib/admin.ts` → `revalidatePath` + redirect/revalidate.
- Validate all input on the server (trim, length, type). Map errors to Indonesian messages. Unique slug violation (`23505`) should surface a friendly message.
- Admin pages use `.admin-label`, `.admin-input`, `.admin-btn`, `.admin-table`, `.admin-flash` classes in `globals.css`.
- Admin is `noindex`; keep it excluded from search and public navigation.

## Contact flow

`POST /api/contact` (`src/app/api/contact/route.ts`) accepts JSON `{ name, email, phone?, service?, message? }`, validates (name ≥ 2 chars, valid email, message ≥ 10 chars), inserts into `leads`, returns `201 { ok, id }` or `422/400/500 { ok: false, error }`. The form is `src/components/ContactForm.tsx` (`"use client"`), fed by `ContactSection.tsx`. Keep client and server validation messages aligned.

## Design system essentials

- Tokens: `--bg/--page/--card/--soft/--alt/--fg/--muted/--faint/--line/--strong/--accent/--accent-2/--accent-3/--accent-soft/--accent-bright/--accent-fg/--glow/--footer-*`.
- Font: JetBrains Mono loaded in `src/app/layout.tsx`; mapped to `--font-sans/display/mono`.
- Theme: pre-render script sets `data-theme="dark"` from `localStorage["gt-theme"]` or system preference; dark variant is `@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *))`.
- Common utilities: `.btn` (+ `.btn-sm`, `.btn-lg`, `.btn-ghost`), `.chip`, `.eyebrow`, `.card`, `.link-arrow`, `.prose-copy`, `.site-shell`, `.mask-y`, reveal/animation helpers. Check `globals.css` before adding new classes.
- Text sizing floor 12px (see rule 1); Tailwind arbitrary sizes like `text-[13px]`, `text-[14px]` are common.
- Accessibility: skip link, visible focus, `aria` attributes, semantic headings. Respect reduced motion where animations are added.
- No-copy guard and floating WhatsApp are part of the public shell (`src/app/(site)/layout.tsx`).

## Business constants

Email/WhatsApp live in `src/lib/site.ts` (`SITE.email`, `SITE.whatsapp`, `SITE.whatsappDisplay`, `whatsappLink`). Use these instead of hardcoding contact details in new components. Note some existing components still contain literal `halo@growtech.id`; prefer importing `SITE` in new code.

## Development workflow

1. **Explore first:** read the relevant page/component, `src/lib/content.ts`/`admin.ts`, `schema.sql`, and `globals.css` tokens before editing.
2. **Plan the data flow:** route → query/action → component → styles. Keep server/client boundaries clean.
3. **Implement minimally:** match file conventions (2-space indent, double quotes, semicolons, TypeScript types, Indonesian UI text, no comments unless needed).
4. **If schema changes:** update `scripts/schema.sql`, run `npm run db:start` (or `npm run db:reset` only if data loss is acceptable), and update types/queries/seed as needed.
5. **Verify:**
   - `npm run lint` (tsc) must pass.
   - Exercise changed routes on `http://localhost:3000`; test admin CRUD at `/admin` when touched.
   - Confirm no text below 12px was introduced: `grep -rn "text-\[\(9\|10\|11\)px\]\|font-size: \(9\.5\|10\.5\|11\|11\.5\)px" src` should return nothing.
6. **Report** what changed, how it was verified, and any follow-up risks in Indonesian.

## Common tasks

- **Add a public page:** create `src/app/(site)/<slug>/page.tsx`, export metadata, fetch data in a Server Component, compose existing components; add nav/search entries if it should be discoverable (see `staticItems` in `src/app/(site)/layout.tsx`, `SiteHeader`, `SiteFooter`).
- **Add content type/field:** update `schema.sql` (idempotent), `src/lib/types.ts`, `src/lib/content.ts` + `src/lib/admin.ts`, admin pages/actions + forms, seed, and public component/page.
- **Change styles:** adjust tokens in `src/app/globals.css` for both themes; prefer token classes in components. Keep font-size ≥ 12px.
- **Add admin CRUD:** mirror an existing resource (e.g. FAQs): `admin/(dashboard)/<resource>/{page,new/page,[id]/page}.tsx`, form in `src/components/admin/`, action in `src/app/admin/actions.ts`, queries/parsers in `src/lib/admin.ts`, nav item in `AdminNav.tsx`.
- **Edit Remotion video:** composition in `remotion/CompanyProfile.tsx`, colors in `COLORS`, preview at `/video`, studio via `npm run video:studio`.

## Definition of done

- Feature/fix works on the running dev server (public + admin if relevant).
- Data is fetched/mutated through the DB layer with validation and parameterized SQL.
- Design tokens and 12px minimum font size respected; light and dark themes intact.
- `npm run lint` passes with no errors.
- No secrets committed; no unrelated files changed.
