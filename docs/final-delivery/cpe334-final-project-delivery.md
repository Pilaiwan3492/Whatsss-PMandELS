# CPE 334 Final Project Delivery — Whatsss (`v1.0.0-final`)

> **Course:** CPE 334 Introduction to Software Engineering in the Age of AI Agents (Semester 1/2026)  
> **Assessment:** Final Project Delivery (100 points / 10% of course grade) | **Due:** 13 December 2026, 23:59  
> **Document Status:** **Compiled Self-Contained Final Delivery Report (`WP-14`, `Refs #70` — `v1.0.0-final` Verified, Part E Demo Video Included, Self-Contained PDF Compiled)**  
> *(WP-13 [PR #71](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/71) (`58564ee`), WP-14 prep [PR #72](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/72) (`5b2406b`), `main` promotion [PR #73](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/73) (`084050b`), UI Modernization [PR #74](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/74) (`d728e61`), branch sync [PR #75](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/75) (`fa6ae1f`), and Final Evidence [PR #76](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/76) (`a92d0d2`) are merged. Tag `v1.0.0-final` (`d728e61`) is deployed to Cloud Run and verified via CI, live API probes, screenshots `final-01..07`, Part E demonstration video ([`https://youtu.be/_MqhsUXUfHI`](https://youtu.be/_MqhsUXUfHI), `03:15`), and self-contained Final PDF (`cpe334-final-project-delivery.pdf`).)*

---

## Project & Release Identification

| Field | Value |
|---|---|
| **Student 1** | Pilaiwan Churdchu — Student ID: `67070503492` (`@Pilaiwan3492`) |
| **Student 2** | Aphichaya Klinhual — Student ID: `67070503447` (`@Apichaya251400`) |
| **Assigned Theme & Context** | Theme 7 — Personal Money and Expense Logging System (**Whatsss**) |
| **Repository URL** | https://github.com/Pilaiwan3492/Whatsss-PMandELS |
| **Final Tag & Commit (`main`)** | `v1.0.0-final` — `d728e61c37a310ee50a9e474f8ba9418d1a17341` ([PR #74](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/74)) |
| **Previous Historical Release** | `v0.2.0-sprint2-rc` (`467eb4c8a7155c822fbaab8e1b4a52f9d5ae3ade`, Cloud Run `whatsss-00030-k42`) |
| **Deployed Application URL** | https://whatsss-sipqw4logq-as.a.run.app |
| **Deployed Final Cloud Run Verification** | Live `/api/health` & `/api/ready` verified `commitSha: d728e61c37a310ee50a9e474f8ba9418d1a17341` via [Deploy demo `48374888284`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/48374888284) (Cloud Run revision `whatsss-00040-djs` verified during `2026-12-12` external UAT re-test) |
| **Demonstration Video URL (Part E)** | [`https://youtu.be/_MqhsUXUfHI`](https://youtu.be/_MqhsUXUfHI) (Unlisted — Anyone with the link, Duration: `03:15`, both presenters) |
| **Self-Contained Final PDF** | `docs/final-delivery/cpe334-final-project-delivery.pdf` (`178 pages`, Status: Compiled / Ready for Submission — Appendices A–E & Part E included) |

---

## Contents & Rubric Navigation Table (100 Points)

| Rubric Part | Points | Section / Included Artifacts | PDF Page Ref |
|---|:---:|---|:---:|
| **Part A — Final Working Product** | 35 | §1 Product Feature Table (`F-01`..`F-19`) & Final Live Program Demonstrations (Figures 1–7: Persistence, Rule Rejection, Backend Access Restrictions) | pp. 2–11 (Figs. pp. 5–11); Appendix A–B (pp. 31–46) |
| **Part B — Engineering Process & Team Evidence** | 15 | §2 Three-Sprint Release & History Table, 2 Selected Issue/PR Chains (Sprint 2 & Sprint 3), TDD Red/Green Evidence, Contribution Table & AI-Use Declaration | pp. 12–21 (Contrib. pp. 16–19; AI-Use pp. 20–21); Appendix D (pp. 63–147) |
| **Part C — Final Requirements & Verification Traceability** | 20 | §3 Verification Summary + Embedded Appendices A–E (Final SRS, Feature Inventory, System-Level SDS, Sprint 1–3 Feature Contracts/STS, Final Traceability Matrix) | pp. 22–24; Appendices A–E (pp. 31–178) |
| **Part D — Final QA & Product Definition of Done** | 20 | §4 Final Build/Test/CI Output, 2 Automated Test Excerpts, UAT/Re-Test Summary, Defect & Technical Debt Register, Product DoD Review, GCP Deployment & Reproducible Setup Summary | pp. 25–29; Appendix D.2/D.4/D.6 (pp. 72–85, 100–123, 132–147) |
| **Part E — Demonstration Video** | 10 | §5 Video Title, YouTube Link (`https://youtu.be/_MqhsUXUfHI`, `03:15`), Assessed Release & 7-Segment Timestamp Index | p. 30 |
| **Total** | **100** | Self-contained Final Delivery PDF (`cpe334-final-project-delivery.pdf`, `178 pages`, Appendices A–E embedded) | pp. 1–178 |

---

## 1. Part A — Final Working Product (35 Points)

### 1.1 Product Feature Completion Table (`F-01`..`F-19`)

| Feature ID | Feature Name | Sprint | Linked FR / BR / AC | Historical Evidence (`v0.2.0-sprint2-rc`, `467eb4c`) | Pre-Final (`WP-13` `58564ee`) & Final Status (`v1.0.0-final`, `d728e61`) |
|---|---|:---:|---|---|---|
| `F-01` | User Authentication (HttpOnly JWT Login/Logout/Session) | S1 | `FR-01`, `NFR-SEC-01`, `NFR-SEC-02`, `AC-01-1`..`01-5` | **Historically Verified:** `PR #8` (`b29ba59`), `auth.test.ts`, `db-password.test.ts`, `DEMO-LIVE-01` (`467eb4c`) | **Verified (`v1.0.0-final`, `d728e61`):** `PR #71` (`TEST-AUTH-04-LOG`), CI `48374888367`, Live `401` probe & login verified |
| `F-02` | Role-Based Access Control & Tenant Isolation (`401`/`403`/`404`) | S1 + Lab 6 | `FR-02`, `BR-01`, `BR-10`, `NFR-SEC-02`, `AC-02-1`..`02-4` | **Historically Verified:** `PR #8`, `DEF-OUT-01` (`PR #43`, `098c28f`), `access.test.ts`, `roleGuard.test.ts` (`467eb4c`) | **Verified (`v1.0.0-final`, `d728e61`):** `TEST-FINAL-SEC-01` (`53` checks), CI `48374888367`, `final-06`, `final-07` |
| `F-03` | Five Account Types & Opening Balance | S1 | `FR-05`, `FR-06`, `BR-02`, `AC-03-1`..`03-4` | **Historically Verified:** `PR #9` (`a53f10d`), `db-account.test.ts`, `UAT-S1-03` (`467eb4c`) | **Verified (`v1.0.0-final`, `d728e61`):** `TEST-FINAL-E2E-01`, CI `48374888367`, `final-01`, `final-05` |
| `F-04` | Income Transaction Processing | S1 | `FR-07`, `BR-03`, `AC-04-1`..`04-3` | **Historically Verified:** `PR #10` (`119fed2`), `db-income.test.ts` (`467eb4c`) | **Verified (`v1.0.0-final`, `d728e61`):** `TEST-FINAL-E2E-01`, CI `48374888367`, `final-01` |
| `F-05` | Credit Card Purchase Transaction | S1 | `FR-08`, `BR-04`, `AC-05-1`..`05-3` | **Historically Verified:** `PR #11` (`2c6805c`), `db-expense.test.ts` (`467eb4c`) | **Verified (`v1.0.0-final`, `d728e61`):** `TEST-FINAL-E2E-01`, CI `48374888367`, `final-01`, `final-02` |
| `F-06` | Multi-Line Split Allocation Engine | S1 | `FR-08`, `BR-05`, `BR-06`, `AC-06-1`..`06-3` | **Historically Verified:** `PR #11` (`2c6805c`), `splitAllocation.test.ts`, `DEMO-LIVE-01c` (`467eb4c`) | **Verified (`v1.0.0-final`, `d728e61`):** `TEST-FINAL-E2E-01`, CI `48374888367`, `final-02`, `final-03` |
| `F-07` | Credit Card Debt Repayment (`BR-07 v1.1`) | S1 + Lab 7 | `FR-09`, `BR-07`, `BR-08`, `AC-07-1`..`07-10` | **Historically Verified:** `PR #12` (`f9d4ad8`), Lab 7 `PR #52`/`#53` (`9054b45`), `PEER-LIVE-01` (`467eb4c`) | **Verified (`v1.0.0-final`, `d728e61`):** `TEST-FINAL-E2E-01`, CI `48374888367`, `final-04` |
| `F-08` | Financial Summaries & Transaction History | S1 | `FR-10`, `FR-11`, `AC-08-1`..`08-3` | **Historically Verified:** `PR #13` (`2002ad0`), `balance.test.ts` (`467eb4c`) | **Verified (`v1.0.0-final`, `d728e61`):** `TEST-FINAL-E2E-01`, CI `48374888367`, `final-01`, `final-02` |
| `F-09` | Golden Domain Journey UI | S1 | `FR-01`..`FR-11`, `AC-09-1`..`09-2` | **Historically Verified:** `PR #13` (`2002ad0`), `golden-journey.test.ts`, `DEMO-LIVE-01` (`467eb4c`) | **Verified (`v1.0.0-final`, `d728e61`):** `TEST-FINAL-E2E-01`, UI `104/104` (`c781ebf`), CI `48374888367`, `final-01` |
| `F-10` | Custom Account Management (Create/Rename/List) | S2 | `FR-12`, `BR-02`, `AC-10-1`..`10-3` | **Historically Verified:** `WP-08` (`PR #62`, `10f33c0`), `db-account.test.ts`, `PEER-LIVE-02` (`467eb4c`) | **Verified (`v1.0.0-final`, `d728e61`):** `TEST-FINAL-E2E-01`, CI `48374888367`, `final-05` |
| `F-11` | Internal Cash Transfer | S2 | `FR-13`, `BR-08`, `AC-11-1`..`11-4` | **Historically Verified:** `WP-08` (`PR #62`, `10f33c0`), `db-transfer.test.ts`, `PEER-LIVE-02` (`467eb4c`) | **Verified (`v1.0.0-final`, `d728e61`):** `TEST-FINAL-E2E-01`, CI `48374888367`, `final-03` |
| `F-12` | Peer Lending (`LOAN_GIVEN`) & Loan Recovery | S2 | `FR-14`, `BR-08`, `BR-09`, `AC-12-1`..`12-4` | **Historically Verified:** `WP-09` (`PR #65`, `8b01547`), `db-loan.test.ts`, `PEER-LIVE-03` (`467eb4c`) | **Verified (`v1.0.0-final`, `d728e61`):** `TEST-FINAL-E2E-01`, CI `48374888367`, `final-02` |
| `F-13` | General Borrowing (`LOAN_TAKEN` / `GENERAL_LOAN`) & Repayment | S2 | `FR-15`, `BR-08`, `BR-09`, `AC-13-1`..`13-4` | **Historically Verified:** `WP-09` (`PR #65`, `8b01547`), `db-loan.test.ts`, `PEER-LIVE-03` (`467eb4c`) | **Verified (`v1.0.0-final`, `d728e61`):** `TEST-FINAL-E2E-01`, CI `48374888367`, `final-03` |
| `F-14` | Favorite & Duplicate Transactions | S2 | `FR-16`, `FR-17`, `AC-14-1`..`14-3` | **Historically Verified:** `WP-10` (`PR #63`, `b7b9f16`), `db-favorite-search.test.ts` (`467eb4c`) | **Verified (`v1.0.0-final`, `d728e61`):** `PEER-LIVE-04`, `TEST-FINAL-E2E-01`, CI `48374888367`, `final-02` |
| `F-15` | Multi-Criteria Search & Filtering | S2 | `FR-18`, `AC-15-1`..`15-3` | **Historically Verified:** `WP-10` (`PR #63`, `b7b9f16`), `db-favorite-search.test.ts` (`467eb4c`) | **Verified (`v1.0.0-final`, `d728e61`):** `PEER-LIVE-05`, `TEST-FINAL-E2E-01`, CI `48374888367`, `final-02` |
| `F-16` | Atomic Transaction Corrections | S2 | `FR-19`, `BR-06`, `AC-16-1`..`16-4` | **Historically Verified:** `WP-11` (`PR #64`, `f3cd70b`), `db-corrections-admin.test.ts` (`467eb4c`) | **Verified (`v1.0.0-final`, `d728e61`):** `PEER-LIVE-06`, `TEST-FINAL-E2E-01`, CI `48374888367`, `final-03` |
| `F-17` | Category Spending Breakdown Reports | S3 | `FR-20`, `BR-08`, `AC-17-1`..`17-3` | **Historically Verified:** `WP-12` (`PR #66`, `5c687a6`), `db-reports-audit-archive.test.ts` (`467eb4c`) | **Verified (`v1.0.0-final`, `d728e61`):** `PEER-LIVE-07`, `TEST-FINAL-E2E-01`, CI `48374888367`, `final-01` |
| `F-18` | Immutable Audit History & Zero-Balance Account Archival | S3 | `FR-21`, `AC-18-1`..`18-3` | **Historically Verified:** `WP-12` (`PR #66`, `5c687a6`), `db-reports-audit-archive.test.ts` (`467eb4c`) | **Verified (`v1.0.0-final`, `d728e61`):** `PEER-LIVE-08`, `TEST-FINAL-E2E-01`, CI `48374888367`, `final-03`, `final-05` |
| `F-19` | Admin User Directory & Account Governance | S2 | `FR-03`, `FR-04`, `BR-10`, `AC-19-1`..`19-4` | **Historically Verified:** `WP-11` (`PR #64`, `f3cd70b`), `db-corrections-admin.test.ts` (`467eb4c`) | **Verified (`v1.0.0-final`, `d728e61`):** `PEER-LIVE-09`, `TEST-FINAL-SEC-01`, CI `48374888367`, `final-07` |

> **Honest Non-Baseline / Pending NFR Disclosure:**
> * `NFR-DATA-02` (Automated Backup / PITR Proposal): **`INCOMPLETE`** (Proposal Pending Approval — never merged into `NFR-DATA-01`).
> * `NFR-PERF-01` & `NFR-USAB-01`: **`SKIPPED`** (Non-baseline draft header labels never specified as measurable targets in `docs/srs.md`, explicitly marked `SKIPPED` per Final Delivery rubric).

### 1.2 Selected Final Program Demonstrations (`v1.0.0-final`, `d728e61`)
Live screenshots and API probes captured on the deployed Cloud Run release (`https://whatsss-sipqw4logq-as.a.run.app`, `commitSha: d728e61c37a310ee50a9e474f8ba9418d1a17341`):

1. **Persistence After Cloud Run Redeployment (`NFR-DATA-01`):** After promoting `084050b` → `d728e61` via [Deploy demo `48374888284`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/48374888284), `user_demo`'s Cloud SQL state persisted identically (`Checking Bank` `68,400.00 THB`, `Credit Card Debt` `6,400.00 THB`, `Total Income` `65,000.00 THB`, `Total Expenses` `12,600.00 THB`, and `UAT Apichaya Corrected` ledger entries) — see [`docs/final-delivery/evidence/final-01-persistence-dashboard.jpg`](./evidence/final-01-persistence-dashboard.jpg).
2. **Cross-Sprint Workflow (`F-14`..`F-18`):** Transaction search/favorites filtering (`final-02-transactions-search.jpg`) and immutable `CORRECTED` audit snapshot comparison (`final-03-audit-history-modal.jpg`).
3. **Meaningful Domain Rule Rejections (`BR-07 v1.1` & `F-18`):** Entering `200` THB against `Credit Card Debt` (`฿6,000.00`, minimum required repayment `฿600.00` = `max(500.00, 10%)`) triggers UI warning `Below minimum repayment (฿600.00)` AND live Backend API `POST /api/transactions/repayment` returns `HTTP 422 Unprocessable Content` with `"code": "MIN_REPAYMENT_NOT_MET"` in DevTools Network/Response & Console (`final-04-rule-rejection-repayment.jpg`); attempting to archive `Checking Bank` (`68,400.00 THB`) returns `Cannot archive an account with a non-zero balance (68400.00).` (`final-05-archive-nonzero-error.jpg`).
4. **Backend API Access & Role Isolation (`NFR-SEC-02`, `BR-01`, `BR-10`, `F-19`):**
   - Unauthenticated `GET /api/accounts` returns `HTTP 401 Unauthorized` (`2026-12-09T18:52:12Z`).
   - `ADMIN` navigating to `/dashboard` is redirected to `/access-denied` (`Access Forbidden (403)` — `Security Policy (BR-10)`) AND live Backend API `GET /api/accounts` returns `HTTP 403 Forbidden` with `"code": "ADMIN_FINANCIAL_ACCESS_FORBIDDEN"` (`"Admins cannot access financial endpoints"`) in DevTools Network/Response & Console (`final-06-admin-403-br10.jpg`).
   - `ADMIN` on `/admin/users` (`F-19`) executing `fetch('/api/accounts')` receives `HTTP 403 Forbidden` (`{success: false, error: ...}`, `final-07-admin-directory-and-api-403.png`).

---

## 2. Part B — Engineering Process & Team Evidence (15 Points)

### 2.1 Three-Sprint Release & History Table

| Milestone / Release | Date | Branch / PR Chain | Tag / Main Commit | Status & Key Engineering Outcome |
|---|---|---|---:|---|
| **Deliverable 1 Baseline** | 2026-11-06 | `docs/sprint-1-baseline` → `sprint-1` ([PR #1](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/1)) | `bd81ca6` | **Historical:** Frozen SRS, Feature Inventory (`F-01`..`F-19`), System SDS, Sprint 1 Contracts & STS before code. |
| **Sprint 1 Release** | 2026-11-10 | `WP-01`..`WP-06` ([PR #8](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/8)–[#13](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/13)) → `main` ([PR #14](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/14)) | `v0.1.0-sprint1` (`f84e7b1`) | **Historical:** Working vertical slice (`F-01`..`F-09`) with auth, RBAC, PostgreSQL persistence, and automated tests. |
| **Lab 5 Cloud & CI/CD** | 2026-11-13 – 2026-11-14 | [PR #24](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/24)–[#28](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/28), [#30](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/30)–[#36](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/36) → `main` | `ba2f9dd` | **Historical:** Single-container Dockerfile, `docker-compose.yml` (C-03), GitHub Actions CI (`ci.yml`) & Cloud Run CD (`deploy.yml`), persistence C-05/C-06. |
| **Lab 6 Independent UAT & Fix** | 2026-11-21 – 2026-11-22 | [PR #39](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/39)–[#46](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/46) → `main` ([PR #44](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/44)) | `098c28f` / `69e6ac5` | **Historical:** Partner UAT (`SingSlot`), TDD Red/Green fix for `DEF-OUT-01` (case-insensitive `roleGuard` URL path), retest sign-off. |
| **Lab 7 Maintenance (`BR-07 v1.1`)** | 2026-11-25 – 2026-11-26 | Contract [PR #51](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/51) → Backend [PR #52](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/52) → UI [PR #53](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/53) → `main` ([PR #54](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/54)) | `9054b45` | **Historical:** Contract-first change to `F-07`/`BR-07 v1.1` with RED/GREEN TDD (`1bf411d` → `aab601d`) and Cloud Run redeploy. |
| **Deliverable 2 (`WP-07`..`WP-12`)** | 2026-11-26 – 2026-11-28 | Contracts [PR #61](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/61) → Features [PR #62](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/62)–[#66](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/66) → `main` ([PR #67](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/67), [#68](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/68)) | `v0.2.0-sprint2-rc` (`467eb4c` / `69c0086`) | **Historical Release:** Sprint 2 & 3 feature implementation (`F-10`..`F-19`), `548/548` backend + `104/104` frontend tests, Cloud Run Deploy #13 (`whatsss-00030-k42`). |
| **Final Delivery (`WP-13` & `WP-14`)** | 2026-12-05 – 2026-12-10 | `WP-13` ([PR #71](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/71) `58564ee`) → `WP-14` ([PR #72](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/72) `5b2406b`) → `main` ([PR #73](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/73) `084050b`) → UI Modernization ([PR #74](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/74) `d728e61`, [PR #75](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/75) `fa6ae1f`) → Final Evidence ([PR #76](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/76) `a92d0d2`) | `v1.0.0-final` (`d728e61`) | **Deployed, Probed & Packaged:** `v1.0.0-final` deployed to Cloud Run (`48374888284`), CI `48374888367` passed, probes & `final-01..07` merged (`PR #76` `a92d0d2`), Part E Demo Video published ([`https://youtu.be/_MqhsUXUfHI`](https://youtu.be/_MqhsUXUfHI), `03:15`), and self-contained Final PDF compiled (`cpe334-final-project-delivery.pdf`). |

---

### 2.2 Selected Issue/PR Chain #1 — Sprint 2 (`Issue #57` / `PR #65`, `WP-09`)

* **Scope:** Peer Lending (`F-12`) and General Borrowing (`F-13`) with `LOAN_TAKEN` subtype separation (`CREDIT_CARD` vs `GENERAL_LOAN`)
* **Contracts Before Code:** [Issue #57](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/57) opened `2026-11-26T11:20:00Z`; contracts, schema SDS, and STS were merged first in [PR #61](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/61) (`d42b720`, `2026-11-26`) before implementation began.
* **Branch & Roles:** `feat/sprint2-loans-given-and-taken` → `staging-lab5` | [PR #65](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/65) opened `2026-11-27T10:36:16Z` | **Author:** `@Apichaya251400` | **Reviewer:** `@Pilaiwan3492`
* **Timeline & Commits (`2026-11-26` – `2026-11-28`):**
  1. `434df5c` (`2026-11-27T10:19:20Z`): Implemented `F-12` (`POST /api/transactions/loan-given`, `loan-recovery`) and `F-13` (`POST /api/transactions/loan-borrowing`, `loan-repayment`) with subtype separation and Live PG16 tests; verified by [Main CI `45983493270`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/45983493270) and [C-01 `45983509673`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/45983509673) (`completed / success`).
  2. `c264610` (`2026-11-27T11:03:56Z`): Added Live PG16 negative/boundary/regression tests for `F-12`/`F-13` and aligned `v2.2-wp09` doc statuses; verified by [Main CI `45987803194`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/45987803194) and [C-01 `45987812300`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/45987812300) (`completed / success`).
  3. `795ef8884665d65b08c31a4280471120b89ccccf` (`795ef88`, `2026-11-27T11:25:36Z`): Added Live PG16 tests verifying archived `CASH` account rejection across all 4 loan endpoints; verified by [Main CI `45990625475`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/45990625475) and [C-01 `45990634043`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/45990634043) (`completed / success`).
  4. **Substantive Review (`2026-11-27T11:44:36Z` — `CHANGES_REQUESTED` `PRR_kwDOVlVi_s8AAAABatnOGw` by `@Pilaiwan3492`):** Confirmed code and archived-account test coverage, and requested synchronizing the SHA and CI run references in `docs/traceability.md` and `docs/sprints/sprint-2/test-specification.md` to verified commit `795ef88`.
  5. `bb8c917c28c09d97e6da9624851c5916410fdf23` (`bb8c917`, `2026-11-27T11:49:38Z`, documentation-sync): Addressed review feedback, anchoring docs to `795ef88` (`45990625475` / `45990634043`); verified on `bb8c917` itself by [Main CI `45994329749`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/45994329749) and [C-01 `45994338126`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/45994338126) (`completed / success`).
  6. **Approval, Staging Merge & Issue Closure (`2026-11-27T12:06:33Z` → `12:09:29Z`):** Approved by `@Pilaiwan3492` (`PRR_kwDOVlVi_s8AAAABat2C5w` at `12:06:33Z`), merged into `staging-lab5` (`8b01547` at `12:06:47Z`), and Issue `#57` closed (`12:09:29Z`).
* **Main Release:** Promoted to `main` on `2026-11-28` via [PR #67](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/67) (`467eb4c`, merged `2026-11-28T13:53:12Z`, tag `v0.2.0-sprint2-rc`) and deployed to Cloud Run ([Deploy demo #13 `46151836654`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/46151836654), `whatsss-00030-k42`); carried forward into `v1.0.0-final` (`d728e61`).
* **TDD (Red/Green) Evidence Status (`PR #65`):** **NOT MET — No standalone Red/Green TDD commit or failing RED CI run exists in Git/CI history.** Implementation and test suites (`TEST-LOAN-GIVEN-01..05` and `TEST-LOAN-TAKEN-01..05` across `server/tests/integration/loan.test.ts`, `server/tests/integration/db-loan.test.ts`, and `client/src/components/LoanForm.test.tsx`) were committed together starting in `434df5c`, and all 4 PR `#65` commits passed CI on their first push (`45983493270`, `45987803194`, `45990625475`, `45994329749`) with no separate failing RED commit or RED CI run recorded. *(Full-repo TDD compliance audit across Sprints 1–3 & Labs 6–7 is documented in §2.4.)*

---

### 2.3 Selected Issue/PR Chain #2 — Sprint 3 (`Issue #60` / `PR #66`, `WP-12`)

* **Scope:** Category Spending Reports (`F-17`) and Immutable Audit History & Zero-Balance Account Archival (`F-18`)
* **Contracts Before Code:** [Issue #60](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/60) opened `2026-11-26T11:23:53Z`; contracts were established in [PR #61](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/61) (`d42b720`, `docs/sprints/sprint-3/feature-contracts.md`, `2026-11-26`) before implementation.
* **Branch & Roles:** `feat/sprint3-reports-audit-archival` → `staging-lab5` | [PR #66](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/66) opened `2026-11-27T17:58:45Z` | **Author:** `@Pilaiwan3492` | **Reviewer:** `@Apichaya251400`
* **Timeline & Commits (`2026-11-26` – `2026-11-28`):**
  1. `a40010d` (`2026-11-27T17:58:39Z`), `c0f3e74` (`18:20:37Z`), `43020e1` (`18:23:31Z`): Initial combined implementation + tests (`F-17` `GET /api/reports/categories`, `F-18` `GET /api/transactions/:id/audit-history` & `PATCH /api/accounts/:id/archive`); initial CI runs failed (`46045947966`, `46048758345`, `46049120822`) due to Live PG16 fixture/cleanup issues, which were resolved in `0c12e9b` (`18:27:12Z`, verified by [Main CI `46049587827`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/46049587827) and [C-01 `46049595175`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/46049595175) `completed / success`).
  2. `07d8734` (`2026-11-27T18:58:53Z`, CI `46053390990`) & `f3df5d0` (`2026-11-28T02:39:08Z`, CI `46099133426`): Added real `F-14` vs `F-16` concurrency coverage (`TEST-FAV-CORR-CONC-01`) and archived-account coverage on `loan-recovery` and `loan-repayment` (`TEST-AUDIT-03`).
  3. **Review-Fix Commits (`590b1ad` `2026-11-28T04:19:03Z`, `e23416a` `04:52:28Z`):** Resolved off-thread teammate review findings from `@Apichaya251400` (`BIGINT` string serialization, UI race/error handling, immutable snapshot allocations, rounding tests, and clearing stale category report state on failed date-filter requests with `TEST-UI-REP-CAT-04` committed in `e23416a` / documented in `55fe673` `05:01:52Z`). Final implementation commit `e23416a9fd3f3d8326e6e60799fb2bed9e3c5c2f` verified by [Main CI `46109538015`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/46109538015) and [C-01 `46109542107`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/46109542107) (`completed / success`). *(Note: `@Apichaya251400` submitted `0` GitHub inline PR comments prior to formal approval.)*
  4. `de71fd0c62bb9e465cade68649fd16592e2362a0` (`de71fd0`, `2026-11-28T13:21:51Z`, documentation-sync): Synchronized all 5 modified documentation artifacts (`docs/features.md`, `docs/sprints/sprint-2/test-specification.md`, `docs/srs.md`, `docs/system-sds.md`, `docs/traceability.md`) to verified implementation SHA `e23416a`; verified on `de71fd0` itself by [Main CI `46149252463`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/46149252463) and [C-01 `46149256209`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/46149256209) (`completed / success`).
  5. **Approval & Staging Integration (`2026-11-28T13:38:40Z` → `13:39:51Z`):** Approved by `@Apichaya251400` (`PRR_kwDOVlVi_s8AAAABa3k28Q`) and merged into `staging-lab5` (`5c687a6`).
* **Main Release & Issue Closure:** Promoted to `main` via [PR #67](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/67) (opened `2026-11-28T13:45:12Z`, merged `467eb4c` at `13:53:12Z`, tag `v0.2.0-sprint2-rc`) and deployed to Cloud Run ([Deploy demo #13 `46151836654`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/46151836654)); Issue `#60` closed `2026-11-28T19:14:35Z` after Deliverable 2 Part E release evidence; carried forward into `v1.0.0-final` (`d728e61`).
* **TDD (Red/Green) Evidence Status (`PR #66`):** **NOT MET — No standalone Red/Green TDD commit or failing RED CI run exists in Git/CI history.** Initial feature implementation and tests (`TEST-REP-CAT-01..04`, `TEST-AUDIT-01..06` in `a40010d`) as well as review-fix changes (`590b1ad`, and `e23416a` adding `TEST-UI-REP-CAT-04` alongside the fix) were committed together rather than in separate Red-before-Green commits. Early CI failures (`46045947966`, `46048758345`, `46049120822`) were Live PG16 fixture/cleanup errors fixed in `0c12e9b`, not intentional pre-implementation RED TDD runs. *(Full-repo TDD compliance audit across Sprints 1–3 & Labs 6–7 is documented in §2.4.)*

---

### 2.4 Meaningful TDD (Red/Green) Evidence Summary & Compliance Disclosure

> **Part B TDD Evidence Verdict:** **`NOT MET (Strict Two-Sprint Chain Red/Green Criterion) / PARTIALLY MET (Historical Sprint 1 & Lab 6/7 Rule/Defect TDD Only)`**  
> A full repository audit across Sprint 1 ([PR #8](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/8)–[#13](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/13)), Lab 6 ([PR #43](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/43)), Lab 7 ([PR #52](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/52)–[#53](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/53)), Sprint 2 ([PR #62](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/62)–[#65](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/65)), and Sprint 3 ([PR #66](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/66), [#71](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/71)) confirms that **zero Sprint 2 and zero Sprint 3 PRs** contain separate pre-implementation RED commits or failing RED TDD CI runs, while Lab 6 and Lab 7 are post-Sprint 1 defect/maintenance cycles on Sprint 1 features (not Sprint 2/3 feature sprints). Accordingly, two distinct Sprint chains satisfying complete Red/Green TDD cannot be claimed without mislabeling Lab 7 or fabricating history retroactively; all verifiable historical Red/Green evidence and gaps are recorded below.

| Scope / Milestone | Branch / PR | RED Verification (Pre-Change / Defective State) | GREEN Implementation & Passing Verification | Compliance Status & Verified Release |
|---|---|---|---|---|
| **Sprint 1 (`WP-05` `F-07`):** Credit Card Debt Repayment (`Issue #6`) | [PR #12](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/12) (`feat/credit-card-repayment`) | **Test-first commit (`f0f7878`):** `repayment.test.ts` + `db-repayment.test.ts` (`866` lines) committed prior to `repayment.service.ts` and logged as RED in `docs/sprints/sprint-1/evidence-index.md`. *(Caveat: `f0f7878` & `558b307` were pushed together, so no standalone RED GitHub Actions CI run exists on `f0f7878`; similar commit-order splits exist in [PR #11](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/11) `c7257b0`→`973067f` and [PR #13](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/13) `bca82b1`→`6676a05`.)* | **GREEN commit (`558b307`):** Implemented `repayment.service.ts`; substantive review `PRR_kwDOVlVi_s8AAAABWoJujQ` → row-lock fixes (`902f7f1`, `c25d818`; [CI `42391993619`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/42391993619) / [`42391998784`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/42391998784)) → `APPROVED` (`PRR_kwDOVlVi_s8AAAABWogTzw`), merged `f9d4ad8`. | **Commit-Order Split Only (No Standalone RED CI Run)** — `v0.1.0-sprint1` ([PR #14](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/14), `f84e7b1`) |
| **Lab 6 (`DEF-OUT-01` — Post-S1 Defect):** Case-sensitive URL path bypass in `server/src/middlewares/roleGuard.ts` (`Issue #37`) | [PR #43](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/43) | **Defective baseline:** `d5202f8` (`roleGuard.ts` without `.toLowerCase()`). File-scoped checkout of `roleGuard.ts` from `d5202f8` failed `server/tests/unit/roleGuard.test.ts` (`DEF-OUT-01 Regression`, `1 failed \| 3 passed`; screenshot `EVD-PARTD-01` in `docs/labs/lab-06/defect-resolution.md`). | **Combined test + fix commit:** `2468087` (`fix(lab-06): resolve DEF-OUT-01 case-insensitive roleGuard bypass with RED-GREEN regression tests (#37)`), restoring `roleGuard.ts` at `2468087` (`4/4` unit + `access.test.ts` HTTP integration; `EVD-PARTD-02`); merged in `4d7fc34`. | **Verified Defect RED/GREEN (Not Sprint 2/3)** — `098c28f` ([PR #44](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/44), Lab 6 `main` deploy) |
| **Lab 7 (`BR-07 v1.1` — Post-S1 Rule Change):** Min `500.00 THB` or `10%` floor, `< 500` full settlement, zero-debt guard, `100.00 THB` cash reserve (`Issues #48`, `#49`) | [PR #52](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/52) (BE) & [PR #53](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/53) (FE) | **BE RED commit:** `1bf411d` (`TEST-REPAY-07..16`, pushed with `aab601d` — no standalone RED CI run).<br>**FE RED commit:** `493aa18` (`TEST-UI-REPAY-12..17`) + raw committed RED logs in `docs/labs/lab-07/evidence/lab7-client-red-7700cba.txt` (`5 failed \| 12 passed (17)` & `13 failed \| 13 passed (26)`). | **BE GREEN:** `aab601d` ([CI `45654658696`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/45654658696) / [`45654999001`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/45654999001)) → `5bc3183` ([CI `45688311687`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/45688311687) / [`45688323092`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/45688323092)) → merged `7700cba`.<br>**FE GREEN:** `8079573` ([CI `45693647918`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/45693647918) / [`45693664254`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/45693664254)) + `docs/labs/lab-07/evidence/lab7-client-green.txt` (`26 passed \| 0 failed`) → merged `31597de`. | **Verified Rule-Change RED/GREEN (Sprint 1 Maintenance, Not Sprint 2/3)** — `9054b45` ([PR #54](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/54), Lab 7 `main` deploy) |
| **Sprint 2 (`WP-08`..`WP-11`):** `F-10`..`F-16`, `F-19` | [PR #62](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/62)–[#65](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/65) | **None recorded:** All 4 PRs committed implementation and tests together in initial feature commits (`aaf3a0f`, `8b088fc`, `4e393c5`, `434df5c`); no separate RED commit or RED CI run exists. | Passing implementation & review-hardening commits verified on `staging-lab5` and promoted in `v0.2.0-sprint2-rc` (`467eb4c`). | **`NOT MET`** *(honest disclosure; §2.2 `PR #65`)* |
| **Sprint 3 (`WP-12`..`WP-13`):** `F-17`, `F-18` & Final Verification | [PR #66](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/66), [#71](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/71) | **None recorded:** `PR #66` combined implementation + tests in `a40010d` (early CI failures were Live PG16 fixture/cleanup errors fixed in `0c12e9b`, not RED TDD); `PR #71` is verification/test-only. | Passing implementation (`e23416a`) & verification (`968d41f`) verified on `staging-lab5` and `v1.0.0-final` (`d728e61`). | **`NOT MET`** *(honest disclosure; §2.3 `PR #66`)* |

### 2.5 Team Contributions & AI-Use Declaration
* Full dual-student contribution and reciprocal review log: [`docs/contribution-log.md`](../contribution-log.md) *(embedded directly in the compiled self-contained Final PDF at **pp. 16–19**)*.
* Full AI-use declaration and human oversight record: [`docs/ai-use-declaration.md`](../ai-use-declaration.md) *(embedded directly in the compiled self-contained Final PDF at **pp. 20–21**; formal teammate confirmation provided by `@Apichaya251400` on PR #72 at `2026-12-04T19:48:05Z`, PR #72 merged `5b2406b`, PR #76 merged `a92d0d2`)*.

---

## 3. Part C — Final Requirements & Verification Traceability (20 Points)

### 3.1 Baseline Requirements Coverage Summary (`FR-01`..`FR-21`, `BR-01`..`BR-10`, `NFR-*`)

| Requirement ID | Requirement Summary | Linked Feature(s) | Sprint | Historical (`v0.2.0-sprint2-rc`) & Pre-Final (`PR #71`) Evidence | Final Status (`v1.0.0-final`) |
|---|---|---|:---:|---|---|
| `FR-01` | HttpOnly JWT authentication & session lifecycle | `F-01` | S1 | `auth.test.ts`, `db-password.test.ts` (`TEST-AUTH-04-LOG` on `PR #71` `968d41f`) | **Verified (`v1.0.0-final`, `d728e61`)** |
| `FR-02` | RBAC (`USER` vs `ADMIN`) & tenant isolation | `F-02` | S1 | `roleGuard.test.ts`, `access.test.ts`, `TEST-FINAL-SEC-01` (`PR #71`) | **Verified (`v1.0.0-final`, `d728e61`)** |
| `FR-03`..`FR-04` | Admin non-financial user directory & governance | `F-19` | S2 | `corrections-admin.test.ts`, `db-corrections-admin.test.ts`, `PEER-LIVE-09` | **Verified (`v1.0.0-final`, `d728e61`)** |
| `FR-05`..`FR-06` | Five account types & locked opening balance | `F-03` | S1 | `db-account.test.ts`, `TEST-FINAL-E2E-01` (`PR #71`) | **Verified (`v1.0.0-final`, `d728e61`)** |
| `FR-07` | Income transaction recording | `F-04` | S1 | `db-income.test.ts`, `TEST-FINAL-E2E-01` (`PR #71`) | **Verified (`v1.0.0-final`, `d728e61`)** |
| `FR-08` | Credit card purchase & multi-line split allocations | `F-05`, `F-06` | S1 | `db-expense.test.ts`, `splitAllocation.test.ts`, `TEST-FINAL-E2E-01` | **Verified (`v1.0.0-final`, `d728e61`)** |
| `FR-09` | Credit card debt repayment (`BR-07 v1.1`) | `F-07` | S1+L7 | `db-repayment.test.ts` (`LIVE-01..09`), `PEER-LIVE-01`, `TEST-FINAL-E2E-01` | **Verified (`v1.0.0-final`, `d728e61`)** |
| `FR-10`..`FR-11` | Financial summaries & transaction history | `F-08`, `F-09` | S1 | `balance.test.ts`, `golden-journey.test.ts`, `DEMO-LIVE-01` | **Verified (`v1.0.0-final`, `d728e61`)** |
| `FR-12`..`FR-13` | Custom account CRUD & internal cash transfer | `F-10`, `F-11` | S2 | `db-account.test.ts`, `db-transfer.test.ts`, `PEER-LIVE-02` | **Verified (`v1.0.0-final`, `d728e61`)** |
| `FR-14`..`FR-15` | Peer lending (`LOAN_GIVEN`) & general loans (`GENERAL_LOAN`) | `F-12`, `F-13` | S2 | `db-loan.test.ts`, `PEER-LIVE-03`, `TEST-FINAL-E2E-01` | **Verified (`v1.0.0-final`, `d728e61`)** |
| `FR-16` | Favorite Transaction Management (`F-14`) | `F-14` | S2 | `favorite-search.test.ts`, `db-favorite-search.test.ts`, `PEER-LIVE-04`, `TEST-FINAL-E2E-01` (`PR #71` / `58564ee`) | **Verified (`v1.0.0-final`, `d728e61`)** |
| `FR-17` | Transaction Duplication (`F-14`) | `F-14` | S2 | `favorite-search.test.ts`, `db-favorite-search.test.ts`, `PEER-LIVE-04`, `TEST-FINAL-E2E-01` (`PR #71` / `58564ee`) | **Verified (`v1.0.0-final`, `d728e61`)** |
| `FR-18` | Transaction Search & Filtering (`F-15`) | `F-15` | S2 | `favorite-search.test.ts`, `db-favorite-search.test.ts`, `PEER-LIVE-05`, `TEST-FINAL-E2E-01` (`PR #71` / `58564ee`) | **Verified (`v1.0.0-final`, `d728e61`)** |
| `FR-19` | Transaction Corrections (`F-16`) | `F-16` | S2 | `corrections-admin.test.ts`, `db-corrections-admin.test.ts`, `PEER-LIVE-06`, `TEST-FINAL-E2E-01` (`PR #71` / `58564ee`) | **Verified (`v1.0.0-final`, `d728e61`)** |
| `FR-20` | Category Spending Reports (`F-17`) | `F-17` | S3 | `reports-categories.test.ts`, `db-reports-audit-archive.test.ts`, `PEER-LIVE-07`, `TEST-FINAL-E2E-01` (`PR #71` / `58564ee`) | **Verified (`v1.0.0-final`, `d728e61`)** |
| `FR-21` | Audited Correction History & Archival (`F-18`) | `F-18` | S3 | `audit-history.test.ts`, `account-archive.test.ts`, `archived-guards.test.ts`, `db-reports-audit-archive.test.ts`, `PEER-LIVE-08`, `TEST-FINAL-E2E-01` (`PR #71` / `58564ee`) | **Verified (`v1.0.0-final`, `d728e61`)** |
| `BR-01`..`BR-10` | Tenancy (`BR-01`), Opening/Transfer exclusion (`BR-02`, `BR-08`), Balance/Split (`BR-03`..`06`), Repayment (`BR-07 v1.1`), Ledger (`BR-09`), Admin barrier (`BR-10`) | `F-01`..`F-19` | S1–S3 | `roleGuard.test.ts` (`DEF-OUT-01`), `db-repayment.test.ts`, `TEST-FINAL-E2E-01`, `TEST-FINAL-SEC-01` (`PR #71`) | **Verified (`v1.0.0-final`, `d728e61`)** |
| `NFR-SEC-01` | Bcrypt hashing (`cost >= 10`) & zero plaintext passwords in logs/responses | `F-01`, `F-19` | S1–S3 | `db-password.test.ts` (`TEST-AUTH-04-LOG` on `PR #71` `968d41f`), `TEST-FINAL-SEC-01` | **Verified (`v1.0.0-final`, `d728e61`)** |
| `NFR-SEC-02` | Backend auth, RBAC, tenancy (`401`/`403`/`404`) & CSRF origin guard | `F-01`, `F-02` | S1–S3 | `csrf.test.ts`, `cors.test.ts`, `TEST-FINAL-SEC-01` (`53` checks on `PR #71`) | **Verified (`v1.0.0-final`, `d728e61`)** |
| `NFR-DATA-01` | Durable relational storage surviving backend server restarts | All | S1–S3 | `persistence.test.ts` (`TEST-PERSIST-01`); Cloud Run `v1.0.0-final` post-redeploy check (`final-01`) | **Verified (`v1.0.0-final`, `d728e61`)** |
| `NFR-DATA-02` | Automated scheduled DB backup & PITR drill proposal | — | Future | Proposal Pending Approval (`LIM-01`); never merged into `NFR-DATA-01` | **`INCOMPLETE`** |
| `NFR-PERF-01`, `NFR-USAB-01` | Draft header labels never specified as SRS measurable targets | — | — | Not baseline requirements in `docs/srs.md` | **`SKIPPED`** |

### 3.2 Embedded Engineering Appendices (Compiled Self-Contained Final PDF)

> **Status:** Compiled Self-Contained Final PDF (`Ready for Submission`)  
> **File:** `docs/final-delivery/cpe334-final-project-delivery.pdf` (**`178 pages`**)  
> **Appendices A–E:** Included (full synchronized source documents embedded at **pp. 31–178**)  
> **Part E Demonstration Video:** Included (**p. 30**; [`https://youtu.be/_MqhsUXUfHI`](https://youtu.be/_MqhsUXUfHI), `03:15`)

* **Appendix A (pp. 31–38):** Complete Final SRS (`docs/srs.md` — synchronized through `v1.0.0-final` `d728e61` & `PR #76` `a92d0d2`)
* **Appendix B (pp. 39–46):** Complete Feature Inventory (`docs/features.md` — synchronized through `v1.0.0-final` `d728e61` & `PR #76` `a92d0d2`)
* **Appendix C (pp. 47–62):** System-Level SDS (`docs/system-sds.md` — synchronized through `v1.0.0-final` `d728e61` & `PR #76` `a92d0d2`)
* **Appendix D (pp. 63–147):** Sprint 1–3 Feature Contracts, Authoritative Software Test Specifications & Final UAT Record:
  * **D.1 (pp. 63–71) & D.2 (pp. 72–85):** [`docs/sprints/sprint-1/feature-contracts.md`](../sprints/sprint-1/feature-contracts.md) & [`docs/sprints/sprint-1/test-specification.md`](../sprints/sprint-1/test-specification.md) *(Sprint 1 + Lab 7 STS)*
  * **D.3 (pp. 86–99) & D.4 (pp. 100–123):** [`docs/sprints/sprint-2/feature-contracts.md`](../sprints/sprint-2/feature-contracts.md) & [`docs/sprints/sprint-2/test-specification.md`](../sprints/sprint-2/test-specification.md) *(Authoritative Sprint 2 & Sprint 3 STS for `F-10`..`F-19`, owned by `WP-12`/`WP-13`, updated through `v1.0.0-final`)*
  * **D.5 (pp. 124–131) & D.6 (pp. 132–147):** [`docs/sprints/sprint-3/feature-contracts.md`](../sprints/sprint-3/feature-contracts.md) & [`docs/sprints/sprint-3/final-uat-and-retest.md`](../sprints/sprint-3/final-uat-and-retest.md) *(incl. 6 External UAT Re-Test Live Evidence Plates `Figure UAT-1..6`)*
* **Appendix E (pp. 148–178):** Final Requirement-to-Verification Traceability Matrix (`docs/traceability.md` — synchronized through `v1.0.0-final` `d728e61` & `PR #76` `a92d0d2`)

---

## 4. Part D — Final QA & Product Definition of Done (20 Points)

### 4.1 Automated Build, Test & CI Verification (`v1.0.0-final`, `d728e61`)

> **Evidence Attribution:** The table below preserves exact commit-to-CI attribution across **historical (`v0.2.0-sprint2-rc`)**, **`WP-13` (`PR #71`)**, **UI Modernization (`c781ebf`)**, and **Final Release (`v1.0.0-final`, `d728e61`)**.

| Scope / Milestone | Commit SHA / Branch | GitHub Actions CI Run(s) | Verified Counts & Scope | Classification |
|---|---|---|---|---|
| **Historical Release (`v0.2.0-sprint2-rc`)** | `467eb4c8a7155c822fbaab8e1b4a52f9d5ae3ade` (`main`) | [Main CI #315 (`46151836583`)](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/46151836583) | `548/548` backend (incl. Live PG16), `104/104` frontend, `0` failed, `0` skipped; Docker & C-03 passed | **Historical Baseline** (`v0.2.0-sprint2-rc`) |
| **`WP-13` Implementation Commit (`PR #71`)** | `968d41fa96b56a0b5f25e2fca611a1c719cb6b2e` | [CI `47398069116`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/47398069116) & [C-01 `47398079542`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/47398079542) | **`551/551` backend (`43` files, `93` Live PG16 tests), `104/104` frontend (`10` files), `0` failed, `0` skipped**; Security matrix `53` checks (`51` HTTP + `2` privacy/hashing); Password-log integration (`db-password.test.ts`): `4/4` | **Pre-Final Implementation** (`PR #71`) |
| **`PR #71` Merge Commit (`staging-lab5`)** | `58564eebca1ac13d2a7bb75c88747daaca670524` (`staging-lab5`) | [CI `47407624787`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/47407624787) | All 5 `Continuous Integration (CI)` jobs `completed / success` | **Staging Integration** (`staging-lab5`) |
| **UI Modernization (`PR #74` HEAD)** | `c781ebf069e00f21bc2d12d3c4a4a087ae21482a` (`ui/modern-fintech-sidebar`) | [C-01 `48373936926`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/48373936926) + local `client` check | Local `cd client && npm run build` (`114` modules) & `npm test` (**`10/10` files, `104/104` frontend tests**, `0` failed, `0` skipped); C-01 Docker build passed | **UI Modernization Gate** (`PR #74`) |
| **Final Release (`v1.0.0-final`)** | `d728e61c37a310ee50a9e474f8ba9418d1a17341` (`main`, tag `v1.0.0-final`) | [CI `48374888367`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/48374888367), [C-01 `48375312237`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/48375312237), [Deploy `48374888284`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/48374888284) | All 5 CI jobs (`Frontend Test & Build`, `Backend Test & Build`, `Docker Container Build & Probe`, `Secret & Credential Leak Scan`, `Check C-03 Clean Clone Build & Run Verification`), C-01 `test-and-docker`, and `Deploy to Cloud Run` **`completed / success`** | **Final Release (`v1.0.0-final`)** |

### 4.2 Two Selected Automated Test Excerpts (`WP-13` Suite — Executed on `v1.0.0-final`)

> **Source & Execution Distinction:** The verbatim test code excerpts below originate from `server/tests/e2e/final-release-journey.test.ts` authored in `WP-13` ([PR #71](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/71), implementation `968d41f` via [CI `47398069116`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/47398069116), merged `58564ee` via [CI `47407624787`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/47407624787)). On the final release commit `d728e61c37a310ee50a9e474f8ba9418d1a17341` (`v1.0.0-final`), the full backend, Live PG16, and E2E suites executed and passed in [Continuous Integration (CI) `48374888367`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/48374888367).

#### Excerpt 1 — Domain & Cross-Feature Rule (`TEST-FINAL-E2E-01`: `BR-06` Split Balance & `BR-07 v1.1` Minimum Repayment Floor `500.00 THB`)
*(Note: Tests `BR-06` split sum validation `422 ALLOCATION_SUM_MISMATCH` and `BR-07 v1.1` `MIN_REPAYMENT_FLOOR` `500.00 THB` rejection `422 MIN_REPAYMENT_NOT_MET`; `MIN_CASH_RESERVE` `100.00 THB` is verified in `db-repayment.test.ts`.)*
```ts
    // F-05 & F-06 Negative (BR-06): Unbalanced split rejected
    const badSplitRes = await request(app)
      .post('/api/transactions/expense')
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({
        primary_account_id: accounts.cc.id,
        total_amount: '3000.00',
        transaction_date: '2026-11-03',
        description: 'Unbalanced Split Attempt',
        allocations: [
          { target_account_id: accounts.dining.id, amount: '1000.00' },
          { target_account_id: accounts.grocery.id, amount: '1500.00' }
        ]
      });
    expect(badSplitRes.status).toBe(422);
    expect(badSplitRes.body.error.code).toBe('ALLOCATION_SUM_MISMATCH');

    // F-07 Negative (Lab 7 BR-07 v1.1): Partial repayment 200.00 < 500.00 minimum floor rejected
    const badRepayRes = await request(app)
      .post('/api/transactions/repayment')
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({
        from_account_id: accounts.checking.id,
        to_account_id: accounts.cc.id,
        amount: '200.00',
        transaction_date: '2026-11-04',
        description: 'Below Floor Attempt'
      });
    expect(badRepayRes.status).toBe(422);
    expect(badRepayRes.body.error.code).toBe('MIN_REPAYMENT_NOT_MET');
```

#### Excerpt 2 — Backend Access & Role Protection (`TEST-FINAL-SEC-01`: `BR-10` `ADMIN` Financial Privacy incl. `DEF-OUT-01` & `F-19` `USER` Guard)
```ts
    // 2. ADMIN FINANCIAL PRIVACY MATRIX (403 BR-10, incl. DEF-OUT-01 mixed-case)
    const adminForbiddenFinancialChecks: Array<{
      method: 'get' | 'post' | 'patch' | 'put';
      path: string;
      body?: object;
    }> = [
      { method: 'get', path: '/api/accounts' },
      { method: 'get', path: '/api/Accounts/' },
      { method: 'post', path: '/api/transactions/transfer', body: {} },
      { method: 'post', path: '/api/Transactions/loan-given', body: {} },
      { method: 'post', path: '/api/transactions/loan-recovery', body: {} },
      { method: 'post', path: '/api/transactions/loan-borrowing', body: {} },
      { method: 'post', path: '/api/transactions/loan-repayment', body: {} },
      { method: 'get', path: `/api/Transactions/${userBTxnId}/audit-history` },
      { method: 'get', path: '/api/Reports/categories' }
    ];

    for (const check of adminForbiddenFinancialChecks) {
      let req = request(app)[check.method](check.path).set('Origin', TRUSTED_ORIGIN).set('Cookie', admin.cookie);
      if (check.body !== undefined) {
        req = req.set('Content-Type', 'application/json').send(check.body);
      }
      const res = await req;
      expect(res.status, `Admin ${check.method.toUpperCase()} ${check.path}`).toBe(403);
      expect(res.body.error.code).toBe('ADMIN_FINANCIAL_ACCESS_FORBIDDEN');
    }

    // 3. STANDARD USER BARRED FROM ADMIN ENDPOINTS (403 ADMIN_ONLY_ENDPOINT)
    const userAdminGetRes = await request(app).get('/api/admin/users').set('Cookie', userA.cookie);
    expect(userAdminGetRes.status).toBe(403);
    expect(userAdminGetRes.body.error.code).toBe('ADMIN_ONLY_ENDPOINT');
```

#### Execution Output for Excerpts 1 & 2 (`WP-13` Baseline vs. `v1.0.0-final` Main CI)
* **Test File:** `server/tests/e2e/final-release-journey.test.ts` (`TEST-FINAL-E2E-01` & `TEST-FINAL-SEC-01`)
* **Implementation Commit & Verified Test Counts (`968d41f`, [CI `47398069116`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/47398069116); prior `12ca0a3` [CI `47379324565`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/47379324565)):**
  * `Backend Test & Build`: **`completed / success`** (`551/551` backend tests across `43` files incl. `93` Live PostgreSQL 16 tests, `0` failed, `0` skipped; `TEST-FINAL-E2E-01` & `TEST-FINAL-SEC-01` passed)
  * `Frontend Test & Build`: **`completed / success`** (`104/104` frontend tests across `10` files, `0` failed, `0` skipped)
  * `Secret & Credential Leak Scan`, `Docker Container Build & Probe`, `Check C-03 Clean Clone Build & Run Verification`: **`completed / success`**
* **Doc Sync & `staging-lab5` Merge Commit CI Status:** Doc sync `853665f` ([CI `47400902702`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/47400902702)) and `PR #71` merge commit `58564ee` on `staging-lab5` ([CI `47407624787`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/47407624787)) completed with all 5 CI jobs **`completed / success`**.
* **Final `v1.0.0-final` Execution Output (`d728e61`):** [Continuous Integration (CI) `48374888367`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/48374888367) completed on `main` (`d728e61c37a310ee50a9e474f8ba9418d1a17341`) with all 5 jobs (`Backend Test & Build`, `Frontend Test & Build`, `Docker Container Build & Probe`, `Secret & Credential Leak Scan`, `Check C-03 Clean Clone Build & Run Verification`) **`completed / success`**.

### 4.3 Independent UAT & Re-Test Summary (Strictly Separated by Authority)

| Authority Category | Tester(s) | Environment & Version | Scope & Result | Final `v1.0.0-final` Status |
|---|---|---|---|---|
| **External Partner UAT — Lab 6 Baseline (`[EXT-UAT]`)** | SingSlot Partner Team (`@lephirada`, `@Phenwatsa`) | Cloud Run `whatsss-00020-65k` (`ba2f9dd`) → Retest `098c28f` | `6/6` Sprint 1 cases (`UAT-S1-01`..`06`) passed after `DEF-OUT-01` retest sign-off ([Issue #38](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/38)). | Historical baseline |
| **External Partner UAT Re-Test on `v1.0.0-final` (`[EXT-UAT-FINAL]`)** | Penwatsa Saengyenpan (`67070503431`, `@Phenwatsa`) | Live Cloud Run **`v1.0.0-final`** (`d728e61`, revision **`whatsss-00040-djs`**, `2026-12-12`) | Sprint 1 (`9/9`: `F-01`..`F-09`) **PASS** + Sprint 2 (`8/8`: `F-10`..`F-16`, `F-19`) **PASS** = **`17/19` features PASS** with `6` live screenshots ([PR #76 Comment `7652645692`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/76#issuecomment-7652645692); full log & screenshots embedded in **Appendix D.6**). | **PASS on `v1.0.0-final` (`whatsss-00040-djs`)** |
| **Non-Author Live Cloud Run UAT (`[PEER-LIVE]`)** | `@Pilaiwan3492` on `@Apichaya251400`'s features (`PEER-LIVE-01`..`03`); `@Apichaya251400` on `@Pilaiwan3492`'s features (`PEER-LIVE-04`..`09`) | Live Cloud Run **`whatsss-00030-k42` (`467eb4c`, `v0.2.0-sprint2-rc`)** | `9/9` non-author live cases covering **100% of Sprint 2–3 (`F-07` FE + `F-10`..`F-19`, incl. Sprint 3 `F-17` & `F-18`)** + `BR-10` passed on `whatsss-00030-k42` (recorded in [`docs/sprints/sprint-3/final-uat-and-retest.md`](../sprints/sprint-3/final-uat-and-retest.md)). | **Historical RC (`whatsss-00030-k42`): PASS;** complemented by `[EXT-UAT-FINAL]` (`17/19` Sprint 1–2 on `v1.0.0-final` `whatsss-00040-djs`) and `[WP14-PROD]` live checks (`final-01..07`) |
| **Non-Author Peer PR Reviews (`[PEER-PR]`)** | Reciprocal teammate reviews on GitHub | GitHub PRs `#51`–`#53`, `#62`–`#66`, `#71`–`#76` | `PEER-PR-01`..`04` (`PASS`); `PEER-PR-05` (`PR #71` approved by `@Pilaiwan3492`, merged `58564ee` — `PASS`); `PR #72` (`@Apichaya251400` confirmed AI-Use Declaration, merged `5b2406b`); `PR #73` (`084050b`), `PR #74` (`d728e61`), `PR #75` (`fa6ae1f`), and `PR #76` (`a92d0d2`) merged. | **Verified & Merged** |
| **Automated Live PG16 Regression (`[AUTO-PG16]`)** | CI Runner (not Independent UAT) | GitHub Actions `whatsss_test` (`968d41f`, `58564ee`, `d728e61`) | Implementation `968d41f` (CI `47398069116`): `551/551` backend (`93` Live PG16) + `104/104` frontend; `main` `v1.0.0-final` `d728e61` (CI `48374888367`): all 5 CI jobs `completed / success`. | **Verified on `v1.0.0-final` (`d728e61`)** |

### 4.4 Final Defect Status, Known Limitations & Technical Debt Register

#### A. Defect Register (Historical Resolution vs. Final-Release Re-Verification)

| Defect ID | Severity | Affected Feature / Behavior | Root Cause & Historical Fix | Historical Fix Version | Final `v1.0.0-final` Re-Verification |
|---|:---:|---|---|---|---|
| `DEF-OUT-01` | **High (Security)** | `F-02` / `BR-10`: Case-sensitive URL path matching in `roleGuard.ts` allowed mixed-case routes (`/api/Accounts`, `/API/ACCOUNTS`) to bypass `403`. | Normalized `prefix.toLowerCase()` and `path.toLowerCase()` in `roleGuard.ts` (`2468087`, merged `4d7fc34` [PR #43](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/43)). | **Historically Resolved** (`098c28f`, SingSlot retest `PASS`) | **Verified (`v1.0.0-final`, `d728e61`)** *(CI `48374888367` incl. `TEST-FINAL-SEC-01`, live `final-06`, `final-07`)* |
| `DEF-OUT-02` | **Low (Contract)** | `F-01` / `AC-01-5`: Unauthenticated `POST /api/auth/logout` behavior clarification. | Aligned `AC-01-5` & SDS §7.6/§8 idempotent `200 OK` cookie-clear contract + regression tests (`803d9bd`, `a507508`, [PR #43](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/43)). | **Historically Closed (By-Design)** (`098c28f`) | **Verified (`v1.0.0-final`, `d728e61`)** *(CI `48374888367`)* |
| `DEF-S3-01` | **Medium (Correctness)** | `F-17` / `F-18`: `BIGINT` `sequence_number` serialization, stale category report after failed date-filter request, and allocation snapshot fidelity. | Fixed in `590b1ad` & `e23416a` ([PR #66](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/66)); added `TEST-UI-REP-CAT-04` (`55fe673`). | **Historically Resolved** (`5c687a6` / `467eb4c`) | **Verified (`v1.0.0-final`, `d728e61`)** *(CI `48374888367`, live `final-01`, `final-03`)* |
| `CHG-BR07-v1.1` | **Approved Change (Business Rule)** | `F-07` / `BR-07 v1.1`: Credit card repayment floor (`500.00 THB` or `10%`, full settlement if `< 500.00`), zero-debt guard, and `100.00 THB` cash reserve. | Contract-first change (`PR #51` `c358630`), backend TDD (`PR #52` `7700cba`), UI (`PR #53` `31597de`), released `9054b45` (`PR #54`). | **Historically Verified** (`9054b45`, `v0.2.0-sprint2-rc`) | **Verified (`v1.0.0-final`, `d728e61`)** *(CI `48374888367`, live `final-04`)* |

> **Blocker Disclosure:** Zero unresolved Critical or High blockers exist on `v1.0.0-final` (`d728e61`), verified by CI [`48374888367`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/48374888367), Cloud Run deployment [`48374888284`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/48374888284), live API probes, screenshots `final-01..07` ([PR #76](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/76) merged `a92d0d2`), Part E demonstration video ([`https://youtu.be/_MqhsUXUfHI`](https://youtu.be/_MqhsUXUfHI), `03:15`), and compiled self-contained Final PDF (`cpe334-final-project-delivery.pdf`).

#### B. Known Limitations & Technical Debt

| ID | Category | Description | Impact | Sensible Next Action |
|---|---|---|---|---|
| `LIM-01` | **Known Limitation (Unapproved Proposal)** | `NFR-DATA-02` (Automated scheduled DB backups & PITR runbook) remains a proposed enhancement not yet approved into the baseline (`INCOMPLETE`). | Recovery relies on GCP Cloud SQL managed storage rather than a verified PITR drill. | Schedule formal backup/restore drill and promote `NFR-DATA-02` to approved scope in a post-course release. |
| `LIM-02` | **Known Limitation (Domain Scope)** | Single currency (`THB`) assumed across all accounts and reports; no multi-currency FX conversion. | Users cannot mix USD/THB accounts in a single ledger. | Introduce ISO-4217 currency code per account and FX rate table if multi-currency support is requested. |
| `TD-01` | **Technical Debt** | `server/tests/fixtures/mockPrisma.ts` requires manual maintenance alongside Prisma schema evolutions in addition to Live PG16 tests. | Higher maintenance effort when adding new columns or relations. | Gradually consolidate mocked integration tests onto isolated Live PG16 transaction rollbacks so schema changes require updating one fixture layer. |
| `TD-02` | **Technical Debt** | Frontend relies on Bootstrap 5 + inline state hooks without a centralized client query cache (e.g., TanStack Query). | Manual refetch orchestration across Dashboard, Accounts, and Transactions views after mutations. | Adopt a lightweight query-cache layer to centralize cache invalidation and optimistic UI states. |

### 4.5 Product Definition of Done (DoD) Review

| DoD Criterion | Required Standard | Current Evidence & Status |
|---|---|---|
| **1. Required Behavior (`F-01`..`F-19`)** | All Sprint 1–3 features and approved changes (`BR-07 v1.1`) implemented and working end-to-end. | **MET (`v1.0.0-final`, `d728e61`):** Verified by CI `48374888367`, `TEST-FINAL-E2E-01`, `TEST-FINAL-SEC-01`, and live evidence `final-01..07`. |
| **2. Automated Tests & Regression** | Unit, mocked integration, Live PG16, E2E, and frontend suites pass with `0 failed`, `0 skipped` on final `main` commit. | **MET (`v1.0.0-final`, `d728e61`):** [CI `48374888367`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/48374888367) & [C-01 `48375312237`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/48375312237) `completed / success`; local UI check `104/104` passed on `c781ebf`. |
| **3. Peer Review & Integration** | Every branch peer-reviewed, integrated via `staging-lab5`, and released to `main`. | **MET:** `WP-01`..`WP-14` (`PR #71` `58564ee`, `PR #72` `5b2406b`, `PR #73` `084050b`, `PR #74` `d728e61`, `PR #75` `fa6ae1f`, `PR #76` `a92d0d2`) reviewed & merged; `main` & `staging-lab5` synchronized. |
| **4. Independent Acceptance (UAT)** | External partner UAT reused and Sprint 2–3 journeys verified by non-author tester; final release accepted. | **MET (External Partner UAT Re-Executed on `v1.0.0-final` + Non-Author Sprint 2–3 Live UAT):**<br>• **External Partner UAT on Final Release (`[EXT-UAT-FINAL]`, `2026-12-12`):** `@Phenwatsa` (`Penwatsa Saengyenpan`, Student ID `67070503431`) re-tested live Cloud Run **`v1.0.0-final`** (`whatsss-00040-djs`) and recorded **`PASS`** on Sprint 1 (`9/9`: `F-01`..`F-09`) and Sprint 2 (`8/8`: `F-10`..`F-16`, `F-19`) = **`17/19` features** with `6` live screenshots ([PR #76 Comment `7652645692`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/76#issuecomment-7652645692); embedded in **Appendix D.6**).<br>• **Historical External Partner UAT (`[EXT-UAT]`):** SingSlot Lab 6 (`6/6` on `ba2f9dd`/`098c28f`, [Issue #38](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/38)).<br>• **Non-Author Live Cloud Run UAT (`[PEER-LIVE]`):** `PEER-LIVE-01..09` (`9/9` across `F-07` FE and `F-10`..`F-19`, including Sprint 3 `F-17` & `F-18`, on `v0.2.0-sprint2-rc` / `whatsss-00030-k42`), corroborated on `v1.0.0-final` (`d728e61`) by `[WP14-PROD]` live checks (`final-01..07`) and `TEST-FINAL-E2E-01` ([CI `48374888367`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/48374888367)).<br>• **Scope Transparency Note:** `@Phenwatsa`'s `2026-12-12` checklist explicitly enumerated Sprint 1–2 (`17/19` features); Sprint 3 (`F-17` Category Reports & `F-18` Audit History/Archival) independent live acceptance is provided by non-author `[PEER-LIVE-07..08]` plus `v1.0.0-final` live verification (`final-01`, `final-03`, `final-05`) and automated E2E. |
| **5. Cloud Deployment & Durability** | Final tag `v1.0.0-final` deployed via `deploy.yml` to Cloud Run; durable data survives restart/redeploy. | **MET (`v1.0.0-final`, `d728e61`):** [Deploy demo `48374888284`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/48374888284) succeeded; `/api/health` & `/api/ready` return `d728e61`; persistence verified post-redeploy (`final-01`). |
| **6. Clean-Clone & Reproducible Setup** | Clean-clone Docker build/run/test (`C-03`) and `README.md`/setup docs verified on final release. | **MET (`v1.0.0-final`, `d728e61`):** C-03 passed on the final release commit ([CI `48374888367`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/48374888367)). `README.md` and setup documentation provide the required dependencies, environment variables, migration/seed procedure, Docker commands, and host build/test commands. |
| **7. Configuration & Safe Access** | No real secrets in Git/PDF; `.env.example`, Docker Compose, Prisma migration/seed & synthetic accounts documented. | **MET (Repo CI & PDF Scan):** Repo `Secret & Credential Leak Scan` passed on `v1.0.0-final` (`48374888367`, pre-PDF); compiled `178`-page `cpe334-final-project-delivery.pdf` verified separately via post-build secret scan (`0` real credentials/tokens after `[EXT-UAT-FINAL]` rebuild; PR #77 prior scan SHA-256 superseded by updated build; repo Gitleaks re-runs on merge to `main`). |

### 4.6 Deployment & Persistence Evidence (`v1.0.0-final`, `d728e61`)

| Deployment Gate / Artifact | Required Evidence on `v1.0.0-final` | Verified Status |
|---|---|---|
| **Final Release Tag & `main` Commit SHA** | Immutable tag `v1.0.0-final` pointing to final `main` merge SHA | **Verified:** `v1.0.0-final` → `d728e61c37a310ee50a9e474f8ba9418d1a17341` |
| **CD Workflow Run (`.github/workflows/deploy.yml`)** | GitHub Actions Deploy run ID & `completed / success` status | **Verified:** [Deploy demo `48374888284`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/48374888284) (`Test & Build Gate` + `Deploy to Cloud Run` **`completed / success`**) |
| **Cloud Run Service & Traffic** | Live HTTPS endpoint serving `100%` traffic on `d728e61` | **Verified:** `https://whatsss-sipqw4logq-as.a.run.app` (Cloud Run revision **`whatsss-00040-djs`**, verified during `2026-12-12` external UAT re-test; image digest & deploy logs recorded in `48374888284` / GCP Console) |
| **Deployed `APP_COMMIT_SHA` & Probes** | `/api/health`, `/api/ready`, and unauthenticated `401` probe | **Verified (`2026-12-09T18:52:12Z`):** `/api/health` `200 OK` (`commitSha: d728e61...`), `/api/ready` `200 OK` (`database: connected`), unauth `GET /api/accounts` → `HTTP 401 Unauthorized` |
| **Before/After Redeployment Persistence (`NFR-DATA-01`)** | Record/balance snapshot before redeploy/restart vs. identical retrieved data after restart | **Verified:** Data created prior to `084050b` → `d728e61` Cloud Run redeployment (`Checking Bank` `68,400.00 THB`, `Credit Card Debt` `6,400.00 THB`, `UAT Apichaya Corrected` ledger) retrieved identically after redeploy (`final-01-persistence-dashboard.jpg`) |

* **Reproducible Local & Docker Setup Summary** *(full reference in [`README.md`](../../README.md) and [`docs/labs/lab-05/deployment.md`](../labs/lab-05/deployment.md))*:
  * **Dependencies:** Node.js `>= 24.0.0` with bundled `npm`, Docker & Docker Compose v2, PostgreSQL 16.
  * **Environment Variables:** Copy `.env.example` to `.env` and set non-placeholder values for `POSTGRES_PASSWORD`, `DATABASE_URL` (host), optional `DOCKER_DATABASE_URL` (only if credentials require URL-encoding), `JWT_SECRET` (`>= 32` chars), `CLIENT_URL`, `SEED_ADMIN_PASSWORD` (`>= 12` chars), and optional `SEED_DEMO_DATA=true` + `SEED_DEMO_PASSWORD`.
  * **Single-Command Docker Run (Build + `prisma migrate deploy` + Seed + Serve on `:8080`, from repo root):** `docker compose up --build -d` → verify `curl -f http://localhost:8080/api/health`.
  * **Host Build & Test Commands (from repo root):** `cd server && cp ../.env .env && npm ci && npm run prisma:generate && npx prisma migrate deploy && npm run prisma:seed && npm run build && npm test`; then `cd ../client && npm ci && npm run build && npm test`.
  * **Safe Synthetic Accounts:** `admin` (`admin@whatsss.local`), `user_demo` (`user_demo@whatsss.local`), and `user_other` (`user_other@whatsss.local`, via `npm run prisma:provision-user-b`). Passwords are never stored in Git or this PDF.

---

## 5. Part E — Demonstration Video (10 Points)

> **Status:** **Complete / Verified** — Recorded on the live Cloud Run **`v1.0.0-final`** deployment (`https://whatsss-sipqw4logq-as.a.run.app`, `d728e61c37a310ee50a9e474f8ba9418d1a17341`) with both team members appearing and presenting together on camera in the recorded session within the 4-minute limit (`03:15 <= 04:00`), taking structured speaking turns across the 7 indexed segments below (not separate video-conference calls).

### 5.1 Verified Video Metadata
| Field | Verified Record |
|---|---|
| **Video Title** | `CPE 334 Final Project Demo — Whatsss Personal Money & Expense Logging System (v1.0.0-final)` |
| **YouTube Access Link** | [`https://youtu.be/_MqhsUXUfHI`](https://youtu.be/_MqhsUXUfHI) *(Unlisted — Anyone with the link; verified accessible)* |
| **Assessed Release Version** | `v1.0.0-final` (`d728e61c37a310ee50a9e474f8ba9418d1a17341` / `https://whatsss-sipqw4logq-as.a.run.app`) |
| **Presenters** | Pilaiwan Churdchu (`67070503492`, `@Pilaiwan3492`) & Aphichaya Klinhual (`67070503447`, `@Apichaya251400`) — both appearing and presenting together with alternating segment narration |
| **Total Duration** | `03:15` (`<= 04:00`) |

### 5.2 Timestamp Index (`0:00 – 3:15`)
| Timestamp | Segment | Presenter | Demonstrated Flow |
|---|---|---|---|
| `0:00 – 0:24` | **1. Introduction** | Pilaiwan Churdchu | Project introduction, goals, and live Dashboard overview. |
| `0:24 – 0:49` | **2. Product Overview** | Pilaiwan Churdchu | Walkthrough of Accounts, Transactions, Transfers, Loans, and Reports. |
| `0:49 – 1:17` | **3. Live Demonstration** | Pilaiwan Churdchu | Split expense creation, balance update, browser refresh, and DB persistence. |
| `1:17 – 1:56` | **4. Business Rules & Security** | Aphichaya Klinhual | Split mismatch validation, `BR-07 v1.1` repayment floor, and `ADMIN` `403` restriction. |
| `1:56 – 2:30` | **5. Engineering & Quality** | Aphichaya Klinhual | GitHub Issues, PRs/peer reviews, traceability, UAT, and 5-job CI pass. |
| `2:30 – 2:48` | **6. Cloud Run Deployment** | Pilaiwan Churdchu | `v1.0.0-final` Cloud Run URL, `/api/health`, DB readiness, and Docker setup. |
| `2:48 – 3:15` | **7. Conclusion** | Aphichaya Klinhual | Three-sprint summary and future improvements (`LIM-02`, `NFR-DATA-02`). |
