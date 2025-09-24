# Product Data Explorer — Full-Stack

**README — full setup, how it works, commands, troubleshooting, and examples.**

> This document covers the entire project: `frontend/` (Next.js + Tailwind), `backend/` (NestJS + Prisma + BullMQ), `crawler/` (Crawlee + Playwright), and `worker/` (BullMQ worker). It explains how scrapers push data to the backend, how the backend persists into Postgres, and how the frontend displays scraped data.

---

## Table of contents

1. Project summary & architecture
2. Project file structure (high level)
3. Prerequisites
4. Environment variables — `.env` examples
5. Database & Docker (Postgres + Redis)
6. Prisma: schema, migrate, generate, seed
7. Start services (order & commands)
8. How scraping flow works (end-to-end)
9. API endpoints & example requests/responses
10. Frontend integration & CORS fix
11. Important code snippets / fixes you’ll need (common issues)
12. Ethical scraping & rate limiting
13. Testing / CI / Deploy notes
14. Troubleshooting — common errors & solutions
15. Where to go next / extension ideas

---

# Project summary & architecture

**Goal:** Build a product exploration platform that scrapes World of Books (`https://www.worldofbooks.com/`) on demand and stores navigation → categories → products → product details (including reviews/metadata) in Postgres. The frontend (Next.js) fetches data from the backend API to show navigation, categories, product grid and product detail pages.

High-level architecture:

```
[Crawler (Crawlee + Playwright)]  =>  POST /internal/scrape/*  =>  [Backend (NestJS + Prisma)]  =>  [Postgres]
                                                            ↖
                                                     [Worker (BullMQ + Redis)] (jobs queue)
                                                              |
                                                     Scrape jobs enqueued by backend or API triggers
Frontend (Next.js SWR)  <-  GET /api/*  <-  Backend reads DB (Postgres) via Prisma
```

* `crawler/` contains scrapers that run standalone (CLI) using `tsx`/`ts-node`.
* Scrapers POST data to `http://<backend>/internal/scrape/*` (internal endpoints protected by `BACKEND_API_KEY`).
* Backend persists to Postgres using Prisma and provides public restful API routes under `/api/*`.
* `worker/` runs queue processors (BullMQ) that may run long-running crawls or process job results.
* Frontend uses SWR / React Query to fetch and show data.

---

# Project file structure (high level)

```
frontend/
 ├─ app/
 ├─ components/
 ├─ lib/
 ├─ public/
 ├─ styles/
backend/
 ├─ src/
 │  ├─ modules/
 │  │  ├─ navigation/
 │  │  ├─ category/
 │  │  ├─ product/
 │  │  ├─ scrape/
crawler/
 ├─ scrapers/
 ├─ utils/
```

---

# Prerequisites

* Node.js (>= 18 recommended)
* npm (or pnpm/yarn)
* Docker (recommended) — for Postgres & Redis
* Git
* Playwright browsers (Playwright will download when installed)
* On Windows: prefer WSL2 + Docker Desktop

---

# Environment variables — `.env` examples

**Backend** — `backend/.env`

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/product_explorer
REDIS_URL=redis://localhost:6379
BACKEND_API_KEY=supersecretkey
PORT=4000
CORS_ORIGIN=http://localhost:3000
CRAWL_CONCURRENCY=2
CRAWL_RATE_INTERVAL_MS=1200
CRAWL_RATE_CAP=1
CACHE_TTL_SECONDS=86400
```

**Frontend** — `frontend/.env.local`

```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:4000
```

**Crawler** — `crawler/.env`

```env
BACKEND_URL=http://localhost:4000
BACKEND_API_KEY=supersecretkey
CRAWL_CONCURRENCY=1
CRAWL_RATE_INTERVAL_MS=1500
CACHE_TTL_SECONDS=86400
```

---

# Database & Docker (Postgres + Redis)

Minimal `docker-compose.yml` (project root):

```yaml
version: "3.8"
services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: product_explorer
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

  redis:
    image: redis:7
    command: ["redis-server", "--save", "", "--appendonly", "no"]
    ports:
      - "6379:6379"

volumes:
  pgdata:
