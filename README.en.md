# HASAT. — Direct-to-Consumer & B2B Fresh Harvest E-Commerce Platform

A full-stack e-commerce and harvest logistics platform built with **Next.js 16 (App Router)**, **TypeScript**, **Prisma 7**, **MySQL/MariaDB**, **Tailwind CSS**, and **shadcn/ui**. Designed around a **Zero-Inventory (Just-in-Time) Harvest Model** for fresh Mediterranean produce (Finike citrus, Alanya avocados, Anamur bananas, Kumluca pomegranates), where orders are harvested on demand every Monday and Wednesday morning and shipped the same day to prevent weekend transit spoilage.

---

## 1. System Architecture & Tech Stack

| Layer                | Technology                               | Implementation Notes                                                                                                                                       |
| :------------------- | :--------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Framework**        | Next.js 16 (App Router)                  | Configured with `cacheComponents: false` in `next.config.ts` to support `export const dynamic = "force-dynamic"` across live DB routes.                    |
| **Language**         | TypeScript (Strict)                      | End-to-end type safety across Prisma models, Zod schemas, and React components.                                                                            |
| **Database & ORM**   | MySQL / MariaDB + Prisma 7.9.1           | Uses `@prisma/adapter-mariadb` driver adapter (`src/lib/prisma.ts`) and custom client output at `src/generated/prisma`.                                    |
| **State Management** | Zustand (`persist`)                      | Client-side persistent cart (`hasat-cart-storage`) keyed by `productId-weightLabel`.                                                                       |
| **Validation**       | Zod                                      | Shared server/client schemas in `src/lib/validations.ts` (`registerSchema`, `loginSchema`, `checkoutSchema`).                                              |
| **Authentication**   | HTTP-Only Cookie + `bcryptjs`            | Role-based (`CUSTOMER` / `ADMIN`) session cookie (`hasat_session`) enforced via `src/proxy.ts`.                                                            |
| **UI & Motion**      | Tailwind CSS + shadcn/ui + Framer Motion | Editorial luxury aesthetic (`#FAF8F5` warm off-white, `#14281D` deep forest green, `#E85D04` burnt citrus orange; `Fraunces` serif + `Plus Jakarta Sans`). |

---

## 2. Directory Structure

```text
finike-bahce/
├── prisma/
│   ├── schema.prisma                     # MySQL schema (User, Product, ProductVariant, Order, OrderItem)
│   └── seed.ts                           # Idempotent DB seeder (Admin user + initial produce catalog)
├── src/
│   ├── generated/prisma/                 # Generated Prisma 7 client & types (gitignored)
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── giris/page.tsx            # Login page (redirects ADMIN -> /admin, CUSTOMER -> /hesabim)
│   │   │   └── kayit/page.tsx            # Split-screen user registration
│   │   ├── (shop)/
│   │   │   ├── page.tsx                  # Dynamic Editorial Homepage (fetches top 4 products from MySQL)
│   │   │   ├── urunler/
│   │   │   │   ├── page.tsx              # Filterable catalog (?kategori=narenciye|tropikal|karisik)
│   │   │   │   └── [slug]/page.tsx       # Product detail page with variant selector & Brix/storage notes
│   │   │   ├── odeme/page.tsx            # 3-step checkout (Harvest slot, shipping address, card form, legal consent)
│   │   │   ├── hesabim/page.tsx          # Order lookup & tracking portal
│   │   │   └── kurumsal/page.tsx         # B2B / HORECA wholesale quote request page
│   │   ├── admin/
│   │   │   └── page.tsx                  # Server-rendered Admin Dashboard + "Sabah Hal Alış Listesi"
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   ├── login/route.ts        # POST: Verifies password, sets HTTP-only `hasat_session` cookie
│   │   │   │   └── register/route.ts     # POST: Hashes password (bcrypt 12) & creates User
│   │   │   ├── checkout/route.ts         # POST: Re-verifies variant prices from DB, decrements stock in $transaction
│   │   │   └── admin/orders/[id]/route.ts # PATCH: Updates order fulfillment status
│   │   ├── layout.tsx                    # Root layout (Fraunces + Plus Jakarta Sans, Navbar, CartDrawer, Footer, Sonner)
│   │   ├── not-found.tsx                 # Custom editorial 404 page
│   │   └── error.tsx                     # Global client error boundary
│   ├── components/
│   │   ├── admin/AdminDashboardClient.tsx # Interactive order status table & morning market shopping list
│   │   ├── layout/                       # Navbar.tsx, CartDrawer.tsx, Footer.tsx
│   │   └── shop/                         # HomeHero.tsx, ProductCard.tsx, ProductDetailClient.tsx
│   ├── lib/
│   │   ├── prisma.ts                     # Prisma 7 singleton with PrismaMariaDb adapter
│   │   ├── harvest-schedule.ts           # Cut-off algorithm (Mon/Wed 06:30 harvest slots; 14:00 daily cut-off)
│   │   └── validations.ts                # Zod request/form schemas
│   ├── store/
│   │   └── use-cart.ts                   # Zustand cart store (free shipping threshold: 750 ₺)
│   └── proxy.ts                          # Next.js 16 route protection for /admin/*
├── next.config.ts
└── package.json
```

