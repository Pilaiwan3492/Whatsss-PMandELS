# Whatsss — Personal Finance Management Web Application

> **Course:** CPE 334 Introduction to Software Engineering in the Age of AI Agents  
> **Semester:** 1/2026 | Group Project  
> **Assigned Theme:** Theme 7 — Personal Money and Expense Logging System  
> **Repository:** https://github.com/Pilaiwan3492/Whatsss-PMandELS  
> **Live Cloud Run Deployment:** https://whatsss-sipqw4logq-as.a.run.app  

---

## 1. Development Team (Pair Arrangement)

* **Pilaiwan Churdchu** (Student ID: `67070503492`, GitHub: `@Pilaiwan3492`)
* **Aphichaya Klinhual** (Student ID: `67070503447`, GitHub: `@Apichaya251400`)

---

## 2. Project Overview & Three-Sprint Scope

**Whatsss** is a full-stack personal finance management web application built for multi-user environments with strict tenant isolation, immutable audit trails, and role-based financial privacy. Each regular user (`USER`) manages five domain account categories (`CASH`, `LOAN_TAKEN`, `LOAN_GIVEN`, `INCOME`, `EXPENSE`), while platform administrators (`ADMIN`) manage user governance and are strictly blocked from all user financial endpoints (`BR-10`, HTTP `403`).

### Completed Product Scope (`F-01`..`F-19`)

| Sprint / Milestone | Features | Key Capabilities & Domain Rules |
|---|---|---|
| **Sprint 1 (`v0.1.0-sprint1`)** | `F-01`..`F-09` | HttpOnly JWT authentication (`FR-01`), RBAC & tenant isolation (`BR-01`, `BR-10`), 5 account types & opening balance (`BR-02`), income (`FR-07`), credit card purchase with split allocations (`BR-05`, `BR-06`), credit card repayment (`BR-07`, `BR-08`), summaries & Golden Journey UI (`F-08`, `F-09`). |
| **Lab 5–7 Maintenance** | `F-01`, `F-02`, `F-07` | Single-container Docker & GCP Cloud Run CD pipeline (`deploy.yml`), case-insensitive `roleGuard` fix (`DEF-OUT-01`), and `BR-07 v1.1` repayment rules (min `100.00 THB` unless full settlement, zero-debt guard, `500.00 THB` cash reserve). |
| **Sprint 2 (`v0.2.0-sprint2-rc`)** | `F-10`..`F-16`, `F-19` | Custom account CRUD (`F-10`), internal cash transfers (`F-11`), peer lending & recovery (`F-12`), general loans & repayment with subtype separation (`F-13`), favorite & duplicate transactions (`F-14`), multi-criteria search & filter (`F-15`), atomic transaction corrections (`F-16`), and Admin User Directory & Governance (`F-19`). |
| **Sprint 3 (`v0.2.0-sprint2-rc` → `v1.0.0-final`)** | `F-17`, `F-18` | Category spending breakdown reports (`F-17`), immutable transaction correction audit history & zero-balance account archival/unarchival (`F-18`), and full cross-sprint regression & access verification. |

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
│   ├── srs.md                         # Final Software Requirements Specification
│   ├── features.md                    # Complete Feature Inventory (F-01..F-19)
│   ├── system-sds.md                  # System-Level Software Design Specification
│   ├── traceability.md                # Requirements-to-Verification Traceability Matrix
│   ├── decision-log.md                # Architecture & Engineering Decision Records
│   ├── contribution-log.md            # Dual-student contribution & peer review log
│   ├── ai-use-declaration.md          # AI-Use Declaration across Sprints 1–3
│   ├── labs/                          # Lab 5 (Cloud Run), Lab 6 (UAT), Lab 7 (Maintenance)
│   ├── sprints/                       # Sprint 1, Sprint 2, and Sprint 3 contracts, STS & reports
│   └── final-delivery/                # Final Delivery Report (Parts A–E) & self-contained PDF
├── client/                            # React + Vite + TypeScript frontend
└── server/                            # Express + TypeScript + Prisma backend & test suites
```

---

## 5. Reproducible Setup & Execution Guide

### 5.1 Prerequisites
* **Node.js:** `>= 24.0.0` (`node -v`) — see `.nvmrc` and `engines` in `server/package.json` / `client/package.json`
* **npm:** `>= 10` (`npm -v`)
* **Docker & Docker Compose:** Docker Desktop or Docker Engine with Compose v2 (`docker compose version`)

### 5.2 Environment Configuration (`.env`)
Copy `.env.example` to `.env` and replace all placeholder values before starting the stack:

```bash
git clone https://github.com/Pilaiwan3492/Whatsss-PMandELS.git
cd Whatsss-PMandELS
cp .env.example .env
```

> **Security Enforcement:** The server and seed scripts reject template placeholder strings (such as `replace_with` or `changeme`) at startup. **Never commit real passwords, JWT secrets, or production tokens to Git.**

| Variable | Purpose | Local Docker Example / Constraint |
|---|---|---|
| `PORT` / `HOST` | HTTP listener | `8080` / `0.0.0.0` (split dev backend uses `5000`) |
| `NODE_ENV` | Runtime mode | `production` (Docker) or `development` (split dev) |
| `CLIENT_URL` | Strict CSRF/CORS origin (scheme + host + optional port) | `http://localhost:8080` (Docker) or `http://localhost:5173` (split dev) |
| `POSTGRES_USER` / `POSTGRES_DB` / `POSTGRES_PORT` | Local Postgres container settings | `postgres` / `whatsss_db` / `5432` |
| `POSTGRES_PASSWORD` | Local Postgres password | Local-only password (never reuse in Cloud SQL) |
| `DATABASE_URL` | Prisma connection string (URL-encode special chars) | `postgresql://postgres:<LOCAL_PW>@localhost:5432/whatsss_db?schema=public` |
| `JWT_SECRET` | HS256 signing key | Random string `>= 32` chars (e.g., `openssl rand -hex 32`) |
| `JWT_EXPIRES_IN` | Session cookie TTL | `24h` |
| `APP_COMMIT_SHA` | Exposed in `/api/health` and `/api/ready` | Injected by CI/CD (default: `development`) |
| `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` | Initial admin seed credentials | `admin@whatsss.local` / min `12` chars |
| `SEED_DEMO_DATA` / `SEED_DEMO_EMAIL` / `SEED_DEMO_PASSWORD` | Optional synthetic demo user seed | `true` (local) / `user_demo@whatsss.local` / min `12` chars |
| `VITE_API_BASE_URL` | Frontend API base URL | `/api` (single-container) or `http://localhost:5000/api` (split dev) |

