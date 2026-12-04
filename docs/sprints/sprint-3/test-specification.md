# Software Test Specification (STS) — Sprint 3 (`F-17` & `F-18`)
## Project: Whatsss — Personal Finance Management Web Application (Theme 7)

> **Course:** CPE 334 Introduction to Software Engineering in the Age of AI Agents (Semester 1/2026)  
> **Deliverable:** Sprint 3 Engineering Baseline & Final Project Delivery (`Part C / Part D`)  
> **Team:** Pilaiwan Churdchu (`67070503492`, `@Pilaiwan3492`) & Aphichaya Klinhual (`67070503447`, `@Apichaya251400`)  
> **Contract Reference:** [`docs/sprints/sprint-3/feature-contracts.md`](./feature-contracts.md)  
> **Companion STS Files:** Sprint 1 + Lab 7 STS in [`docs/sprints/sprint-1/test-specification.md`](../sprint-1/test-specification.md); Sprint 2 + Integrated STS in [`docs/sprints/sprint-2/test-specification.md`](../sprint-2/test-specification.md)  
> **Verification Baseline:** `WP-12` ([Issue #60](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/60) / [PR #66](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/66), SHA `e23416a9fd3f3d8326e6e60799fb2bed9e3c5c2f`, [Main CI #311 `46109538015`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/46109538015) & [C-01 #165 `46109542107`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/46109542107)); released in `v0.2.0-sprint2-rc` (`467eb4c8a7155c822fbaab8e1b4a52f9d5ae3ade`, [Main CI #315 `46151836583`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/46151836583)). Pre-final `WP-13` cross-sprint E2E/access verification (`TEST-FINAL-E2E-01`, `TEST-FINAL-SEC-01`) is open on [PR #71](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/71) (pending peer review & merge). Final `v1.0.0-final` regression remains pending under [Issue #70](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/70).

---

## 1. Sprint 3 Scope & Test Suite Inventory

Sprint 3 delivers **`F-17` (Category Spending Summaries & Period Reports)** and **`F-18` (Audited Correction History & Account Archival)**, authored by `@Pilaiwan3492` and peer-reviewed by `@Apichaya251400` under `WP-12` ([PR #66](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/66)).

| Test Layer | Actual Test File(s) | Verified Counts (`WP-12` / `v0.2.0-sprint2-rc`) | Linked Sprint 3 Test IDs |
|---|---|---|
| **Backend Mocked API Integration** | `server/tests/integration/reports-categories.test.ts` (`5/5`), `server/tests/integration/account-archive.test.ts` (`2/2`), `server/tests/integration/audit-history.test.ts` (`4/4`), `server/tests/integration/archived-guards.test.ts` (`1/1`) | `12/12` passed | `TEST-REP-CAT-01`..`04`, `TEST-REP-CAT-01B`, `TEST-AUDIT-01`, `TEST-AUDIT-01B`, `TEST-AUDIT-02`, `TEST-AUDIT-03`, `TEST-AUDIT-04A`, `TEST-AUDIT-04B`, `TEST-AUDIT-05` |
| **Backend Live PostgreSQL 16 (`whatsss_test`)** | `server/tests/integration/db-reports-audit-archive.test.ts` | `5/5` passed in CI | `TEST-REP-CAT-LIVE-01`, `TEST-AUDIT-05` (DB trigger + `onDelete: Restrict`), `TEST-AUDIT-06` (`FOR UPDATE` concurrency), `TEST-FAV-CORR-CONC-01` |
| **Frontend Component Tests (Vitest)** | `client/src/pages/DashboardPage.test.tsx` (`11/11`), `client/src/pages/AccountListPage.test.tsx` (`13/13`), `client/src/pages/TransactionHistoryPage.test.tsx` (`16/16`) | `40/40` passed (part of `104/104` client suite) | `TEST-UI-REP-CAT-01`..`04`, `TEST-UI-ARCHIVE-01`, `TEST-UI-AUDIT-01`..`04` |
| **Cross-Sprint E2E & Security (`WP-13`, PR #71 Pending Merge)** | `server/tests/e2e/final-release-journey.test.ts` | `2/2` E2E specs (`51` HTTP + `2` privacy/hashing checks) on `PR #71` (`968d41f` / `853665f`) | `TEST-FINAL-E2E-01`, `TEST-FINAL-SEC-01` *(Pre-final; pending PR #71 merge & `v1.0.0-final`)* |

---

## 2. Feature `F-17` — Category Spending Summaries & Period Reports (`FR-20`, `AC-17-1`..`AC-17-3`)

| Test ID | Linked AC / BR | Type | Test Scenario & Preconditions | Expected Result & Assertions | Verified Status (`v0.2.0-sprint2-rc`) |
|---|---|---|---|---|---|
| **`TEST-REP-CAT-01`** | `AC-17-1`, `FR-20`, `BR-04`, `BR-05` | API Integration | After split expense (`Dining 1000.00`, `Grocery 2000.00`), `user_demo` queries `GET /api/reports/categories`. | `200 OK`; `total_expense = "3000.00"`; `Grocery` (`2000.00`, `66.67%`, `1` txn) precedes `Dining` (`1000.00`, `33.33%`, `1` txn) ordered by `total_amount DESC, category_name ASC`. | **PASS** (`reports-categories.test.ts`) |
| **`TEST-REP-CAT-01B`** | `AC-17-1`, `FR-20` | API Integration | Category shares with repeating decimals (`ROUND_HALF_UP` to 2 decimal places). | Exact 2-decimal string formatting (`roundHalfUp2`) without floating-point drift. | **PASS** (`reports-categories.test.ts`) |
| **`TEST-REP-CAT-02`** | `AC-17-2`, `FR-20`, `BR-02`, `BR-08` | API Integration | Record internal cash transfer (`F-11`), credit card repayment (`F-07`), peer loan & recovery (`F-12`), and general loan borrow & repayment (`F-13`), then query `GET /api/reports/categories`. | `200 OK`; non-`EXPENSE` allocations are strictly excluded from `total_expense` and `categories`. | **PASS** (`reports-categories.test.ts`) |
| **`TEST-REP-CAT-03`** | `AC-17-2`, `FR-20` | API Integration | Filter `startDate=2026-11-01&endDate=2026-11-10` vs. invalid range `startDate=2026-11-20&endDate=2026-11-01`. | Valid window returns matching period total only; invalid range returns `400 INVALID_DATE_RANGE`. | **PASS** (`reports-categories.test.ts`) |
| **`TEST-REP-CAT-04`** | `AC-17-3`, `BR-01`, `BR-10` | API Integration | (a) Cross-tenant isolation check (`user_other` vs. `user_demo`); (b) `ADMIN` calls `GET /api/reports/categories`. | (a) Zero foreign expenses leaked (`BR-01`); (b) `403 ADMIN_FINANCIAL_ACCESS_FORBIDDEN` (`BR-10`). | **PASS** (`reports-categories.test.ts`) |
| **`TEST-REP-CAT-LIVE-01`** | `AC-17-1`..`03`, `BR-02`, `BR-08` | Live PG16 Integration | Execute real PostgreSQL 16 category aggregation across income, split expense, transfer, repayment, and loan fixtures. | Exact `Prisma.Decimal` totals and exclusions verified against committed PostgreSQL 16 rows. | **PASS** (`db-reports-audit-archive.test.ts`) |
| **`TEST-UI-REP-CAT-01`..`04`** | `AC-17-1`..`02`, `FR-20` | Frontend Vitest | Render `DashboardPage` category report, apply valid date filters, and trigger a failed date-filter request (`TEST-UI-REP-CAT-04`). | Renders sorted category progress bars; on failed date-filter request, clears stale category data and recovers cleanly on retry. | **PASS** (`DashboardPage.test.tsx`) |

---

## 3. Feature `F-18` — Audited Correction History & Account Archival (`FR-21`, `AC-18-1`..`AC-18-3`)

| Test ID | Linked AC / BR | Type | Test Scenario & Preconditions | Expected Result & Assertions | Verified Status (`v0.2.0-sprint2-rc`) |
|---|---|---|---|---|---|
| **`TEST-AUDIT-01`** | `AC-18-1`, `FR-21` | API Integration & Live PG16 | Correct a transaction twice (`PUT /api/transactions/:id`), including same-millisecond `created_at`, then query `GET /api/transactions/:id/audit-history`. | `200 OK`; returns 2 immutable entries ordered by `sequence_number DESC, created_at DESC, id DESC` (newest correction first). | **PASS** (`audit-history.test.ts`, `db-reports-audit-archive.test.ts`) |
| **`TEST-AUDIT-01B`** | `AC-18-1`, `FR-21` | API Integration | Serialize `sequence_number` exceeding `Number.MAX_SAFE_INTEGER`. | `sequence_number` returned as an exact decimal string without IEEE-754 precision loss. | **PASS** (`audit-history.test.ts`) |
| **`TEST-AUDIT-02`** | `AC-18-2`, `FR-21` | API Integration | `PATCH /api/accounts/:id/archive` across all 5 account types: non-zero `CASH`/`LOAN_TAKEN`/`LOAN_GIVEN` vs. zero-balance accounts, `INCOME`/`EXPENSE`, and unarchive (`is_archived: false`). | Non-zero balance/debt/receivable rejected with `422 ACCOUNT_BALANCE_NON_ZERO`; zero-balance and category accounts archive/unarchive with `200 OK`. | **PASS** (`account-archive.test.ts`) |
| **`TEST-AUDIT-03`** | `AC-18-3`, `FR-21`, `NFR-DATA-01` | API Integration | Attempt all 8 mutation workflows (`F-04`, `F-05`/`F-06`, `F-07`, `F-11`, `F-12` given & recovery, `F-13` borrow & repay, `F-14` duplicate, `F-16` correction) referencing an archived account. | All 8 attempts rejected with `422 ACCOUNT_ARCHIVED` and zero writes; historical transactions & summaries remain readable. | **PASS** (`archived-guards.test.ts`) |
| **`TEST-AUDIT-04A` / `04B`** | `AC-18-3`, `BR-01`, `BR-10` | API Integration | Cross-tenant (`user_demo` -> `user_other`) and `ADMIN` requests on `GET /api/transactions/:id/audit-history` (`04A`) and `PATCH /api/accounts/:id/archive` (`04B`). | Cross-tenant returns `404 NOT_FOUND` (`BR-01`); `ADMIN` returns `403 ADMIN_FINANCIAL_ACCESS_FORBIDDEN` (`BR-10`). | **PASS** (`audit-history.test.ts`, `account-archive.test.ts`) |
| **`TEST-AUDIT-05`** | `AC-18-1`, `NFR-DATA-01` | API & Live PG16 DB | Attempt API `PUT`/`PATCH`/`DELETE` on audit history, direct ORM `update`/`delete` against `prevent_audit_log_mutation()` trigger, and parent `Transaction` deletion against `onDelete: Restrict`. | API rejects (`405`/`404`); DB trigger blocks direct mutation/deletion; `onDelete: Restrict` blocks parent deletion (`P2003` / `409`); all audit rows preserved. | **PASS** (`audit-history.test.ts`, `db-reports-audit-archive.test.ts`) |
| **`TEST-AUDIT-06`** | `AC-18-3`, Concurrency | Live PG16 Integration | Concurrently run `PATCH /api/accounts/:id/archive` and `POST /api/transactions/income` on a zero-balance `CASH` account under `acquireAccountRowLocks` (`SELECT ... FOR UPDATE`). | Row locks serialize mutations: never produces an archived account with a non-zero balance. | **PASS** (`db-reports-audit-archive.test.ts`) |
| **`TEST-FAV-CORR-CONC-01`** | `F-14`, `F-16`, `F-18` | Live PG16 Integration | Concurrent favorite toggle (`F-14`) and transaction correction (`F-16`) on the same transaction. | Atomic lock serialization preserves valid transaction and audit snapshot integrity. | **PASS** (`db-reports-audit-archive.test.ts`) |
| **`TEST-UI-ARCHIVE-01`, `TEST-UI-AUDIT-01`..`04`** | `AC-18-1`..`03`, `FR-21` | Frontend Vitest | Render `AccountListPage` Archive/Unarchive flows and `TransactionHistoryPage` Audit History modal (`Previous Snapshot` vs. `New Snapshot`). | Displays `Archived` badge, surfaces `ACCOUNT_BALANCE_NON_ZERO` error, and renders reverse-chronological correction diffs. | **PASS** (`AccountListPage.test.tsx`, `TransactionHistoryPage.test.tsx`) |

---

## 4. Final Verification Gate Status

* **Historical Release (`v0.2.0-sprint2-rc`, `467eb4c`):** All Sprint 3 tests above passed on `main` ([Main CI #315 `46151836583`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/46151836583)) and were independently live-verified on GCP Cloud Run (`whatsss-00030-k42`) by `@Apichaya251400` (`PEER-LIVE-07`, `PEER-LIVE-08`).
* **Pre-Final Cross-Sprint Gate (`WP-13`, [PR #71](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/71)):** `TEST-FINAL-E2E-01` and `TEST-FINAL-SEC-01` additionally exercise `F-17` and `F-18` within the continuous 3-sprint E2E and 53-check security matrix (`551/551` backend, `104/104` frontend, `93` Live PG16 tests on `853665f` CI [`47400902702`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/47400902702) / [`47400914598`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/47400914598); pending `PR #71` review & merge).
* **Final Release Gate (`v1.0.0-final`, [Issue #70](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/70)):** Full regression execution on the final `main` commit and post-redeployment durability verification remain **PENDING**.
