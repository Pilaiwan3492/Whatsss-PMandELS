# Whatsss — Personal Finance Management Web Application

> **Course:** CPE 334 Introduction to Software Engineering in the Age of AI Agents  
> **Semester:** 1/2026 | Group Project  
> **Assigned Theme:** Theme 7 — Personal Money and Expense Logging System  
> **Repository:** https://github.com/Pilaiwan3492/Whatsss-PMandELS  
> **Latest Deployed Cloud Run Release:** https://whatsss-sipqw4logq-as.a.run.app (`v1.0.0-final`, `d728e61c37a310ee50a9e474f8ba9418d1a17341`, [Deploy `48374888284`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/48374888284); prior historical RC: `v0.2.0-sprint2-rc`, `467eb4c`, `whatsss-00030-k42`)  
> **Branch Sync Status:** `main` (`d728e61`, [PR #74](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/74)) and `staging-lab5` (`fa6ae1f`, [PR #75](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/75)) are synchronized.  
> **Final Delivery Artifacts (`WP-14` / Issue `#70`):** [PR #76](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/76) (`a92d0d2`) merged on `main`; Part E demonstration video ([`https://youtu.be/_MqhsUXUfHI`](https://youtu.be/_MqhsUXUfHI), `03:15`) and compiled self-contained Final PDF (`docs/final-delivery/cpe334-final-project-delivery.pdf`) are completed and synchronized ahead of final submission review.

---

## 1. Development Team (Pair Arrangement)

* **Pilaiwan Churdchu** (Student ID: `67070503492`, GitHub: `@Pilaiwan3492`)
* **Aphichaya Klinhual** (Student ID: `67070503447`, GitHub: `@Apichaya251400`)

---

## 2. Project Overview & Three-Sprint Scope

**Whatsss** is a full-stack personal finance management web application built for multi-user environments with strict tenant isolation, immutable audit trails, and role-based financial privacy. Each regular user (`USER`) manages five domain account categories (`CASH`, `LOAN_TAKEN`, `LOAN_GIVEN`, `INCOME`, `EXPENSE`), while platform administrators (`ADMIN`) manage user governance and are strictly blocked from all user financial endpoints (`BR-10`, HTTP `403`).

### Release History & Scope (`F-01`..`F-19`)

| Milestone / Tag | Features | Key Capabilities & Status |
|---|---|---|
| **Sprint 1 (`v0.1.0-sprint1`, `f84e7b1`)** | `F-01`..`F-09` | **Historical Release:** HttpOnly JWT authentication (`FR-01`), RBAC & tenant isolation (`BR-01`, `BR-10`), 5 account types & opening balance (`BR-02`), income (`FR-07`), credit card purchase with split allocations (`BR-05`, `BR-06`), credit card repayment (`BR-07`, `BR-08`), summaries & Golden Journey UI (`F-08`, `F-09`). |
| **Lab 5–7 Maintenance (`ba2f9dd`, `098c28f`, `9054b45`)** | `F-01`, `F-02`, `F-07` | **Historical Releases:** Single-container Docker & GCP Cloud Run CD pipeline (`deploy.yml`), case-insensitive `roleGuard` URL path fix (`DEF-OUT-01`), and `BR-07 v1.1` repayment rules (min `500.00 THB` or `10%` of debt unless full settlement, zero-debt guard, `100.00 THB` cash reserve). |
| **Sprint 2 & Sprint 3 RC (`v0.2.0-sprint2-rc`, `467eb4c`)** | `F-10`..`F-19` | **Historical Release:** Includes Sprint 2 custom accounts (`F-10`), cash transfers (`F-11`), peer lending (`F-12`), general loans (`F-13`), favorite/duplicate (`F-14`), search/filter (`F-15`), atomic corrections (`F-16`), Admin User Directory (`F-19`), and Sprint 3 category spending reports (`F-17`) and immutable audit history & zero-balance account archival (`F-18`). |
| **Final Delivery (`v1.0.0-final`, `d728e61`)** | `F-01`..`F-19` | **Latest Deployed Release on `main` & Cloud Run:** Includes `WP-13` (`PR #71` / `58564ee`), `WP-14` prep (`PR #72` / `5b2406b`), `main` promotion (`PR #73` / `084050b`), Midnight Indigo Fintech UI & Sidebar (`PR #74` / `d728e61`), and Final Evidence (`PR #76` / `a92d0d2`). Verified via CI (`48374888367`), Cloud Run deployment (`48374888284`), live `/api/health`, `/api/ready`, `401` probe, post-redeploy persistence, Part E demonstration video ([`https://youtu.be/_MqhsUXUfHI`](https://youtu.be/_MqhsUXUfHI), `03:15`), and compiled self-contained Final PDF (`docs/final-delivery/cpe334-final-project-delivery.pdf`). |

---

## 3. Technology Stack

* **Frontend:** React 18, Vite 5, TypeScript 5, Bootstrap 5, React Router 6, Axios
* **Backend:** Node.js (`>= 24.0.0`), Express 4, TypeScript 5, `bcrypt`, `jsonwebtoken`, `cookie-parser`
* **Database & ORM:** PostgreSQL 16 (`postgres:16-alpine`), Prisma ORM 5
* **Automated Testing:** Vitest, Supertest, Testing Library (`@testing-library/react`, `jsdom`), Live PostgreSQL 16 integration tests
* **Containerization & Cloud:** Multi-stage `Dockerfile`, Docker Compose, GitHub Actions CI/CD, GCP Cloud Run, Artifact Registry, Cloud SQL (PostgreSQL 16)

---

## 4. Repository Structure

```text
Whatsss-PMandELS/
├── README.md                          # Authoritative Setup, Run & Deployment Guide
├── Dockerfile                         # Production multi-stage build (client + server)
├── docker-compose.yml                 # Local PostgreSQL 16 + migrate + app stack
├── .env.example                       # Environment variable template (safe placeholders only)
├── .github/
│   ├── ISSUE_TEMPLATE/                # Feature & documentation issue templates
│   ├── PULL_REQUEST_TEMPLATE.md       # Teammate review & test evidence checklist
│   └── workflows/
│       ├── ci.yml                     # Backend (incl. Live PG16), Frontend, Docker, Gitleaks, C-03
│       ├── ci-docker.yml              # Container build & health probe gate
│       └── deploy.yml                 # GCP Cloud Run CD pipeline & post-deploy smoke test
├── deploy/
│   ├── release.sh                     # Cloud Run revision & CLIENT_URL verification script
│   └── smoke_test.py                  # HTTPS-enforced post-deployment smoke test suite
├── docs/
│   ├── srs.md                         # Software Requirements Specification
│   ├── features.md                    # Feature Inventory (F-01..F-19)
│   ├── system-sds.md                  # System-Level Software Design Specification
│   ├── traceability.md                # Requirements-to-Verification Traceability Matrix
│   ├── decision-log.md                # Architecture & Engineering Decision Records
│   ├── contribution-log.md            # Dual-student contribution and peer review log
│   ├── ai-use-declaration.md          # AI-Use Declaration across Sprints 1–3
│   ├── labs/                          # Lab 5 (Cloud Run), Lab 6 (UAT), Lab 7 (Maintenance)
│   ├── sprints/                       # Sprint 1, Sprint 2, and Sprint 3 contracts, STS & reports
│   └── final-delivery/                # Final Delivery Report (WP-14)
├── client/                            # React + Vite + TypeScript frontend
└── server/                            # Express + TypeScript + Prisma backend & test suites
```

---

## 5. Reproducible Setup & Execution Guide

### 5.1 Prerequisites
* **Node.js:** `>= 24.0.0` (`node -v`) with bundled **npm** (`npm -v`) — see `.nvmrc` (`24`), `Dockerfile` (`node:24-alpine`), and `engines.node` in `server/package.json` / `client/package.json`
* **Docker & Docker Compose:** Docker Desktop or Docker Engine with Compose v2 (`docker compose version`)

### 5.2 Environment Configuration (`.env`)
Copy `.env.example` to `.env` and replace all placeholder values before starting the stack:

```bash
git clone https://github.com/Pilaiwan3492/Whatsss-PMandELS.git
cd Whatsss-PMandELS
cp .env.example .env
```

> **Security Enforcement (`server/src/config/env.ts`):** The server and seed scripts reject template placeholder strings (`replace_with`, `placeholder`, `changeme`, `your_secret`, `example_secret`) in `JWT_SECRET` (when `NODE_ENV !== 'test'`) and require valid `DATABASE_URL` and `CLIENT_URL` (HTTPS for non-loopback hosts) in production. **Never commit real passwords, JWT secrets, or production tokens to Git.**

| Variable | Purpose | Host vs. Docker / Example (from `.env.example` & `docker-compose.yml`) |
|---|---|---|
| `PORT` / `HOST` | HTTP listener | `8080` / `0.0.0.0` (Docker/Cloud Run); split dev backend defaults to `5000` |
| `NODE_ENV` | Runtime mode | `production` (Docker) or `development` (split dev) |
| `CLIENT_URL` | Strict CSRF/CORS origin (scheme + host + optional port) | `http://localhost:8080` (Docker) or `http://localhost:5173` (split dev) |
| `POSTGRES_USER` / `POSTGRES_DB` / `POSTGRES_PORT` | Local Postgres container settings | `postgres` / `whatsss_db` / `5432` |
| `POSTGRES_PASSWORD` | Local Postgres password (required in `.env`) | Local-only password (never reuse in Cloud SQL) |
| `DATABASE_URL` | **Host-level** Prisma connection string | `postgresql://postgres:<LOCAL_PW>@localhost:5432/whatsss_db?schema=public` (URL-encode special characters) |
| `DOCKER_DATABASE_URL` | **Optional Docker Compose override** for `migrate` & `app` containers | Only set if `POSTGRES_USER` or `POSTGRES_PASSWORD` contains special characters needing URL-encoding; otherwise `docker-compose.yml` constructs `postgresql://${POSTGRES_USER:-postgres}:${POSTGRES_PASSWORD}@postgres:5432/${POSTGRES_DB:-whatsss_db}?schema=public` automatically using internal host `postgres` |
| `JWT_SECRET` | HS256 signing key | Random string `>= 32` chars (e.g., `openssl rand -hex 32`) |
| `JWT_EXPIRES_IN` | Session cookie TTL | `24h` |
| `APP_COMMIT_SHA` | Exposed in `/api/health` and `/api/ready` | Injected during CI/CD build (default: `development`) |
| `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` | Initial admin seed credentials | `admin@whatsss.local` / min `12` chars |
| `SEED_DEMO_DATA` / `SEED_DEMO_EMAIL` / `SEED_DEMO_PASSWORD` | Optional synthetic demo user seed | `false` by default (`true` for local demo) / `user_demo@whatsss.local` / min `12` chars |
| `VITE_API_BASE_URL` | Frontend API base URL | `/api` (single-container) or `http://localhost:5000/api` (split dev) |

### 5.3 Prisma Migrations: `migrate dev` vs. `migrate deploy`
* **`npx prisma migrate deploy`** (used by `docker-compose.yml` `migrate` service, CI, and production Cloud Run): Applies existing, committed migration files in `server/prisma/migrations/` deterministically without prompting or creating new migration files.
* **`npx prisma migrate dev`** (`npm run prisma:migrate` in `server/`): Intended only for local schema development; creates new migration SQL files from `schema.prisma` diffs and requires a shadow database. Do **not** use `migrate dev` in CI, Docker Compose production runs, or Cloud Run.

### 5.4 Option A — Single-Command Production-Parity Run (Docker Compose)
Builds the multi-stage image, starts PostgreSQL 16, runs `npx prisma migrate deploy && npm run prisma:seed`, and launches the app on `http://localhost:8080`:

```bash
docker compose up --build -d
docker compose ps
curl -f http://localhost:8080/api/health
```

To stop without deleting durable database data (stored in named volume `whatsss_pgdata`):

```bash
docker compose down
```

### 5.5 Option B — Local Split Development (Host Node.js + Docker PostgreSQL)

```bash
# 1. Start PostgreSQL 16 only
docker compose up -d postgres

# 2. Install dependencies, configure server/.env (since env.ts loads .env from cwd), generate Prisma client, migrate & seed
cd server
cp ../.env .env
# Ensure CLIENT_URL=http://localhost:5173 and DATABASE_URL uses localhost:5432 in server/.env
npm ci
npm run prisma:generate
npx prisma migrate deploy
npm run prisma:seed
# Optional: provision second synthetic user (user_other) for cross-tenant testing
npm run prisma:provision-user-b

# 3. Start backend dev server (http://localhost:5000)
npm run dev
```

In a second terminal (from the repository root `Whatsss-PMandELS/`):

```bash
cd client
npm ci
# Ensure client/.env (or environment) sets VITE_API_BASE_URL=http://localhost:5000/api
npm run dev
# Frontend available at http://localhost:5173
```

### 5.6 Build & Automated Test Commands (from repository root `Whatsss-PMandELS/`)

```bash
# Backend type-check/build and full test suite (unit, mocked integration, live-DB tests when enabled)
cd server
npm run build
npm test

# Frontend type-check/build and Vitest component test suite
cd ../client
npm run build
npm test
```

> **Live PostgreSQL 16 Integration Tests:** Tests in `server/tests/integration/db-*.test.ts` and `server/tests/e2e/` execute against a real PostgreSQL 16 instance (`whatsss_test`) when `CI=true` or `ALLOW_LIVE_DB_TESTS=true` with `DATABASE_URL` pointing to an isolated test database (as configured automatically in `.github/workflows/ci.yml`).

### 5.7 Synthetic Test Accounts & Safe Access
All seeded data is synthetic. Passwords are supplied exclusively via environment variables (`SEED_ADMIN_PASSWORD`, `SEED_DEMO_PASSWORD`) or the private course handoff — never stored in Git or reports.

| Role | Username | Default Email | Scope |
|---|---|---|---|
| `ADMIN` | `admin` | `admin@whatsss.local` | User directory & governance (`/admin/users`); blocked (`403`) from all financial APIs (`BR-10`). |
| `USER` | `user_demo` | `user_demo@whatsss.local` | Primary synthetic user with seeded accounts (`Checking Bank`, `Visa Credit Card`, `Salary`, `Dining`, `Grocery`). |
| `USER` | `user_other` | `user_other@whatsss.local` | Secondary synthetic user provisioned via `npm run prisma:provision-user-b` for cross-tenant isolation (`404`) verification. |

---

## 6. Cloud Deployment & CI/CD Pipeline (GCP Cloud Run)

Detailed cloud architecture, IAM/Secret Manager setup, rollback steps, and persistence runbooks are maintained in [`docs/labs/lab-05/deployment.md`](docs/labs/lab-05/deployment.md).

> **Deployment Status Note:** Documenting the CI/CD pipeline below describes the repository's automated release mechanism, historical verification on `v0.2.0-sprint2-rc` (`467eb4c`, revision `whatsss-00030-k42`), and the live `v1.0.0-final` deployment (`d728e61c37a310ee50a9e474f8ba9418d1a17341`, [Deploy demo `48374888284`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/48374888284), [CI `48374888367`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/48374888367)). Live `/api/health`, `/api/ready`, unauthenticated `401` probes, post-redeployment persistence, Part E demonstration video ([`https://youtu.be/_MqhsUXUfHI`](https://youtu.be/_MqhsUXUfHI), `03:15`), and compiled self-contained Final PDF (`docs/final-delivery/cpe334-final-project-delivery.pdf`) have been completed on `v1.0.0-final` under `WP-14` ([Issue #70](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/70), [PR #76](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/76) merged `a92d0d2`).

### 6.1 Continuous Integration (`.github/workflows/ci.yml`)
Runs on every Pull Request and push to `main` / `staging-lab5`:
1. **Backend Test & Build:** Installs `server/`, runs Prisma migrations against an ephemeral PostgreSQL 16 service, executes `npm test` (unit + mocked integration + Live PG16 + E2E), and runs `npm run build`.
2. **Frontend Test & Build:** Installs `client/`, executes `npm test`, and runs `npm run build`.
3. **Docker Container Build & Probe:** Builds `Dockerfile` and probes `/api/health`.
4. **Secret & Credential Leak Scan:** Runs Gitleaks against commit history and workspace.
5. **Check C-03 Clean Clone Build & Run Verification:** Validates fresh-clone Docker Compose build, migration, seed, and HTTP readiness.

### 6.2 Continuous Deployment & Post-Deploy Gates (`.github/workflows/deploy.yml`)
Triggered on pushes to `main` (and manual `workflow_dispatch`):
* **Build & Push:** Builds immutable container image tagged with `APP_COMMIT_SHA` and pushes to GCP Artifact Registry.
* **Migration & Cloud Run Deploy:** Executes `prisma migrate deploy` against Cloud SQL PostgreSQL 16, then deploys the new revision to Cloud Run (`whatsss`) with `100%` traffic allocation.
* **Revision, Digest & Traffic Gate (`deploy/release.sh`):** Confirms `100%` traffic on the newly deployed revision, verifies image digest, and validates normalized `CLIENT_URL` on the service.
* **Automated Smoke Test (`deploy/smoke_test.py`):**
  * **HTTPS Enforcement:** Strictly requires `https://` across all probes and authenticated flows; rejects plain HTTP or malformed URLs before any network request.
  * **Probes & Security Gate:** Verifies `/api/health` (matching deployed `APP_COMMIT_SHA`), `/api/ready`, frontend landing page, and unauthenticated `/api/accounts` (`401`).
  * **Authenticated Flow:** When `SMOKE_EMAIL` and `SMOKE_PASSWORD` are supplied via GitHub Secrets, verifies login (`POST /api/auth/login`), `/api/auth/me`, and logout session invalidation.