---

## 3. Core Business Logic & Domain Rules (For AI & Developers)

When modifying or extending this codebase, preserve the following domain invariants:

1. **Zero-Inventory Harvest Cut-Off (`src/lib/harvest-schedule.ts`)**
   - Fresh fruit is **never** shipped on Thursday–Sunday to prevent crates from sitting in courier hubs over the weekend.
   - `getAvailableHarvestSlots()` dynamically computes the next two valid **Monday (`1`)** or **Wednesday (`3`)** morning harvest dates.
   - Orders placed **at or after 14:00** automatically skip the next day's harvest window.
2. **Server-Side Price & Stock Integrity (`src/app/api/checkout/route.ts`)**
   - Client-submitted cart prices are **never trusted**. The checkout API queries `ProductVariant` by `variantId`, recalculates the subtotal from database prices, applies the **750 ₺ free-shipping threshold** (`65 ₺` flat shipping below `750 ₺`), decrements `stock`, and creates the `Order` inside a single `prisma.$transaction`.
3. **Morning Market Procurement Aggregator (`src/components/admin/AdminDashboardClient.tsx`)**
   - The Admin Dashboard aggregates all line items (`OrderItem`) from orders with `status === "HAZIRLANIYOR"` into the **Sabah Hal / Bahçe Alış Listesi**, telling the operator exact crate counts to source at the wholesale market each Monday/Wednesday morning.
4. **Prisma 7 + Next.js 16 Constraints**
   - **Driver Adapter Required:** Prisma 7 throws `PrismaClientConstructorValidationError` if instantiated without an adapter. Always import `prisma` from `@/lib/prisma` (configured with `PrismaMariaDb`).
   - **Client Output Path:** Prisma generates into `src/generated/prisma` (not `node_modules/@prisma/client`). Always import types/client from `@/generated/prisma`.
   - **Next.js 16 Routing:** Route interception uses `src/proxy.ts` (`export function proxy`), replacing legacy `middleware.ts`. Keep `cacheComponents: false` and `serverExternalPackages: ["mariadb", "@prisma/adapter-mariadb"]` in `next.config.ts`.

---

## 4. Database Schema Overview

- **`User`**: `id`, `name`, `email` (unique), `password` (bcrypt hash), `role` (`"CUSTOMER"` | `"ADMIN"`), `orders[]`
- **`Product`**: `id`, `slug` (unique), `category` (`"narenciye"` | `"tropikal"` | `"karisik"`), `name`, `origin`, `harvestNote`, `description`, `brix`, `storageTip`, `image`, `inStock`, `variants[]`
- **`ProductVariant`**: `id`, `label` (e.g., `"5 kg Ahşap Sandık"`), `price` (Float, TRY), `stock` (Int), `productId`
- **`Order`**: `id`, `orderNumber` (`HST-XXXXXX`), `customerName`, `customerEmail`, `customerPhone`, `city`, `district`, `address`, `harvestDate`, `totalAmount`, `status` (`"HAZIRLANIYOR"` | `"YOLA_CIKTI"` | `"TESLIM_EDILDI"` | `"IPTAL"`), `items[]`
- **`OrderItem`**: `id`, `productName`, `weightLabel`, `price`, `quantity`, `orderId`

---

## 5. Local Setup & Deployment

### Environment Variables (`.env`)

```env
DATABASE_URL="mysql://USER:PASSWORD@HOST:3306/DATABASE_NAME"
NODE_ENV="development"
```

### Installation & Database Initialization

```bash
# 1. Install dependencies
npm install

# 2. Generate Prisma 7 client into src/generated/prisma
npx prisma generate

# 3. Push schema to MySQL/MariaDB
npx prisma db push

# 4. Seed default admin account & produce catalog
npx prisma db seed

# 5. Start development server
npm run dev
```

### Default Seeded Admin Credentials

- **Login URL:** `/giris`
- **Email:** `admin@hasat.com.tr`
- **Password:** `Hasat2026!` _(Change immediately in production)_

### Production Build (Windows Plesk / Node.js)

```bash
npm run build
npm run start
```

Ensure `src/generated/prisma` is generated on or uploaded to the server alongside `.next`, and `mariadb` is listed under `serverExternalPackages` in `next.config.ts`.
