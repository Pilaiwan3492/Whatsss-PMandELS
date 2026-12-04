# CPE 334 Final Project Delivery — Whatsss (`v1.0.0-final`)

> **Course:** CPE 334 Introduction to Software Engineering in the Age of AI Agents (Semester 1/2026)  
> **Assessment:** Final Project Delivery (100 points / 10% of course grade) | **Due:** 13 December 2026, 23:59  
> **Document Status:** `v0.9-prep` *(Pre-Release Preparation Draft — `Refs #70`. Final `v1.0.0-final` commit SHA, CI outputs, post-deploy persistence proof, embedded `PR #71` appendices, YouTube URL, and compiled PDF page numbers will be finalized after `PR #71` merges and `v1.0.0-final` deploys.)*

---

## Project & Release Identification

| Field | Value |
|---|---|
| **Student 1** | Pilaiwan Churdchu — Student ID: `67070503492` (`@Pilaiwan3492`) |
| **Student 2** | Aphichaya Klinhual — Student ID: `67070503447` (`@Apichaya251400`) |
| **Assigned Theme & Context** | Theme 7 — Personal Money and Expense Logging System (**Whatsss**) |
| **Repository URL** | https://github.com/Pilaiwan3492/Whatsss-PMandELS |
| **Submitted Tag & Commit (`main`)** | `v1.0.0-final` — `[PENDING: final main merge commit SHA after PR #71 & WP-14 release]` |
| **Deployed Application URL** | https://whatsss-sipqw4logq-as.a.run.app |
| **Deployed Cloud Run Version** | `[PENDING: Cloud Run revision ID, image digest & APP_COMMIT_SHA on v1.0.0-final]` |

---

## Contents & Rubric Navigation Table (100 Points)

| Rubric Part | Points | Section / Included Artifacts | PDF Page Ref |
|---|:---:|---|:---:|
| **Part A — Final Working Product** | 35 | §1 Complete Product Feature Table (`F-01`..`F-19`) & Selected Live Program Demonstrations (Persistence, Rule Rejection, Backend Access Restrictions) | `[TBD]` |
| **Part B — Engineering Process & Team Evidence** | 15 | §2 Three-Sprint Release & History Table, 2 Selected Issue/PR Chains (Sprint 2 & Sprint 3), TDD Red/Green Evidence, Contribution Table & AI-Use Declaration | `[TBD]` |
| **Part C — Final Requirements & Verification Traceability** | 20 | §3 Verification Summary + Embedded Appendices A–E (Final SRS, Feature Inventory, System-Level SDS, Sprint 1–3 Feature Contracts/STS, Final Traceability Matrix) | `[TBD]` |
| **Part D — Final QA & Product Definition of Done** | 20 | §4 Final Build/Test/CI Output, 2 Automated Test Excerpts, Independent UAT/Re-Test Summary, Defect & Technical Debt Register, Product DoD Review, GCP Deployment & Reproducible Setup Summary | `[TBD]` |
| **Part E — Demonstration Video** | 10 | §5 Video Title, YouTube Link (Anyone with Link, `<= 4 min`), Assessed Release & Timestamp Index | `[TBD]` |
| **Total** | **100** | Self-contained Final Delivery PDF (`cpe334-final-project-delivery.pdf`) | — |

---

## 1. Part A — Final Working Product (35 Points)

### 1.1 Complete Three-Sprint Product Completion Table (`F-01`..`F-19`)