```

Start both:

```bash
docker compose up -d
```

---

# Prisma: schema → migrate → generate → seed

1. Confirm `backend/prisma/schema.prisma` contains models (navigation, category, product, productDetail, review, scrapeJob, viewHistory) and that `Category.slug` is `@unique`.
2. Generate Prisma client and run migration:

```bash
cd backend
npx prisma generate
npx prisma migrate dev --name init
```

3. Run seed script if present:

```bash
npx ts-node prisma/seed.ts
```

---

# Start services (order & commands)

**Backend**

```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run start:dev
```

**Worker (BullMQ)**

```bash
# in backend
npm run worker
```

**Crawler**

```bash
cd crawler
npm install
npm run scrape:categories -- --backend http://localhost:4000 --apikey supersecretkey
```

**Frontend**

```bash
cd frontend
npm install
npm run dev
```

---

# How scraping flow works (end-to-end)

1. **Trigger scraping**: run crawler CLI or backend enqueues job.
2. **Crawler**: Crawlee + Playwright scrapes pages, rate-limited and cached, posts to backend `/internal/scrape/*`.
3. **Backend**: `ScrapeController` → `ScrapeService` upserts data into Postgres (Prisma).
4. **Frontend**: fetches public endpoints `/api/navigation`, `/api/categories`, `/api/products`.

---

# API endpoints & example requests/responses

**Public APIs**

* `GET /api/navigation`
* `GET /api/categories`
* `GET /api/products`
* `GET /api/products/:id`

**Internal APIs (crawler -> backend)**

* `POST /internal/scrape/navigation`  (body `{ items: [...] }`)
* `POST /internal/scrape/categories`  (body `{ items: [...] }`)
* `POST /internal/scrape/products`    (body `{ items: [...] }`)
* `POST /internal/scrape/product-detail` (body `{ product: {...} }`)

All internal API requests must include header `Authorization: Bearer <BACKEND_API_KEY>`.

Example curl:

```bash
curl -X POST 'http://localhost:4000/internal/scrape/categories' \
  -H 'Authorization: Bearer supersecretkey' \
  -H 'Content-Type: application/json' \
  -d '{"items":[{"title":"All Fiction Books","href":"https://www.worldofbooks.com/collections/fiction-books","parent":"Fiction"}]}'
```

---

# Frontend integration & CORS fix

* Set `NEXT_PUBLIC_BACKEND_URL` in `frontend/.env.local`.
* Enable CORS in Nest `main.ts`:

```ts
app.enableCors({ origin: process.env.CORS_ORIGIN || 'http://localhost:3000', credentials: true });
```

---

# Important code snippets / fixes you’ll need

### Prisma `enableShutdownHooks` fix (Prisma >=5)

Use `process.on('beforeExit', ...)` instead of `prisma.$on('beforeExit', ...)`.

### BullMQ + ioredis

Use `maxRetriesPerRequest: null` when creating ioredis connection for BullMQ.

```ts
const connection = new IORedis(process.env.REDIS_URL, { maxRetriesPerRequest: null });
```

### Make `Category.slug` unique if you upsert by slug

In `schema.prisma`:

```prisma
slug String @unique
```

### Nest DI errors: export providers

If Service A is needed in Service B across modules, ensure the module that declares A `exports: [A]` and the module that needs it `imports: [ThatModule]`.

---

# Ethical scraping & rate limiting

* Respect robots.txt and ToS.
* Use caching (DB/Redis TTL) and backoff.
* Use a clear `User-Agent` and include contact if needed.

---

# Testing / CI / Deploy notes

* Add unit tests for controllers/services with Nest testing.
* CI pipelines: `npm ci`, `npx prisma generate`, `npm run build`.
* Deploy: backend to Render/Fly/Railway; frontend to Vercel.

---

# Troubleshooting — common errors & solutions

* `docker` not recognized: install Docker Desktop/enable WSL2.
* Prisma validation errors: ensure relations match both sides in schema.
* `upsert where needs id`: use a `@unique` field like `slug` or `id`.
* `ERR_UNKNOWN_FILE_EXTENSION` when running TS: use `tsx` or `ts-node` correctly.

---

# Example commands summary

```bash
# Docker
docker compose up -d

# Backend
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run start:dev

# Crawler
cd crawler
npm install
npm run scrape:categories -- --backend http://localhost:4000 --apikey supersecretkey

# Frontend
cd frontend
npm install
npm run dev
```

---

# Where to go next / extension ideas

* Add Redis caching for fast lookups.
* Add product search + filters in frontend.
* Add job dashboard and metrics.

---

# Credits & license

* Built with Node.js, NestJS, Prisma, Crawlee, Playwright, Next.js, TailwindCSS, BullMQ.
* Respect website Terms of Service and robots.txt.

---
| Section                                | Command / Description                                                                      | Screenshot(s)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| -------------------------------------- | ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Backend**                            | `npm run start:dev`                                                                        | <img width="1919" height="1008" src="https://github.com/user-attachments/assets/242ca7f6-aae5-4ab0-a0cc-c221a124ebf6" />                                                                                                                                                                                                                                                                                                                                                                                       |
| **Crawler – Navigation**               | `npm run scrape:navigation -- --backend http://localhost:4000 --apikey supersecretkey`     | <img width="1683" height="807" src="https://github.com/user-attachments/assets/d4e3539e-7bd4-4fbb-83ce-8e2dacde01d1" /> <br> <img width="1654" height="841" src="https://github.com/user-attachments/assets/0c7f47cc-839b-45c2-ad40-56695056b9ec" />                                                                                                                                                                                                                                                           |
| **Crawler – Categories**               | `npm run scrape:categories -- --backend http://localhost:4000 --apikey supersecretkey`     | <img width="1668" height="797" src="https://github.com/user-attachments/assets/dad6f0dd-e362-4be8-9ba9-56e43360e41d" /> <br> <img width="1632" height="749" src="https://github.com/user-attachments/assets/606a546d-3ab6-4533-9375-da7f27863608" />                                                                                                                                                                                                                                                           |
| **Crawler – Product List**             | `npm run scrape:productList -- --backend http://localhost:4000 --apikey supersecretkey`    | <img width="1297" height="712" src="https://github.com/user-attachments/assets/229274e2-8d97-4f4b-9c4d-2b6b06ce902d" /> <br> <img width="1637" height="663" src="https://github.com/user-attachments/assets/e847e2e0-2f9b-4b3a-827a-5b39c8ceebf5" />                                                                                                                                                                                                                                                           |
| **Crawler – Product Details**          | `npm run scrape:productDetails -- --backend http://localhost:4000 --apikey supersecretkey` | <img width="1633" height="642" src="https://github.com/user-attachments/assets/3153a425-6eeb-4e63-bdee-46049ae8fdfe" /> <br> <img width="1626" height="614" src="https://github.com/user-attachments/assets/76d3c34d-2685-4ed9-8241-ef529211da86" />                                                                                                                                                                                                                                                           |
| **Frontend – Navigation & Categories** | UI display of navigation and categories                                                    | <img width="1919" height="871" src="https://github.com/user-attachments/assets/2cc5eb2d-b574-4a48-a575-c584c30d63fa" /> <br> <img width="1891" height="867" src="https://github.com/user-attachments/assets/dfff3f22-10ee-441b-be75-f1d18bc3c581" /> <br> <img width="1888" height="867" src="https://github.com/user-attachments/assets/aca653c7-6c0c-48a1-9f54-7240da9c7af0" /> <br> <img width="1895" height="873" src="https://github.com/user-attachments/assets/4ffbc5d4-879b-49c6-9c6f-f2c27371cebb" /> |
| **Frontend – Products**                | UI display of products                                                                     | <img width="1919" height="857" src="https://github.com/user-attachments/assets/fe95386f-7a5d-4b59-8872-f48d7b2ae292" /> <br> <img width="1919" height="868" src="https://github.com/user-attachments/assets/a97d34b0-31a7-4b33-89fe-b49c826c366e" />                                                                                                                                                                                                                                                           |
| **Database – Views**                   | Postgres data screenshots                                                                  | <img width="1919" height="875" src="https://github.com/user-attachments/assets/4b6b1adf-2181-422e-aaa8-d2a080b116b8" /> <br> <img width="1919" height="877" src="https://github.com/user-attachments/assets/6e207f02-0ce0-405d-8cb4-aed62fa1a606" /> <br> <img width="1906" height="871" src="https://github.com/user-attachments/assets/9dba4525-4e99-484b-b0c9-13cbd467335e" /> <br> <img width="1913" height="885" src="https://github.com/user-attachments/assets/6891fc2a-6057-4d6d-a604-4ea1993230a3" /> |
| **Docker – Services**                  | Running Redis & Postgres                                                                   | <img width="1904" height="994" src="https://github.com/user-attachments/assets/af174c4b-a7b6-4d7d-bdc5-01d2e50ae2f5" /> <br> <img width="1895" height="994" src="https://github.com/user-attachments/assets/ef563113-70bc-4dff-b299-b33387d7d883" />                                                                                                                                                                                                                                                           |