### 5.3 Option A — Single-Command Production-Parity Run (Docker Compose)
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

### 5.4 Option B — Local Split Development (Host Node.js + Docker PostgreSQL)

```bash
# 1. Start PostgreSQL 16 only
docker compose up -d postgres

# 2. Install dependencies, generate Prisma client, migrate & seed
cd server
npm ci
npm run prisma:generate
npx prisma migrate deploy
npm run prisma:seed
# Optional: provision second synthetic user (user_other) for cross-tenant testing
npm run prisma:provision-user-b

# 3. Start backend dev server (http://localhost:5000)
npm run dev
```

In a second terminal:

```bash
cd client
npm ci
# Set CLIENT_URL=http://localhost:5173 in root .env and VITE_API_BASE_URL=http://localhost:5000/api
npm run dev
# Frontend available at http://localhost:5173
```

### 5.5 Build & Automated Test Commands

```bash
# Backend type-check/build and full test suite (unit, integration, e2e)
cd server
npm run build
npm test

# Frontend type-check/build and Vitest component test suite
cd ../client
npm run build
npm test
```

> **Live PostgreSQL 16 Integration Tests:** Tests in `server/tests/integration/db-*.test.ts` and `server/tests/e2e/` execute against a real PostgreSQL 16 instance when `DATABASE_URL` points to an isolated test database (as configured automatically in `.github/workflows/ci.yml`).

### 5.6 Synthetic Test Accounts & Safe Access
All seeded data is synthetic. Passwords are supplied exclusively via environment variables (`SEED_ADMIN_PASSWORD`, `SEED_DEMO_PASSWORD`) or the private course handoff — never stored in Git or reports.

| Role | Username | Default Email | Scope |
|---|---|---|---|
| `ADMIN` | `admin` | `admin@whatsss.local` | User directory & governance (`/admin/users`); blocked (`403`) from all financial APIs (`BR-10`). |
| `USER` | `user_demo` | `user_demo@whatsss.local` | Primary synthetic user with seeded accounts (`Checking Bank`, `Visa Credit Card`, `Salary`, `Dining`, `Grocery`). |
| `USER` | `user_other` | `user_other@whatsss.local` | Secondary synthetic user provisioned via `npm run prisma:provision-user-b` for cross-tenant isolation (`404`) verification. |

---

## 6. Cloud Deployment & CI/CD Pipeline (GCP Cloud Run)

Detailed cloud architecture, IAM/Secret Manager setup, rollback steps, and persistence runbooks are maintained in [`docs/labs/lab-05/deployment.md`](docs/labs/lab-05/deployment.md).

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