| Feature ID | Feature Name | Sprint | Linked FR / BR | Status | Notes / Verification Reference |
|---|---|:---:|---|:---:|---|
| `F-01` | User Authentication (HttpOnly JWT Login/Logout/Session) | S1 | `FR-01`, `NFR-SEC-01`, `NFR-SEC-02` | **COMPLETE** | Verified on `v0.1.0-sprint1`, `v0.2.0-sprint2-rc`, `TEST-AUTH-04-LOG` (`PR #71`); final check on `v1.0.0-final` pending. |
| `F-02` | Role-Based Access Control & Tenant Isolation (`401`/`403`/`404`) | S1 + Lab 6 | `FR-02`, `BR-01`, `BR-10`, `NFR-SEC-02` | **COMPLETE** | Hardened in Lab 6 (`DEF-OUT-01`, `PR #43`) and expanded in `TEST-FINAL-SEC-01` (`PR #71`). |
| `F-03` | Five Account Types & Opening Balance | S1 | `FR-05`, `FR-06`, `BR-02` | **COMPLETE** | Opening balance excluded from Income/Expense summaries (`BR-02`). |
| `F-04` | Income Transaction Processing | S1 | `FR-07`, `BR-03` | **COMPLETE** | Atomic balance update with row locking. |
| `F-05` | Credit Card Purchase Transaction | S1 | `FR-08`, `BR-04` | **COMPLETE** | Increases `LOAN_TAKEN` (`CREDIT_CARD`) debt and expense summary. |
| `F-06` | Multi-Line Split Allocation Engine | S1 | `FR-08`, `BR-05`, `BR-06` | **COMPLETE** | Enforces exact mathematical sum equality (`422` on mismatch). |
| `F-07` | Credit Card Debt Repayment (`BR-07 v1.1`) | S1 + Lab 7 | `FR-09`, `BR-07`, `BR-08` | **COMPLETE** | Lab 7 `BR-07 v1.1`: min `100.00 THB` (unless full settlement), zero-debt guard, `500.00 THB` cash reserve; excluded from expense (`BR-08`). |
| `F-08` | Financial Summaries & Transaction History | S1 | `FR-10`, `FR-11` | **COMPLETE** | Dashboard balances, income/expense totals, and chronological ledger. |
| `F-09` | Golden Domain Journey UI | S1 | `FR-01`..`FR-11` | **COMPLETE** | End-to-end UI + API + PostgreSQL persistence verified (`DEMO-LIVE-01`). |
| `F-10` | Custom Account Management (Create/Rename/List) | S2 | `FR-12`, `BR-02` | **COMPLETE** | Delivered in `WP-08` (`PR #62`). |
| `F-11` | Internal Cash Transfer | S2 | `FR-13`, `BR-08` | **COMPLETE** | Atomic transfer between `CASH` accounts; excluded from income/expense (`WP-08`, `PR #62`). |
| `F-12` | Peer Lending (`LOAN_GIVEN`) & Loan Recovery | S2 | `FR-14`, `BR-08`, `BR-09` | **COMPLETE** | Delivered in `WP-09` (`PR #65`); guards overpayment and archived accounts. |
| `F-13` | General Borrowing (`LOAN_TAKEN` / `GENERAL_LOAN`) & Repayment | S2 | `FR-15`, `BR-08`, `BR-09` | **COMPLETE** | Subtype separation from `CREDIT_CARD` (`WP-09`, `PR #65`). |
| `F-14` | Favorite & Duplicate Transactions | S2 | `FR-16` | **COMPLETE** | Toggle favorite and clone transaction with `is_favorite = false` (`WP-10`, `PR #63`). |
| `F-15` | Multi-Criteria Search & Filtering | S2 | `FR-17` | **COMPLETE** | Filter by text, account, type, date range, and favorites (`WP-10`, `PR #63`). |
| `F-16` | Atomic Transaction Corrections | S2 | `FR-18`, `BR-06` | **COMPLETE** | Reverses prior balances and applies updated amounts/allocations atomically (`WP-11`, `PR #64`). |
| `F-17` | Category Spending Breakdown Reports | S3 | `FR-20`, `BR-08` | **COMPLETE** | Date-filtered category totals & percentages excluding repayments/transfers/loans (`WP-12`, `PR #66`). |
| `F-18` | Immutable Audit History & Zero-Balance Account Archival | S3 | `FR-19`, `FR-21` | **COMPLETE** | Before/after correction snapshots; blocks archiving non-zero balance accounts (`WP-12`, `PR #66`). |
| `F-19` | Admin User Directory & Account Governance | S2 | `FR-03`, `FR-04`, `BR-10` | **COMPLETE** | Non-financial user directory, enable/disable user, self-disable guard (`WP-11`, `PR #64`). |

