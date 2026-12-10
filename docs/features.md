# Feature Inventory & Product Baseline Catalog (Part B & Deliverable 2 Part D)
## Project: Whatsss — Personal Finance Management Web Application

> **Course:** CPE 334 Introduction to Software Engineering in the Age of AI Agents  
> **Semester:** 1/2026 | **Project Theme:** Theme 7 — Personal Money and Expense Logging System  
> **Deliverable:** Project Deliverable 1 (Part B), Deliverable 2 (Part D) & Final Project Delivery (Part A/C: Complete Product Feature Inventory)  
> **Accepted Sprint 1 Baseline:** `v0.1.0-sprint1` (`f84e7b1680b5c5096ec045b8f9e8d47f5c5a9d1d`, `2026-11-08`)  
> **Post-Lab 7 Baseline on `main`:** `9054b4526ceec3e4197a408b2f5d253893ab9e3d` (`2026-11-26`)  
> **Status:** All 19 baseline features (`F-01`..`F-19`) are implemented, CI-verified, and deployed in the **Final Production Release `v1.0.0-final`** (`d728e61c37a310ee50a9e474f8ba9418d1a17341`, [PR #74](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/74), CI [Run `48374888367`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/48374888367) with `551/551` backend incl. `93` Live PG16 across `43` files & `104/104` frontend across `10` files; Cloud Run Deploy [Run `48374888284`](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/48374888284) at `https://whatsss-sipqw4logq-as.a.run.app`), superseding `v0.2.0-sprint2-rc` (`467eb4c`, [PR #67](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/67); Part E docs merged via [PR #68](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/68) `69c0086`). `WP-13` cross-sprint E2E, access, password-in-logs (`TEST-AUTH-04-LOG`), and 100% non-author live Cloud Run UAT were **approved and merged** via [PR #71](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/71) (`58564ee` $\rightarrow$ `main` via [PR #73](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/73) `084050b`). Final Delivery evidence screenshots (`final-01`..`07`), Demo Video, and Final Report documentation were merged via [PR #76](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/76) (`a92d0d2`) and synchronized under `WP-14` / [Issue #70](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/70).

### Document Revision History
| Version | Status | Date | Scope / Reference | Summary |
|---|---|---|---|---|
| `v0.1.0-sprint1` | **Accepted & Frozen Baseline** | 2026-11-08 | PR #14 (`f84e7b1680b5c5096ec045b8f9e8d47f5c5a9d1d`) | Original Deliverable 1 feature inventory (`F-01`..`F-19`). |
| `v1.1-full` | **Lab 6 & Lab 7 Amendments Integrated** | 2026-11-26 | PR #43..#44 (`098c28f7beefd34c5c0cf70a0f04630f865b282c`), PR #51..#54 (`9054b4526ceec3e4197a408b2f5d253893ab9e3d`) | Updated `F-02` (`DEF-OUT-01` case-insensitive `roleGuard`) and `F-07` (`BR-07 v1.1` minimum repayment floor, `<500` full settlement, `100.00 THB` partial cash reserve, `ZERO_OUTSTANDING_DEBT`). |
| `v2.0-contract` | **Sprint 2 & Sprint 3 Contracted Catalog (Merged)** | 2026-11-26 | Deliverable 2 `WP-07` / [Issue #55](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/55) / [PR #61](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/61) (`d42b72000f5713479a93c2686041c598f1a37a29`) | Adds Section 4 & Section 5 high-level specifications and AC/Work-Package mappings for all Sprint 2 (`F-10`..`F-16`, `F-19`) and Sprint 3 (`F-17`, `F-18`) features. |
| `v2.1-wp08` | **WP-08 (`F-10` & `F-11`) Merged on `staging-lab5`** | 2026-11-27 | `WP-08` / [Issue #56](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/56) / [PR #62](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/62) (`10f33c0641d96d16cf0addcc07b4fb13e3111142`) | Implemented, CI-verified, peer-approved, and merged `F-10` (Custom Account Management) and `F-11` (Internal Cash Transfer) into `staging-lab5`. |
| `v2.2-wp09` | **WP-09 (`F-12` & `F-13`) Merged on `staging-lab5`** | 2026-11-27 | `WP-09` / [Issue #57](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/57) / [PR #65](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/65) (`8b015478d530c930a02fc8f006599fc985578b90`) | Implemented, CI-verified, and merged `F-12` (Loan Given & Recovery) and `F-13` (General Loan Taken & Repayment) into `staging-lab5`. |
| `v2.2-wp10` | **WP-10 (`F-14` & `F-15`) Merged on `staging-lab5`** | 2026-11-27 | `WP-10` / [Issue #58](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/58) / [PR #63](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/63) (`b7b9f16bc0d92b4e0528b419dbd72a9d3bbca0a7`) | Implemented, CI-verified, and merged `F-14` (Favorite & Duplicate Transactions) and `F-15` (Transaction Search & Filtering) into `staging-lab5`. |
| `v2.2-wp11` | **WP-11 (`F-16` & `F-19`) Merged on `staging-lab5`** | 2026-11-28 | `WP-11` / [Issue #59](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/59) / [PR #64](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/64) (`f3cd70bfeb34dca10057d7dedd9859d6262fcaf8`) | Updated `F-16` (Transaction Corrections with explicit `LOAN_TAKEN` subtype validation, full affected-account balance recalculation, `lockAccounts`, multi-allocation `BR-07 v1.1` guard, full split-allocation `TransactionCorrectionModal`, and atomic `TransactionAuditLog` with monotonic `sequence_number`) and `F-19` (6-field `GET /api/admin/users`, distinct `PATCH /api/admin/users/:id/status` response contract, fail-closed `authGuard`, Last Active Admin safeguard, and `AdminUserDirectoryPage`) to **Merged on `staging-lab5`**. |
| `v2.3-wp12` | **WP-12 (`F-17` & `F-18`) Part C Implemented & CI-Verified on PR #66** | 2026-11-28 | `WP-12` / [Issue #60](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/60) / [PR #66](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/66) (Implementation SHA `e23416a9fd3f3d8326e6e60799fb2bed9e3c5c2f`, `staging-lab5` Merge SHA `5c687a6262d8b781ef6309a25c7092fa8c6c80ed`) | Implemented & CI-verified `F-17` & `F-18` on `staging-lab5` ([Main CI #311](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/46109538015), [C-01 #165](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/46109542107), `548/548` backend incl. Live PG16, `104/104` client) prior to `main` release. |
| `v0.2.0-sprint2-rc` | **Part E Release, Cloud Run Deployment & Live Demo Completed** | 2026-11-28 | `WP-12` / [Issue #60](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/60) / [PR #67](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/67) (`467eb4c8a7155c822fbaab8e1b4a52f9d5ae3ade`, Tag `v0.2.0-sprint2-rc`) | Merged `staging-lab5` (`WP-08`..`WP-12`) into `main` at `467eb4c8a7155c822fbaab8e1b4a52f9d5ae3ade` (promoting `v2.3-wp12` to `main` release candidate), passed [Main CI #315](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/46151836583), deployed to GCP Cloud Run via [Deploy demo #13](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/46151836654) (`whatsss-00030-k42` at https://whatsss-sipqw4logq-as.a.run.app), verified `SMOKE-LIVE-01`..`04` and `DEMO-LIVE-01`..`03` (16 screenshots + `deliverable-2-report.pdf`). |
| `v2.4-part-e` | **Central Baseline & Document Revision Separation (Merged)** | 2026-11-29 | [PR #68](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/68) (`69c0086`) | Separates Product Release (`v0.2.0-sprint2-rc`) from each controlled document's independent revision identifier in the Central Documentation Baseline table below. |
| `v2.5-wp13` | **WP-13 Final Three-Sprint Verification, Password-Log Check & Full Non-Author Live UAT (Merged)** | 2026-12-04 | `WP-13` / [Issue #69](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/69) / [PR #71](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/71) (`58564ee` $\rightarrow$ `main` [PR #73](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/73) `084050b`; impl `12ca0a3`, log hardening `968d41f`) | Adds `TEST-FINAL-E2E-01`, `TEST-FINAL-SEC-01`, & zero-mock Live PG16 `TEST-AUTH-04-LOG` (`551/551` backend incl. `93` Live PG16, `104/104` frontend), adds `final-uat-and-retest.md` (`v1.3-wp13` incl. `@Apichaya251400`'s live Cloud Run UAT across `F-14`..`F-19`), and synchronizes the Central Documentation Baseline. |
| `v2.6-wp14` | **Final Production Release (`v1.0.0-final`) & Central Documentation Baseline Sync** | 2026-12-10 | `WP-14` / [Issue #70](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/70) / [PR #74](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/74) (`d728e61`, Tag `v1.0.0-final`) & [PR #76](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/76) (`a92d0d2`) | Updates Central Documentation Baseline and Status Definitions to reflect deployed `v1.0.0-final` (`d728e61`, CI `48374888367`, Deploy `48374888284`), merged PR `#71`–`#76`, and Final Delivery report (`docs/final-delivery/cpe334-final-project-delivery.md`). |

### Document Versioning Policy & Central Documentation Baseline
* **Policy:** Each controlled document maintains its own independent revision identifier (`vX.Y[-tag]`) in its Document Revision History table, separate from the **Product Release Version** (`v1.0.0-final`, `d728e61c37a310ee50a9e474f8ba9418d1a17341`, superseding `v0.2.0-sprint2-rc` `467eb4c`). Documentation-only synchronization commits separate the **Verified Release/Implementation SHA** (`d728e61c37a310ee50a9e474f8ba9418d1a17341` on `main`, with `WP-13` suite SHAs `12ca0a3` & `968d41f`) from the documentation branch commit and never self-reference uncreated commit SHAs.

| Document | Document Revision | Deployed Release Baseline | Effective WP / PR | Verified Implementation / Release SHA | Last Updated |
|---|---|---|---|---|---|
| [`docs/final-delivery/cpe334-final-project-delivery.md`](final-delivery/cpe334-final-project-delivery.md) | `v1.1-final-sync` | **`v1.0.0-final`** | `WP-14` / [PR #76](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/76) (`a92d0d2`) + Final Sync PR | `d728e61c37a310ee50a9e474f8ba9418d1a17341` (CI `48374888367`, Deploy `48374888284`) | 2026-12-10 |
| [`docs/srs.md`](srs.md) | `v2.4-wp14` | **`v1.0.0-final`** | `WP-13` ([PR #71](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/71)) & `WP-14` ([PR #74](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/74), [PR #76](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/76)) | `d728e61c37a310ee50a9e474f8ba9418d1a17341` (`WP-13`: `12ca0a3`, `968d41f`; hist. `467eb4c`) | 2026-12-10 |
| [`docs/features.md`](features.md) | `v2.6-wp14` | **`v1.0.0-final`** | `WP-13` ([PR #71](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/71)) & `WP-14` ([PR #74](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/74), [PR #76](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/76)) | `d728e61c37a310ee50a9e474f8ba9418d1a17341` (`WP-13`: `12ca0a3`, `968d41f`; hist. `467eb4c`) | 2026-12-10 |
| [`docs/system-sds.md`](system-sds.md) | `v2.4-wp14` | **`v1.0.0-final`** | `WP-13` ([PR #71](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/71)) & `WP-14` ([PR #74](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/74), [PR #76](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/76)) | `d728e61c37a310ee50a9e474f8ba9418d1a17341` (`WP-13`: `12ca0a3`, `968d41f`; hist. `467eb4c`) | 2026-12-10 |
| [`docs/traceability.md`](traceability.md) | `v2.6-wp14` | **`v1.0.0-final`** | `WP-13` ([PR #71](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/71)) & `WP-14` ([PR #74](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/74), [PR #76](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/76)) | `d728e61c37a310ee50a9e474f8ba9418d1a17341` (`WP-13`: `12ca0a3`, `968d41f`; hist. `467eb4c`) | 2026-12-10 |
| [`docs/sprints/sprint-2/test-specification.md`](sprints/sprint-2/test-specification.md) | `v2.6-wp14` | **`v1.0.0-final`** | `WP-13` ([PR #71](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/71)) & `WP-14` ([PR #74](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/74)) | `d728e61c37a310ee50a9e474f8ba9418d1a17341` (`WP-13`: `12ca0a3`, `968d41f`; hist. `467eb4c`) | 2026-12-10 |
| [`docs/sprints/sprint-3/feature-contracts.md`](sprints/sprint-3/feature-contracts.md) | `v3.4-wp14` | **`v1.0.0-final`** | `WP-12` ([PR #67](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/67), [PR #68](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/68)) & `WP-14` ([PR #74](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/74), [PR #76](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/76)) | `d728e61c37a310ee50a9e474f8ba9418d1a17341` (hist. `467eb4c`) | 2026-12-10 |
| [`docs/sprints/sprint-3/final-uat-and-retest.md`](sprints/sprint-3/final-uat-and-retest.md) | `v1.4-wp14` | **`v1.0.0-final`** | `WP-13` ([PR #71](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/71)) & `WP-14` ([PR #74](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/74), [PR #76](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/76)) | `d728e61c37a310ee50a9e474f8ba9418d1a17341` (`WP-13`: `12ca0a3`, `968d41f`; hist. `467eb4c`) | 2026-12-10 |
| [`docs/sprints/sprint-2/deliverable-2-report.md`](sprints/sprint-2/deliverable-2-report.md) | `v1.1-part-e` *(Historical Deliverable 2 Snapshot)* | `v0.2.0-sprint2-rc` | `WP-12` / [PR #68](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/68) (`69c0086`) | `467eb4c8a7155c822fbaab8e1b4a52f9d5ae3ade` | 2026-11-29 |

---

## 1. Purpose and Identification Scheme

This document establishes the authoritative Feature Inventory for Whatsss. Each feature is assigned an immutable identifier `F-XX` (where `XX` is a two-digit integer).

Features are partitioned into:
1. **Sprint 1 Core Features (`F-01` to `F-09`):** The foundational Golden Domain Journey slice implemented and verified in Deliverable 1 (`v0.1.0-sprint1`) and enhanced in Labs 5–7 (`9054b4526ceec3e4197a408b2f5d253893ab9e3d`).
2. **Sprint 2 Core Expansion Features (`F-10` to `F-16`, `F-19`):** Full account self-management, internal cash transfers, peer lending (`Loan Given`), general borrowing (`Loan Taken`), favorite/duplicate transactions, multi-criteria search/filtering, transaction corrections, and platform user directory governance.
3. **Sprint 3 Analytics & Governance Features (`F-17`, `F-18`):** Category spending distribution reports (`FR-20`) and audited correction history with soft-delete account archival lifecycle (`FR-21`).

---

## 2. Feature Inventory Matrix (`F-01` to `F-19`)

| Feature ID | Feature Name | Primary Actor | Target Sprint | Work Package & Issue | Current Status | Summary Description |
|:---:|---|:---:|:---:|---|---|---|
| **`F-01`** | **Authentication & Session** | `USER`, `ADMIN` | **Sprint 1** | `WP-01` (#2) | **Implemented & Verified** (`9054b45`) | User login, logout, and current user identity/role verification via `HttpOnly` cookies (`AC-01-1`..`5`). |
| **`F-02`** | **Authorization & Privacy** | `USER`, `ADMIN` | **Sprint 1 + Lab 6** | `WP-01` (#2), Lab 6 (#37) | **Implemented & Verified** (`9054b45`) | Backend tenancy isolation (`BR-01`), CSRF/CORS/Content-Type guards, and case-insensitive `ADMIN` financial privacy enforcement (`BR-10`, `DEF-OUT-01`, `AC-02-1`..`4`). |
| **`F-03`** | **Opening Balance** | `USER` | **Sprint 1** | `WP-02` (#3) | **Implemented & Verified** (`9054b45`) | Record starting balance on eligible accounts prior to first transaction; atomic lock on first transaction (`BR-02`, `AC-03-1`..`4`). |
| **`F-04`** | **Income Transaction** | `USER` | **Sprint 1** | `WP-03` (#4) | **Implemented & Verified** (`9054b45`) | Record salary received into bank account with date; updates cash balance and income summary (`BR-03`, `AC-04-1`..`2`). |
| **`F-05`** | **Credit Card Purchase** | `USER` | **Sprint 1** | `WP-04` (#5) | **Implemented & Verified** (`9054b45`) | Record purchase charged to credit card with date; increases debt and expense summary (`BR-04`, `AC-05-1`..`3`). |
| **`F-06`** | **Multiple Allocations** | `USER` | **Sprint 1** | `WP-04` (#5) | **Implemented & Verified** (`9054b45`) | Split credit purchase into Dining & Grocery lines; validates allocation sum equals total (`BR-05`, `BR-06`, `AC-06-1`..`3`). |
| **`F-07`** | **Credit Card Repayment** | `USER` | **Sprint 1 + Lab 7** | `WP-05` (#6), Lab 7 (#47..#50) | **Implemented & Verified** (`9054b45`) | Repay credit card (`subtype: CREDIT_CARD`) from bank account; enforces `BR-07 v1.1` minimum repayment floor (`max(500.00, 10%)`), `<500` full settlement, `100.00 THB` partial cash reserve, `ZERO_OUTSTANDING_DEBT`, and expense exclusion (`BR-08`, `AC-07-1`..`10`). |
| **`F-08`** | **Balance & Summary** | `USER` | **Sprint 1** | `WP-06` (#7) | **Implemented & Verified** (`9054b45`) | Real-time deterministic computation of bank balance, credit debt, total income, and total expenses (`AC-08-1`). |
| **`F-09`** | **Transaction History** | `USER` | **Sprint 1** | `WP-06` (#7) | **Implemented & Verified** (`9054b45`) | Display chronological list of persisted user transactions and allocation splits across restarts (`AC-09-1`..`2`). |
| **`F-10`** | **Account Creation & Management** | `USER` | **Sprint 2** | `WP-08` ([Issue #56](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/56) / [PR #62](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/62)) | **Released & Deployed on `main` (`v0.2.0-sprint2-rc`, `467eb4c`, Main CI #315; hist. `WP-08` / [PR #62](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/62) `10f33c0`)** | User custom creation and renaming of accounts across all 5 types (`CASH`, `LOAN_TAKEN` with `CREDIT_CARD`/`GENERAL_LOAN` subtype, `LOAN_GIVEN`, `INCOME`, `EXPENSE`) with normalized case-insensitive uniqueness (`409 DUPLICATE_ACCOUNT_NAME`, `AC-10-1`..`3`). |
| **`F-11`** | **Internal Cash Transfer** | `USER` | **Sprint 2** | `WP-08` ([Issue #56](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/56) / [PR #62](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/62)) | **Released & Deployed on `main` (`v0.2.0-sprint2-rc`, `467eb4c`, Main CI #315; hist. `WP-08` / [PR #62](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/62) `10f33c0`)** | Atomic transfer between user's own `CASH` accounts under row locks without affecting income/expense summaries (`BR-02`, `AC-11-1`..`4`). |
| **`F-12`** | **Loan Given & Recovery** | `USER` | **Sprint 2** | `WP-09` ([Issue #57](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/57) / [PR #65](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/65)) | **Released & Deployed on `main` (`v0.2.0-sprint2-rc`, `467eb4c`, Main CI #315; hist. `WP-09` / [PR #65](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/65))** | Track money lent to third parties (`LOAN_GIVEN` disbursement) and subsequent repayment recoveries without affecting income/expense summaries (`BR-08`, `AC-12-1`..`4`). |
| **`F-13`** | **General Loan Taken & Repayment** | `USER` | **Sprint 2** | `WP-09` ([Issue #57](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/57) / [PR #65](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/65)) | **Released & Deployed on `main` (`v0.2.0-sprint2-rc`, `467eb4c`, Main CI #315; hist. `WP-09` / [PR #65](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/65))** | Track money borrowed (`LOAN_TAKEN`, `subtype: GENERAL_LOAN`) and principal repayments cleanly separated from Credit Card `F-07` (`BR-07 v1.1`, `BR-08`, `AC-13-1`..`4`). |
| **`F-14`** | **Favorite & Duplicate Transactions** | `USER` | **Sprint 2** | `WP-10` ([Issue #58](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/58) / [PR #63](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/63)) | **Released & Deployed on `main` (`v0.2.0-sprint2-rc`, `467eb4c`, Main CI #315; hist. `WP-10` / [PR #63](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/63) `b7b9f16`)** | Toggle `is_favorite` on transactions and duplicate existing transactions (new UUID, fresh timestamps, `is_favorite = false`, `0` copied audit logs, live rule re-validation; `FR-16`, `FR-17`, `AC-14-1`..`3`; Mock `11/11`, Live PG16 `8/8` CI, UI `10/10`). |
| **`F-15`** | **Transaction Search & Filtering** | `USER` | **Sprint 2** | `WP-10` ([Issue #58](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/58) / [PR #63](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/63)) | **Released & Deployed on `main` (`v0.2.0-sprint2-rc`, `467eb4c`, Main CI #315; hist. `WP-10` / [PR #63](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/63) `b7b9f16`)** | Query transactions by `startDate`, `endDate`, `accountId`, `categoryId`, `form`, semantic `type`, `favorite`, and keyword `q` with 5-type UI classification, 8-case cashflow `+/-` signs, and filtered empty state (`FR-18`, `AC-15-1`..`3`; Mock `11/11`, Live PG16 `8/8` CI, UI `10/10`). |
| **`F-16`** | **Transaction Corrections** | `USER` | **Sprint 2** | `WP-11` ([Issue #59](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/59) / [PR #64](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/64)) | **Released & Deployed on `main` (`v0.2.0-sprint2-rc`, `467eb4c`, Main CI #315; hist. `WP-11` / [PR #64](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/64) `f3cd70b`)** | Atomically update transaction amount, date, description, and split allocations (change target, add/remove lines) under row locks with explicit `LOAN_TAKEN` subtype validation, full affected-account balance recalculation, `lockAccounts`, multi-allocation `BR-07 v1.1` guard, and immutable `TransactionAuditLog` snapshot creation ordered by monotonic `sequence_number` (`AC-16-1`..`4`). |
| **`F-17`** | **Category Spending Summaries & Reports** | `USER` | **Sprint 3** | `WP-12` ([Issue #60](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/60) / [PR #67](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/67)) | **Released & Deployed on `main` (`v0.2.0-sprint2-rc`, `467eb4c`, Main CI #315, Deploy #13)** | Period-filtered category spending totals, transaction counts, and `ROUND_HALF_UP` percentage shares excluding transfers, repayments, and loans (`FR-20`, `BR-02`, `BR-08`, `AC-17-1`..`3`). |
| **`F-18`** | **Audited Correction History & Archival** | `USER` | **Sprint 3** | `WP-12` ([Issue #60](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/60) / [PR #67](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/67)) | **Released & Deployed on `main` (`v0.2.0-sprint2-rc`, `467eb4c`, Main CI #315, Deploy #13)** | Reverse-chronological (`sequence_number DESC`, decimal string `BIGINT`-safe, fallback `created_at DESC, id DESC`), append-only (`onDelete: Restrict`) correction audit trail with snapshot allocations and zero-balance account archival lifecycle (`422 ACCOUNT_BALANCE_NON_ZERO`, `422 ACCOUNT_ARCHIVED`, `FR-21`, `AC-18-1`..`3`). |
| **`F-19`** | **Platform User Directory & Governance** | `ADMIN` | **Sprint 2** | `WP-11` ([Issue #59](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/59) / [PR #64](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/64)) | **Released & Deployed on `main` (`v0.2.0-sprint2-rc`, `467eb4c`, Main CI #315; hist. `WP-11` / [PR #64](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/64) `f3cd70b`)** | Administrator inspection of 6-field non-financial user directory (`FR-03`) and fail-closed `is_active` access governance (`FR-04`, `403 ACCOUNT_DISABLED`, `503 AUTH_STATE_UNVERIFIABLE`, Last Active Admin safeguard, `BR-10`, `AC-19-1`..`4`). |

---

## 3. Sprint 1 Feature Specifications (`F-01` to `F-09`)

### Feature F-01: Authentication & Session
* **User Goal:** As a user or admin, I want to authenticate securely and terminate my session so my identity is verified.
* **Scope (Sprint 1):** Login with credentials, secure `HttpOnly` cookie session management, idempotent logout, and identity resolution endpoint (`/api/auth/me`).
* **Linked Requirements & ACs:** `FR-01`, `FR-02`, `NFR-SEC-01`, `BR-09`, `AC-01-1`..`AC-01-5`.

### Feature F-02: Authorization & Privacy
* **User Goal:** As a user, I want my financial records completely isolated from other users and platform administrators.
* **Scope (Sprint 1 + Lab 6):** Backend tenancy check (`404 NOT_FOUND`), case-insensitive `roleGuard.ts` rejecting `ADMIN` access to financial routes (`403 ADMIN_FINANCIAL_ACCESS_FORBIDDEN`, `DEF-OUT-01`), CSRF Origin/Referer validation, CORS preflight, and JSON Content-Type guard.
* **Linked Requirements & ACs:** `BR-01`, `BR-09`, `BR-10`, `NFR-SEC-02`, `AC-02-1`..`AC-02-4`.

### Feature F-03: Opening Balance
* **User Goal:** As a user, I want to set an initial starting balance on my bank account before recording transactions.
* **Scope (Sprint 1):** Record opening balance on unlocked accounts; lock balance atomically upon first committed transaction; exclude opening balance from income/expense calculations.
* **Linked Requirements & ACs:** `FR-05`, `BR-02`, `NFR-DATA-01`, `AC-03-1`..`AC-03-4`.

### Feature F-04: Income Transaction
* **User Goal:** As a user, I want to record my received salary into my bank account.
* **Scope (Sprint 1):** Record salary inflow with date; update receiving bank balance and income summary.
* **Linked Requirements & ACs:** `FR-06`, `BR-03`, `NFR-DATA-01`, `AC-04-1`..`AC-04-2`.

### Feature F-05: Credit Card Purchase
* **User Goal:** As a user, I want to record an expense transaction charged to my credit card.
* **Scope (Sprint 1):** Record credit charge with date; increase credit card liability balance and expense summary.
* **Linked Requirements & ACs:** `FR-07`, `BR-04`, `NFR-DATA-01`, `AC-05-1`..`AC-05-3`.

### Feature F-06: Multiple Allocations
* **User Goal:** As a user, I want to split a single credit card purchase into Dining and Grocery allocations.
* **Scope (Sprint 1):** Multi-line split allocation engine; strictly enforce that $\sum \text{allocation} = \text{total}$ and reject duplicate categories.
* **Linked Requirements & ACs:** `FR-08`, `BR-05`, `BR-06`, `AC-06-1`..`AC-06-3`.

### Feature F-07: Credit Card Repayment
* **User Goal:** As a user, I want to pay off my credit card balance from my bank account.
* **Scope (Sprint 1 + Lab 7 `BR-07 v1.1`):** Transfer funds from `CASH` to Credit Card (`LOAN_TAKEN`, `subtype: CREDIT_CARD`); enforce minimum repayment floor (`max(500.00, 10%)` or full settlement for `< 500.00`), `100.00 THB` partial cash reserve (with full-settlement exemption), and zero-debt rejection (`422 ZERO_OUTSTANDING_DEBT`); exclude from expenses (`BR-08`).
* **Linked Requirements & ACs:** `FR-09`, `BR-07` (`BR-07 v1.1`), `BR-08`, `AC-07-1`..`AC-07-10`.

### Feature F-08: Balance & Summary
* **User Goal:** As a user, I want to view my current bank balance, outstanding debt, and total income and expenses.
* **Scope (Sprint 1):** Computed summaries derived deterministically from persisted transactions.
* **Linked Requirements & ACs:** `FR-10`, `BR-02`, `BR-08`, `AC-08-1`.

### Feature F-09: Transaction History
* **User Goal:** As a user, I want to inspect all my recorded transactions and their allocation breakdowns.
* **Scope (Sprint 1):** Query and display historical transactions and allocations belonging to the authenticated user with durability across restarts.
* **Linked Requirements & ACs:** `FR-11`, `NFR-DATA-01`, `AC-09-1`..`AC-09-2`.

---

## 4. Sprint 2 Feature Specifications (`F-10` to `F-16`, `F-19` — Detailed Contracts in `docs/sprints/sprint-2/feature-contracts.md`)

### Feature F-10: Account Creation & Management (`WP-08` / Issue #56)
* **User Goal:** As a user, I want to create and rename custom accounts across all five account types (`CASH`, `LOAN_TAKEN`, `LOAN_GIVEN`, `INCOME`, `EXPENSE`).
* **Scope (Sprint 2):** `POST /api/accounts` and `PATCH /api/accounts/:id` with trimmed/collapsed whitespace normalization, case-insensitive uniqueness per user (`409 DUPLICATE_ACCOUNT_NAME`), and `AccountSubtype` (`CREDIT_CARD` vs. `GENERAL_LOAN`) support.
* **Linked Requirements & ACs:** `FR-12`, `BR-01`, `BR-02`, `BR-10`, `AC-10-1`..`AC-10-3`.

### Feature F-11: Internal Cash Transfer (`WP-08` / Issue #56)
* **User Goal:** As a user, I want to transfer funds between my own cash/bank accounts without inflating my income or expense summaries.
* **Scope (Sprint 2):** `POST /api/transactions/transfer` executing atomically under sorted `SELECT ... FOR UPDATE` row locks, conserving net cash and excluding transfers from income/expense (`BR-02`).
* **Linked Requirements & ACs:** `FR-13`, `BR-01`, `BR-02`, `BR-10`, `AC-11-1`..`AC-11-4`.

### Feature F-12: Loan Given & Recovery (`WP-09` / Issue #57)
* **User Goal:** As a user, I want to record money lent to others and track principal recoveries back into my cash account.
* **Scope (Sprint 2):** `POST /api/transactions/loan-given` and `POST /api/transactions/loan-recovery` updating `CASH` and `LOAN_GIVEN` receivable balances atomically while excluding loan principal flows from income/expense (`BR-08`).
* **Linked Requirements & ACs:** `FR-14`, `BR-01`, `BR-08`, `BR-10`, `AC-12-1`..`AC-12-4`.

### Feature F-13: General Loan Taken & Repayment (`WP-09` / Issue #57)
* **User Goal:** As a user, I want to record general borrowed money and principal repayments separately from credit card bills.
* **Scope (Sprint 2):** `POST /api/transactions/loan-borrowing` and `POST /api/transactions/loan-repayment` on `LOAN_TAKEN` accounts with `subtype: GENERAL_LOAN`, excluded from income/expense (`BR-08`) and separated from Credit Card `F-07` (`BR-07 v1.1`).
* **Linked Requirements & ACs:** `FR-15`, `BR-01`, `BR-07 v1.1`, `BR-08`, `BR-10`, `AC-13-1`..`AC-13-4`.

### Feature F-14: Favorite & Duplicate Transactions (`WP-10` / Issue #58)
* **User Goal:** As a user, I want to bookmark frequent transactions as favorites and duplicate an existing transaction for rapid entry.
* **Scope (Sprint 2):** `PATCH /api/transactions/:id/favorite` and `POST /api/transactions/:id/duplicate` (generating a new UUID and fresh timestamps, `is_favorite = false`, `0` copied audit logs, and full live domain re-validation).
* **Linked Requirements & ACs:** `FR-16`, `FR-17`, `BR-01`, `BR-05`, `BR-06`, `BR-07 v1.1`, `AC-14-1`..`AC-14-3`.

### Feature F-15: Transaction Search & Filtering (`WP-10` / Issue #58)
* **User Goal:** As a user, I want to search and filter my transaction history by date range, account, category, type, favorite status, and keyword.
* **Scope (Sprint 2):** Enhanced `GET /api/transactions` supporting `startDate`, `endDate`, `accountId`, `categoryId`, `form`, semantic `type` (`INCOME | EXPENSE | REPAYMENT | TRANSFER | LOAN`), `favorite`, and keyword `q`.
* **Linked Requirements & ACs:** `FR-18`, `BR-01`, `BR-10`, `AC-15-1`..`AC-15-3`.

### Feature F-16: Transaction Corrections (`WP-11` / Issue #59)
* **User Goal:** As a user, I want to adjust a previously recorded transaction while preserving ledger balance integrity and an audit trail.
* **Scope (Sprint 2):** `PUT /api/transactions/:id` under row locks with split sum validation (`BR-06`), resulting balance/debt validation, and mutual all-or-nothing atomic insertion of a `TransactionAuditLog` snapshot.
* **Linked Requirements & ACs:** `FR-19`, `BR-01`, `BR-06`, `BR-07 v1.1`, `BR-10`, `AC-16-1`..`AC-16-4`.

### Feature F-19: Platform User Directory & Governance (`WP-11` / Issue #59)
* **User Goal:** As a platform administrator, I want to view the registered user directory and enable/disable user access without accessing private user financial records.
* **Scope (Sprint 2):** `GET /api/admin/users` (zero financial data per `BR-10`), `PATCH /api/admin/users/:id/status`, and fail-closed `is_active` verification in `authGuard.ts` (`403 ACCOUNT_DISABLED` / `503 AUTH_STATE_UNVERIFIABLE`).
* **Linked Requirements & ACs:** `FR-03`, `FR-04`, `BR-09`, `BR-10`, `NFR-SEC-01`, `NFR-SEC-02`, `AC-19-1`..`AC-19-4`.

---

## 5. Sprint 3 Feature Specifications (`F-17` to `F-18` — Detailed Contracts in `docs/sprints/sprint-3/feature-contracts.md`)

### Feature F-17: Category Spending Summaries & Reports (`WP-12` / Issue #60)
* **User Goal:** As a user, I want to inspect category-wise expense totals, transaction counts, and percentage distributions over a chosen date range.
* **Scope (Sprint 3):** `GET /api/reports/categories?startDate=...&endDate=...` (`startDate` and `endDate` are the API query parameters; `period.start_date` and `period.end_date` are response metadata and `period` is a UI-level selector, not an API query parameter) with `ROUND_HALF_UP` percentage shares and strict exclusion of opening balances, transfers, repayments, and loans (`BR-02`, `BR-08`).
* **Linked Requirements & ACs:** `FR-20`, `BR-01`, `BR-02`, `BR-08`, `BR-10`, `AC-17-1`..`AC-17-3`.

### Feature F-18: Audited Correction History & Archival (`WP-12` / Issue #60)
* **User Goal:** As a user, I want to inspect the immutable revision history of corrected transactions and archive unused zero-balance accounts.
* **Scope (Sprint 3):** `GET /api/transactions/:id/audit-history` (reverse-chronological `sequence_number DESC` with `created_at DESC, id DESC` fallback, append-only with `onDelete: Restrict`) and `PATCH /api/accounts/:id/archive` (enforcing `422 ACCOUNT_BALANCE_NON_ZERO` on non-zero `CASH`/`LOAN_TAKEN`/`LOAN_GIVEN` accounts, `400 INVALID_ARCHIVE_PAYLOAD` on invalid payload, and `422 ACCOUNT_ARCHIVED` across all transaction creation/duplication/correction workflows).
* **Linked Requirements & ACs:** `FR-21`, `BR-01`, `BR-10`, `NFR-DATA-01`, `AC-18-1`..`AC-18-3`.

---

## 6. Sprint 2 Feature Completion Table (`WP-08`..`WP-11`)

| Work Package | Feature IDs | Implementation Status | Test Status | Merge Status | PR Reference | Actual Merge SHA (`staging-lab5`) | Tested Implementation SHA | CI Evidence |
|---|---|---|---|---|---|---|---|---|
| **`WP-08`** (#56) | `F-10`, `F-11` | **Completed** | **Passed** (`TEST-ACC-01`..`05`, `TEST-XFER-01`..`06`) | **Merged (`staging-lab5` & `main`)** | [PR #62](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/62) | `10f33c0641d96d16cf0addcc07b4fb13e3111142` | `5e31264c7a08a21b7379e0eda7d20583f2cd395a` | [Main CI #279 (`45961894238`)](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/45961894238) |
| **`WP-09`** (#57) | `F-12`, `F-13` | **Completed** | **Passed** (`TEST-LOAN-GIVEN-01`..`05`, `TEST-LOAN-TAKEN-01`..`05`) | **Merged (`staging-lab5` & `main`)** | [PR #65](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/65) | `8b015478d530c930a02fc8f006599fc985578b90` | `795ef8884665d65b08c31a4280471120b89ccccf` | [Main CI #281 (`45990625475`)](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/45990625475) |
| **`WP-10`** (#58) | `F-14`, `F-15` | **Completed** | **Passed** (`TEST-FAV-01`..`05`, `TEST-SRCH-01`..`06`) | **Merged (`staging-lab5` & `main`)** | [PR #63](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/63) | `b7b9f16bc0d92b4e0528b419dbd72a9d3bbca0a7` | `805524297891c2632436088f1c66e8c41bd04476` | [Main CI #282 (`45998344358`)](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/45998344358) |
| **`WP-11`** (#59) | `F-16`, `F-19` | **Completed** | **Passed** (`TEST-CORR-01`..`07`, `TEST-ADMIN-01`..`06`) | **Merged (`staging-lab5` & `main`)** | [PR #64](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/64) | `f3cd70bfeb34dca10057d7dedd9859d6262fcaf8` | `d34e46f02d4dd9310844a9e85da7e6618bdde53a` | [Main CI #299 (`46040062231`)](https://github.com/Pilaiwan3492/Whatsss-PMandELS/actions/runs/46040062231) |

---

## 7. Standard Work Status Definitions

| Status Label | Meaning |
|---|---|
| **Completed** | Scope implemented, automated/manual verification passed, and required deliverable artifacts produced. |
| **Implemented (Pending Verification)** | Code or documentation written on a feature/PR branch, awaiting CI execution or live verification. |
| **Merged on `staging-lab5`** | PR peer-reviewed, CI-verified, and merged into `staging-lab5` (`PR #62`..`PR #66`), prior to `main` release. |
| **Released & Deployed** | Merged to `main` (`d728e61c37a310ee50a9e474f8ba9418d1a17341`, `v1.0.0-final`, superseding `v0.2.0-sprint2-rc` `467eb4c`), CI passed, and deployed to Cloud Run with live verification evidence. |
| **Pending** | Work, review, or acceptance sign-off action not yet completed (e.g., an open PR awaiting teammate review & merge or final [Issue #70](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/70) acceptance review before course submission). |
| **Not Verified** | Capability or operational control exists or is configured, but no verification test/drill has been executed (e.g., Cloud SQL backup/PITR restore). |
| **Proposal Pending Approval** | Proposed requirement (e.g., `NFR-DATA-02`) documented for future evaluation; not yet an approved baseline requirement. |
