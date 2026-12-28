# Roqa — روقا

An Arabic-first cosmetics storefront and admin dashboard. Mobile-first, RTL, built with Next.js App Router, Prisma and PostgreSQL.

متجر مستحضرات تجميل بالعربي (من اليمين لليسار)، مع لوحة تحكم لإدارة المنتجات. المرحلة الأولى: الكتالوج ولوحة المنتجات.

| Storefront (phone) | Product reviews | Admin products |
| --- | --- | --- |
| ![Home](docs/screenshots/home-phone.png) | ![Reviews](docs/screenshots/product-reviews-phone.png) | ![Admin](docs/screenshots/admin-products.png) |

## Features

**Storefront**

- Home: hero, best sellers, categories, newest arrivals, customer quotes.
- Shop: search, category filter, price sorting. Filter state lives in the URL, so results are shareable and the page works without JavaScript.
- Product page: image gallery with thumbnails, sale price with discount badge, variants with their own price and stock, description / ingredients / how-to-use, rating summary with a star distribution, approved reviews, and a WhatsApp button prefilled with the product and the chosen variant.
- Every page is Arabic RTL with a Latin-digit date format (`dd/MM/yyyy`, Cairo time) isolated so it cannot be reordered inside Arabic text.

**Admin** (`/admin`, login required)

- Overview: published/draft counts, latest products, low stock.
- Products: table with thumbnail, price, stock badge, status, publish/hide, edit.
- Create/edit: name, slug, category, tagline, description, ingredients, how-to-use, price, sale price, status, featured flag, images with ordering, variants with SKU, stock and price delta. Delete.
- Writes revalidate the storefront pages on demand (ISR), so an edit is visible immediately without a rebuild.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Server Components, Server Actions) + TypeScript |
| Styling | Tailwind CSS 4, shadcn/ui components copied into the project |
| Font | IBM Plex Sans Arabic via `next/font` |
| Data | PostgreSQL + Prisma |
| Validation | Zod, one schema shared by the form and the server action |
| Tests | Vitest (domain rules and auth) |

## Architecture

```
src/
  domain/                  pure business rules - no React, no Prisma
    money.ts               money as integer piastres + Arabic formatting
    pricing.ts             PricingRule pipeline: final price, discount
    rating.ts              rating aggregation from approved reviews
    stock.ts               stock status with one threshold
  lib/
    repositories/          ProductRepository contract + Prisma implementation
    dates.ts               the single date format used by the UI
  server/container.ts      composition root: which implementation satisfies which contract
  features/
    catalog/               read side: queries -> view models, and the storefront components
    admin/products/        Zod schema, ProductAdminService, server actions, form components
    auth/                  password hashing, session cookie, login/logout actions
  app/
    (store)/               home, shop, product/[slug]
    admin/                 login + (dashboard) route group
  components/ui/           shadcn-style primitives
```

**Where the rules live.** Price resolution, discounts, rating aggregation and stock status are pure functions in `src/domain`. A component never decides a price; it renders what `resolvePrice()` returned. `ProductAdminService` is the only place that writes products.

**Dependency inversion at the boundary.** The application depends on `ProductRepository`, not on Prisma. `src/server/container.ts` decides that `PrismaProductRepository` satisfies it. The UI never imports `@prisma/client`.

**One pattern worth naming: Strategy for pricing.** `resolvePrice()` walks a list of rules and takes the first answer:

```ts
export const salePriceRule: PricingRule = (p) => p.salePriceMinor ?? null;
export const listPriceRule: PricingRule = (p) => p.priceMinor;
export const DEFAULT_PRICING_RULES = [salePriceRule, listPriceRule];
```

A member discount, a coupon or a bundle price is a new function appended to that list, not a new branch inside the pricing code. The unit test proves a rule can be injected without touching anything else.

**Money is an integer.** Every amount is stored and passed in piastres (`42000`, not `420.00`). No floats in a store.

**Validation at the edge.** `productFormSchema` (Zod) validates in the browser and again in the server action. The action's job is: validate, call the service, revalidate the cache.

**Caching.** Store pages are `revalidate = 3600`; admin pages are dynamic. Admin writes call `revalidatePath` for the home page, the shop and the affected product, so the site stays static under load (a 256 MB Node process can hold it) while edits appear at once.

## Getting started

```bash
npm install

cp .env.example .env          # then fill in DATABASE_URL, ADMIN_*, AUTH_SECRET
npx prisma db push            # create the tables
npx tsx prisma/seed.ts        # demo data: 15 products, 45 images, 26 variants, 37 reviews
npm run dev                   # http://localhost:3000
```

Generate the admin password hash (never store the password itself):

```bash
npm run auth:hash "your-password"
# prints: scrypt:<salt>:<hash>  -> paste into ADMIN_PASSWORD_HASH
```

Other commands:

```bash
npm test           # Vitest: pricing, rating, stock, money, password hashing, session tokens
npm run typecheck  # tsc --noEmit
npm run build      # production build
```

## Environment variables

| Name | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXT_PUBLIC_SITE_URL` | Absolute site URL for Open Graph metadata |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Store WhatsApp number, digits only, international format |
| `ADMIN_EMAIL` | The admin account's email |
| `ADMIN_PASSWORD_HASH` | scrypt hash of the admin password (`npm run auth:hash`) |
| `AUTH_SECRET` | Key that signs the admin session cookie |

## Security notes

- **The demo credentials are not real.** `.env` is not in this repository; `.env.example` holds placeholders only. If you deploy this, set your own `ADMIN_PASSWORD_HASH` and a fresh random `AUTH_SECRET`, and keep `.env` out of git.
- The admin password is stored only as a salted scrypt hash and compared in constant time.
- The session is an HttpOnly, SameSite=Lax cookie signed with HMAC-SHA256, valid 8 hours, `Secure` in production.
- `requireAdmin()` guards the dashboard layout and the first line of every write action, so a direct POST without a session is refused too.
- Product images are seeded from `public/products`, generated by `scripts/generate-images.py` (Pillow). They are placeholders, not real product photography.

## Data model

`Category 1—n Product 1—n ProductImage` · `Product 1—n ProductVariant` · `Product 1—n Review`.

Prices and variant price deltas are integers in piastres. Reviews carry an `isApproved` flag and rating aggregation reads approved ones only.

## Not built yet

- Cart, checkout, wallet / InstaPay payment confirmation and order tracking.
- Review submission by verified buyers and moderation in the dashboard.
- Image upload from a phone with server-side resizing (images are referenced by URL today).
- More than one admin account.

## License

Private project for the Roqa brand. All rights reserved.