> **Honest Non-Baseline / Pending NFR Disclosure:**
> * `NFR-DATA-02` (Automated Backup / PITR Proposal): **`INCOMPLETE`** (Proposal Pending Approval — never merged into `NFR-DATA-01`).
> * `NFR-PERF-01` & `NFR-USAB-01`: **`SKIPPED`** (Non-baseline draft header labels never specified as measurable targets in `docs/srs.md`, explicitly marked `SKIPPED` per Final Delivery rubric).

### 1.2 Selected Final Program Demonstrations (`v1.0.0-final`)
`[PENDING: Capture live Cloud Run screenshots and API/curl transcripts on v1.0.0-final after deployment covering:]`
1. **Cross-Sprint Major Workflow (`F-01`..`F-18`):** Login → Account creation/transfer → Split expense → `BR-07 v1.1` repayment → Correction + Audit History → Category Report → Zero-balance Archive.
2. **Persistence After Restart / Redeployment (`NFR-DATA-01`):** Record state before Cloud Run redeployment/restart and verify identical persisted balances and transactions afterward.
3. **Meaningful Domain Rule Rejections:** Split mismatch (`422`, `BR-06`), `BR-07 v1.1` minimum repayment / cash reserve violation (`422`), and non-zero balance archive rejection (`ACCOUNT_BALANCE_NON_ZERO`).
4. **Backend API Access & Ownership Restrictions (`NFR-SEC-02`, `BR-01`, `BR-10`):** Direct backend HTTP responses showing unauthenticated `401`, `ADMIN` on user financial endpoint `403`, `USER` on `/api/admin/users` `403`, and cross-tenant record access `404`.

---

## 2. Part B — Engineering Process & Team Evidence (15 Points)

### 2.1 Three-Sprint Release & History Table

| Milestone / Release | Date | Branch / PR Chain | Tag / Main Commit | Key Engineering Outcome |
|---|---|---|---:|---|
| **Deliverable 1 Baseline** | 2026-11-06 | `docs/sprint-1-baseline` → `sprint-1` ([PR #1](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/1)) | `bd81ca6` | Frozen SRS, Feature Inventory (`F-01`..`F-19`), System SDS, Sprint 1 Contracts & STS before code. |
| **Sprint 1 Release** | 2026-11-10 | `WP-01`..`WP-06` ([PR #8](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/8)–[#13](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/13)) → `main` ([PR #14](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/14)) | `v0.1.0-sprint1` (`f84e7b1`) | Working vertical slice (`F-01`..`F-09`) with auth, RBAC, PostgreSQL persistence, and automated tests. |
| **Lab 5 Cloud & CI/CD** | 2026-11-13 – 2026-11-14 | [PR #24](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/24)–[#28](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/28), [#30](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/30)–[#36](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/36) → `main` | `ba2f9dd` | Single-container Dockerfile, `docker-compose.yml` (C-03), GitHub Actions CI (`ci.yml`) & Cloud Run CD (`deploy.yml`), persistence C-05/C-06. |
| **Lab 6 Independent UAT & Fix** | 2026-11-21 – 2026-11-22 | [PR #39](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/39)–[#46](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/46) → `main` ([PR #44](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/44)) | `098c28f` / `69e6ac5` | Partner UAT (`SingSlot`), TDD Red/Green fix for `DEF-OUT-01` (case-insensitive `roleGuard`), retest sign-off. |
| **Lab 7 Maintenance (`BR-07 v1.1`)** | 2026-11-25 – 2026-11-26 | Contract [PR #51](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/51) → Backend [PR #52](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/52) → UI [PR #53](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/53) → `main` ([PR #54](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/54)) | `9054b45` | Contract-first change to `F-07`/`BR-07 v1.1` with RED/GREEN TDD (`1bf411d` → `aab601d`) and Cloud Run redeploy. |
| **Deliverable 2 (`WP-07`..`WP-12`)** | 2026-11-26 – 2026-11-28 | Contracts [PR #61](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/61) → Features [PR #62](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/62)–[#66](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/66) → `main` ([PR #67](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/67), [#68](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/68)) | `v0.2.0-sprint2-rc` (`467eb4c` / `69c0086`) | Complete Sprint 2 & 3 feature implementation (`F-10`..`F-19`), `548/548` backend + `104/104` frontend tests, Cloud Run Deploy #13 (`whatsss-00030-k42`). |
| **Final Delivery (`WP-13` & `WP-14`)** | `[PENDING]` | `WP-13` ([Issue #69](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/69) / [PR #71](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/71)) + `WP-14` ([Issue #70](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/70)) → `staging-lab5` → `main` | `v1.0.0-final` `[PENDING]` | Final cross-sprint E2E/security/password-log suite, UAT/re-test reconciliation, durable redeploy verification, Final PDF & Demo Video. |

---

### 2.2 Selected Issue/PR Chain #1 — Sprint 2 (`Issue #57` / `PR #65`, `WP-09`)

* **Scope:** Peer Lending (`F-12`) and General Borrowing (`F-13`) with `LOAN_TAKEN` subtype separation (`CREDIT_CARD` vs `GENERAL_LOAN`)
* **Contracts Before Code:** Merged first in [PR #61](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/61) (`d42b720`, `2026-11-26`) defining API schemas, subtype constraints, and STS cases before implementation began.
* **Branch & Roles:** `feat/sprint2-loans-given-and-taken` → `staging-lab5` | **Author:** `@Apichaya251400` | **Reviewer:** `@Pilaiwan3492`
* **Timeline & Commits (`2026-11-27`):**
  1. `434df5c`: Implemented `F-12` (`POST /api/transactions/loan-given`, `loan-recovery`) and `F-13` (`POST /api/transactions/loan-taken`, `loan-repayment`) with subtype separation and Live PG16 tests.
  2. `c264610`: Added Live PG16 negative/boundary/regression tests for `F-12`/`F-13` and aligned `v2.2-wp09` doc statuses.
  3. `795ef88`: Added Live PG16 tests verifying archived `CASH` account rejection across all 4 loan endpoints.
  4. **Substantive Review (`2026-11-27T11:44:36Z` — `CHANGES_REQUESTED` by `@Pilaiwan3492`):** Confirmed code and archived-account test coverage, and requested synchronizing the SHA and CI run references in `docs/traceability.md` and `docs/sprints/sprint-2/test-specification.md` to verified commit `795ef88`.
  5. `bb8c917`: Addressed review feedback, anchoring docs to `795ef88` and CI runs `45990625475` / `45990634043`.
  6. **Approval & Staging Integration (`2026-11-27T12:06:33Z` → `12:06:47Z`):** Approved by `@Pilaiwan3492` and merged to `staging-lab5` (`8b01547`).
* **Main Release:** Promoted to `main` on `2026-11-28` via [PR #67](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/67) (`467eb4c`, tag `v0.2.0-sprint2-rc`) and deployed to Cloud Run (`Deploy demo #13`, `whatsss-00030-k42`).

---

### 2.3 Selected Issue/PR Chain #2 — Sprint 3 (`Issue #60` / `PR #66`, `WP-12`)

* **Scope:** Category Spending Reports (`F-17`) and Immutable Audit History & Zero-Balance Account Archival (`F-18`)
* **Contracts Before Code:** Established in [PR #61](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/61) (`docs/sprints/sprint-3/feature-contracts.md`) before implementation.
* **Branch & Roles:** `feat/sprint3-reports-audit-archival` → `staging-lab5` | **Author:** `@Pilaiwan3492` | **Reviewer:** `@Apichaya251400`
* **Timeline & Commits (`2026-11-27` – `2026-11-28`):**
  1. `a40010d`: Implemented `F-17` (`GET /api/reports/spending-by-category`) and `F-18` (`GET /api/transactions/:id/audit`, `PATCH /api/accounts/:id/archive`, `unarchive`).
  2. `c0f3e74`, `43020e1`, `0c12e9b`: Aligned Live PG16 fixtures and preserved audit-logged rows during test cleanup.
  3. `07d8734`, `f3df5d0`: Added concurrency coverage (`F-14` vs `F-16`) and archived-account coverage on `loan-recovery` and `loan-repayment` (`TEST-AUDIT-03`).
  4. **Substantive Review Fixes (`590b1ad`, `e23416a`):** Resolved `@Apichaya251400`'s review findings: `BIGINT` string serialization, UI race/error handling, immutable snapshot allocations, rounding tests, and clearing stale category report state on failed date-filter requests (`TEST-UI-REP-CAT-04` in `55fe673`).
  5. `de71fd0`: Synchronized all 5 documentation artifacts to verified implementation SHA `e23416a` ([Main CI #311 `46109538015`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/46109538015), [C-01 #165 `46109542107`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/46109542107)).
  6. **Approval & Staging Integration (`2026-11-28T13:38:40Z` → `13:39:51Z`):** Approved by `@Apichaya251400` and merged to `staging-lab5` (`5c687a6`).
* **Main Release:** Promoted to `main` on `2026-11-28` via [PR #67](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/67) (`467eb4c`, tag `v0.2.0-sprint2-rc`) and deployed to Cloud Run (`Deploy demo #13`).

---

### 2.4 Meaningful TDD (Red/Green) Evidence Summary

| Defect / Rule Change | Branch / PR | RED Commit (Failing Test First) | GREEN Commit (Implementation Passing) | Verified Release |
|---|---|---|---|---|
| **Lab 6 `DEF-OUT-01`:** Mixed-case `ADMIN` (`"admin"`, `"Admin"`) bypassing `roleGuard` (`BR-10`) | [PR #43](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/43) | `2468087` (failing regression test demonstrating mixed-case `roleGuard` bypass before normalization) | `2468087` → `4d7fc34` (`roleGuard` normalizes `req.user.role.toUpperCase()`, `TEST-ACCESS-02` green) | `098c28f` (Lab 6 `main` deploy) |
| **Lab 7 `BR-07 v1.1`:** Min `100.00 THB` repayment (unless full settlement), zero-debt guard, `500.00 THB` cash reserve | [PR #52](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/52) | `1bf411d` (`test(lab7): add failing RED tests TEST-REPAY-07..16 for BR-07 v1.1`) | `aab601d` (`feat(lab7): implement BR-07 v1.1 min repayment, zero-debt, and cash reserve rules`) + `dfbb983` (Live PG16 `LIVE-01..09`) | `9054b45` (Lab 7 `main` deploy) |

### 2.5 Team Contributions & AI-Use Declaration
* Full dual-student contribution and reciprocal review log: [`docs/contribution-log.md`](../contribution-log.md) *(embedded in final PDF)*.
* Full AI-use declaration and human oversight record: [`docs/ai-use-declaration.md`](../ai-use-declaration.md) *(embedded in final PDF)*.

---

## 3. Part C — Final Requirements & Verification Traceability (20 Points)

`[PENDING: After PR #71 merges to staging-lab5 and v1.0.0-final is tagged on main, embed the complete synchronized source documents directly as Appendices A–E in this self-contained PDF with internal page references:]`

* **Appendix A:** Complete Final SRS (`docs/srs.md`) — `[TBD Page]`
* **Appendix B:** Complete Feature Inventory (`docs/features.md`) — `[TBD Page]`
* **Appendix C:** System-Level SDS (`docs/system-sds.md`) — `[TBD Page]`
* **Appendix D:** Sprint 1–3 Feature Contracts & Software Test Specifications (`docs/sprints/sprint-1/feature-contracts.md`, `docs/sprints/sprint-2/feature-contracts.md`, `docs/sprints/sprint-3/feature-contracts.md`, `docs/sprints/sprint-1/test-specification.md`, `docs/sprints/sprint-2/test-specification.md`) — `[TBD Page]`
* **Appendix E:** Final Requirement-to-Verification Traceability Matrix (`docs/traceability.md`) — `[TBD Page]`

---

## 4. Part D — Final QA & Product Definition of Done (20 Points)

### 4.1 Final Automated Build, Test & CI Verification
`[PENDING: Populate with exact commands, final main commit SHA (v1.0.0-final), and CI run outputs (pass/fail/skip counts for backend unit/integration/Live PG16 and frontend Vitest) after PR #71 merges and v1.0.0-final is released.]`

### 4.2 Two Selected Automated Test Excerpts
`[PENDING: Embed two short actual automated test excerpts with setup, assertions, and final CI execution output from v1.0.0-final:]`
1. **Excerpt 1 (Domain / Cross-Feature Rule):** `TEST-FINAL-E2E-01` (or `BR-07 v1.1` / `BR-06` split allocation rule) from `server/tests/e2e/final-release-journey.test.ts`.
2. **Excerpt 2 (Backend Access & Ownership Restriction):** `TEST-FINAL-SEC-01` (`401`/`403`/`404` matrix including mixed-case `ADMIN` `DEF-OUT-01` and cross-tenant loan endpoints) from `server/tests/e2e/final-release-journey.test.ts`.

### 4.3 Independent UAT & Re-Test Summary
`[PENDING: Link and summarize docs/sprints/sprint-3/final-uat-and-retest.md once PR #71 merges — strictly separating Lab 6 External Partner UAT (SingSlot, UAT-S1-01..06), Non-Author Cloud Run Verification, Peer PR Reviews, and Automated Live PG16 Regression.]`

### 4.4 Final Defect Status, Known Limitations & Technical Debt Register

#### A. Defect Register (Resolved & Verified)

| Defect ID | Severity | Affected Feature / Behavior | Root Cause & Fix | Fix / Re-Test Version | Status |
|---|:---:|---|---|---|---|
| `DEF-OUT-01` | **High (Security)** | `F-02` / `BR-10`: Mixed-case `ADMIN` role strings (`"admin"`, `"Admin"`) could bypass strict uppercase comparison in `roleGuard`. | Normalized `req.user.role.toUpperCase()` in `roleGuard` with RED/GREEN regression tests ([PR #43](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/43), `4d7fc34`). | Fixed `098c28f`; re-verified in `TEST-FINAL-SEC-01` (`PR #71`) & `[PENDING v1.0.0-final]` | **Closed / Verified** |
| `DEF-OUT-02` | **Low (Contract)** | `F-01` / `AC-01-5`: Logout response contract clarification and session invalidation test coverage. | Aligned contract & added regression assertions in [PR #43](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/43) (`803d9bd`, `a507508`). | Fixed `098c28f`; re-verified on `v0.2.0-sprint2-rc` & `[PENDING v1.0.0-final]` | **Closed / Verified** |
| `DEF-S3-01` | **Medium (Correctness)** | `F-17` / `F-18`: `BIGINT` aggregate serialization, stale category report remaining visible after failed date-filter request, and allocation snapshot fidelity (`PR #66` review). | Fixed in `590b1ad` and `e23416a`; added `TEST-UI-REP-CAT-04` (`55fe673`). | Fixed `5c687a6` / `467eb4c`; re-verified `[PENDING v1.0.0-final]` | **Closed / Verified** |
| **Unresolved Critical Blockers** | — | **None.** Zero unresolved critical or high-severity defects remain open. | — | Confirmed as of `v0.9-prep` *(to be re-confirmed on `v1.0.0-final`)* | **0 Blockers** |

#### B. Known Limitations & Technical Debt

| ID | Category | Description | Impact | Sensible Next Action |
|---|---|---|---|---|
| `LIM-01` | **Known Limitation (Unapproved Proposal)** | `NFR-DATA-02` (Automated scheduled DB backups & PITR runbook) remains a proposed enhancement not yet approved into the baseline. | Recovery relies on GCP Cloud SQL managed storage rather than a verified PITR drill. | Schedule formal backup/restore drill and promote `NFR-DATA-02` to approved scope in a post-course release. |
| `LIM-02` | **Known Limitation (Domain Scope)** | Single currency (`THB`) assumed across all accounts and reports; no multi-currency FX conversion. | Users cannot mix USD/THB accounts in a single ledger. | Introduce ISO-4217 currency code per account and FX rate table if multi-currency support is requested. |
| `TD-01` | **Technical Debt** | `server/tests/fixtures/mockPrisma.ts` requires manual maintenance alongside Prisma schema evolutions in addition to Live PG16 tests. | Higher maintenance effort when adding new columns or relations. | Gradually consolidate mocked integration tests onto isolated Live PG16 transaction rollbacks so schema changes require updating one fixture layer. |
| `TD-02` | **Technical Debt** | Frontend relies on Bootstrap 5 + inline state hooks without a centralized client query cache (e.g., TanStack Query). | Manual refetch orchestration across Dashboard, Accounts, and Transactions views after mutations. | Adopt a lightweight query-cache layer to centralize cache invalidation and optimistic UI states. |

### 4.5 Product Definition of Done (DoD) Review

| DoD Criterion | Required Standard | Evidence Reference | Status |
|---|---|---|:---:|
| **1. Required Behavior (`F-01`..`F-19`)** | All Sprint 1–3 features and approved changes (`BR-07 v1.1`) implemented and working end-to-end. | §1.1 Feature Table; `v0.2.0-sprint2-rc` live demo; `TEST-FINAL-E2E-01` (`PR #71`). | **MET** *(final check on `v1.0.0-final`)* |
| **2. Automated Tests & Regression** | Unit, mocked integration, Live PG16, E2E, and frontend suites pass with `0 failed`, `0 skipped` on final commit. | `PR #71` CI (`551/551` backend + `104/104` frontend); `[PENDING: v1.0.0-final main CI]`. | **PENDING `v1.0.0-final` CI** |
| **3. Peer Review & Integration** | Every feature/fix branch reviewed by teammate, integrated via `staging-lab5`, and released to `main`. | §2.1–§2.3, `docs/contribution-log.md`; `PR #71` & `WP-14` PRs pending merge. | **IN PROGRESS** |
| **4. Independent Acceptance (UAT)** | Lab 6 external partner UAT (`SingSlot`) reused and affected journeys re-tested with non-author verification. | `docs/sprints/sprint-3/final-uat-and-retest.md` (`PR #71`). | **PENDING `PR #71` MERGE** |
| **5. Cloud Deployment & Durability** | Final tag `v1.0.0-final` deployed via `.github/workflows/deploy.yml` to GCP Cloud Run; durable data survives restart/redeploy. | `[PENDING: v1.0.0-final Cloud Run deploy & post-restart check]`. | **PENDING `v1.0.0-final` DEPLOY** |
| **6. Documentation & Traceability** | Final SRS, Feature Inventory, System SDS, Contracts/STS, Traceability Matrix, Defect/Debt Register & PDF synchronized. | `README.md`, `contribution-log.md`, `ai-use-declaration.md` updated; appendices pending `PR #71`. | **IN PROGRESS** |
| **7. Configuration & Safe Access** | No real secrets in Git/PDF; `.env.example`, Docker Compose, Prisma migration/seed & synthetic accounts reproducible. | `.env.example`, `docker-compose.yml`, `README.md`, Gitleaks CI scan. | **MET** |

### 4.6 Deployment Evidence & Reproducible Setup Summary
* **GCP Cloud Run Release (`v1.0.0-final`):** `[PENDING: Insert Deploy workflow run ID, revision ID, image digest, smoke_test.py output, and before/after restart persistence check.]`
* **Reproducible Local & Docker Setup Summary** *(full reference in [`README.md`](../../README.md) and [`docs/labs/lab-05/deployment.md`](../labs/lab-05/deployment.md))*:
  * **Dependencies:** Node.js `>= 24.0.0`, npm `>= 10`, Docker & Docker Compose v2, PostgreSQL 16.
  * **Environment Variables:** Copy `.env.example` to `.env` and set non-placeholder values for `POSTGRES_PASSWORD`, `DATABASE_URL`, `JWT_SECRET` (`>= 32` chars), `CLIENT_URL`, `SEED_ADMIN_PASSWORD` (`>= 12` chars), and optional `SEED_DEMO_DATA=true` + `SEED_DEMO_PASSWORD`.
  * **Single-Command Docker Run (Build + Migrate + Seed + Serve on `:8080`):** `docker compose up --build -d` → verify `curl -f http://localhost:8080/api/health`.
  * **Host Build & Test Commands:** `cd server && npm ci && npm run prisma:generate && npx prisma migrate deploy && npm run prisma:seed && npm run build && npm test`; `cd client && npm ci && npm run build && npm test`.
  * **Safe Synthetic Accounts:** `admin` (`admin@whatsss.local`), `user_demo` (`user_demo@whatsss.local`), and `user_other` (`user_other@whatsss.local`, provisioned via `npm run prisma:provision-user-b`). Passwords are never stored in Git or this PDF.

---

## 5. Part E — Demonstration Video (10 Points)

> **Requirement:** Actual running final product (`v1.0.0-final`) presented **together** by both students (`<= 4 minutes`), uploaded to YouTube with **"Anyone with the link"** viewing permissions.

| Field | Value |
|---|---|
| **Video Title** | `CPE 334 Final Project Demo — Whatsss Personal Money & Expense Logging System (v1.0.0-final)` |
| **YouTube Access Link** | `[PENDING: Insert YouTube URL (Unlisted / Anyone with link) after recording on v1.0.0-final]` |
| **Assessed Release Version** | `v1.0.0-final` (`[PENDING: main commit SHA]` / `https://whatsss-sipqw4logq-as.a.run.app`) |
| **Presenters** | Pilaiwan Churdchu (`67070503492`) & Aphichaya Klinhual (`67070503447`) — presenting together |
| **Total Duration** | `[PENDING: <= 04:00]` |

### Planned Timestamp Index

| Timestamp | Segment | Content Demonstrated |
|---|---|---|
| `00:00 – 00:35` | **Introduction** | Team introduction (both students together), Theme 7 overview, live Cloud Run URL & `v1.0.0-final` version verification (`/api/health`). |
| `00:35 – 03:20` | **Product Demonstration** | Major cross-sprint workflows (`F-01`..`F-19`): login, split expense (`BR-06`), `BR-07 v1.1` repayment rule rejection + valid repayment (`BR-08`), transfer/loan/correction + audit trail, category report (`F-17`), zero-balance archive rejection & success (`F-18`), persisted data check, and `ADMIN` `403` barrier (`BR-10`) + User Directory (`F-19`). |
| `03:20 – 04:00` | **Closing** | Completion status (`F-01`..`F-19` complete, 0 critical blockers), honest disclosure of limitations (`NFR-DATA-02`, single currency), and engineering handoff summary. |
