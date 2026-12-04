# Dual-Student Contribution & Peer Review Log

> **Course:** CPE 334 Introduction to Software Engineering in the Age of AI Agents  
> **Project:** Whatsss — Personal Finance Management Web Application (Theme 7)  
> **Team Members:** Pilaiwan Churdchu (`67070503492`, `@Pilaiwan3492`), Aphichaya Klinhual (`67070503447`, `@Apichaya251400`)  
> **Document Version:** `v2.1-final-prep` (`Refs #70` — verified against GitHub history up to `2026-12-05`)

---

## 1. Team Contribution Summary Across All Three Sprints & Labs 5–7

| Contributor | Role & Primary Ownership Across Sprints 1–3 | Authored Issues / PRs (Verified GitHub Records) | Peer Review & Verification Responsibilities |
|---|---|---|---|
| **Pilaiwan Churdchu**<br>Student ID: `67070503492`<br>GitHub: `@Pilaiwan3492` | **Product Baseline, Auth/Ledger Core, CD Pipeline, Maintenance (`BR-07 v1.1`), Sprint 2 Search/Corrections/Admin (`F-14`, `F-15`, `F-16`, `F-19`), Sprint 3 Reports/Audit/Archival (`F-17`, `F-18`), Final Release & Delivery (`WP-14`)** | • **Sprint 1:** PR `#1` (`bd81ca6` baseline docs), PR `#8` (`b29ba59`, `WP-01`), PR `#9` (`a53f10d`, `WP-02`), PR `#10` (`119fed2`, `WP-03`), PR `#14` (`f84e7b1`, `v0.1.0-sprint1`).<br>• **Lab 5:** PR `#30`–`#36` (`deploy.yml`, `release.sh`, `smoke_test.py`, Cloud Run CD & C-05/C-06 persistence evidence).<br>• **Lab 6:** PR `#42`, `#45`, `#46` (Partner UAT on SingSlot, defect triage, retest sign-off, Lab 6 report).<br>• **Lab 7:** PR `#51` (`c358630` `BR-07 v1.1` contract/impact/STS), PR `#52` (`7700cba` backend Red/Green TDD & Live PG16 tests), PR `#54` (`9054b45` main release).<br>• **Sprint 2:** PR `#63` (`b7b9f16`, `WP-10` `F-14`/`F-15`), PR `#64` (`f3cd70b`, `WP-11` `F-16`/`F-19`).<br>• **Sprint 3 & Release:** PR `#66` (`5c687a6`, `WP-12` `F-17`/`F-18`), PR `#67` (`467eb4c`, `v0.2.0-sprint2-rc`), PR `#68` (`69c0086`, Deliverable 2 live evidence & PDF).<br>• **Final Delivery (`WP-14`):** [Issue #70](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/70) / [PR #72](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/72) *(open preparation PR; final release `v1.0.0-final`, Cloud Run deploy, persistence check, video & PDF pending)*. | Substantive peer reviewer on `@Apichaya251400`'s PRs including Sprint 1 (`WP-04`..`WP-06` PR `#11`–`#13`), Lab 5 (`#24`–`#28`), Lab 6 (`#39`, `#41`, `#43` `DEF-OUT-01`), Lab 7 (`#53`), Sprint 2 (`#61`, `#62`, `#65` `WP-09` with `CHANGES_REQUESTED` → `APPROVED`), and `WP-13` (`PR #71` review: `CHANGES_REQUESTED` `2026-12-04T18:32:03Z` → `APPROVED` `2026-12-04T19:22:09Z`). Also executed non-author Cloud Run walkthroughs on `@Apichaya251400`'s Sprint 2 features (`F-10`..`F-13`). |
| **Aphichaya Klinhual**<br>Student ID: `67070503447`<br>GitHub: `@Apichaya251400` | **System Architecture & Security Policy, Split Allocation & Repayment Engine, Dashboard/Golden Journey UI, Docker/Cloud Readiness, Lab 6 `DEF-OUT-01` Fix, Lab 7 UI, Sprint 2 Contracts/Schema/Accounts/Transfers/Loans (`F-10`..`F-13`), Final Cross-Sprint & Access Verification (`WP-13`)** | • **Sprint 1:** PR `#11` (`2c6805c`, `WP-04`), PR `#12` (`f9d4ad8`, `WP-05`), PR `#13` (`2002ad0`, `WP-06`).<br>• **Lab 5:** PR `#24`–`#28` (Cloud-ready config, `docker-compose.yml` C-03, `ci.yml` C-01, first GCP Cloud Run deploy C-04).<br>• **Lab 6:** PR `#39`, `#41`, `#43` (`4d7fc34` `DEF-OUT-01` `roleGuard` Red/Green fix), PR `#44` (`098c28f` main release).<br>• **Lab 7:** PR `#53` (`31597de` `RepaymentForm` UI & client tests for `BR-07 v1.1`).<br>• **Sprint 2:** PR `#61` (`d42b720`, `WP-07` Sprint 2/3 contracts, schema SDS, STS), PR `#62` (`10f33c0`, `WP-08` `F-10`/`F-11` & schema migration), PR `#65` (`8b01547`, `WP-09` `F-12`/`F-13` loans).<br>• **Final Verification (`WP-13`):** [Issue #69](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/69) / [PR #71](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/71) (`TEST-FINAL-E2E-01`, `TEST-FINAL-SEC-01`, `TEST-AUTH-04-LOG`, non-author live Cloud Run UAT `F-14`..`F-19`, `final-uat-and-retest.md`, traceability sync — *merged into `staging-lab5` at `58564ee` on `2026-12-04T19:22:24Z`; CI `47407624787` passed*). | Substantive peer reviewer on `@Pilaiwan3492`'s PRs including Sprint 1 (`#1`, `#8`–`#10`, `#14`), Lab 5 (`#30`–`#36`), Lab 6 (`#42`, `#45`, `#46`), Lab 7 (`#51`, `#52`, `#54`), Sprint 2 (`#63`, `#64`), Sprint 3 (`#66` `WP-12`, `#67`, `#68`), and `WP-14` ([PR #72](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/72) — pending). |

> **Authorship & Review Transparency Note:** Git commit history has never been rewritten or falsified. Local client Git author labels (which may differ from GitHub account usernames) reflect each student's local Git environment configuration, while all Pull Request authorship, substantive peer reviews, approvals, and merges are authentically recorded under `@Pilaiwan3492` and `@Apichaya251400` on GitHub.

---

## 2. Work Package & Milestone Execution Log (`WP-01`..`WP-14`)

| WP / Lab | Sprint | Scope | Author | Reviewer | Issue / PR | Status |
|---|---|---|---|---|---|---|
| `WP-01` | Sprint 1 | Auth & RBAC (`F-01`, `F-02`) | `@Pilaiwan3492` | `@Apichaya251400` | `#2` / [PR #8](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/8) | Merged (`b29ba59`) |
| `WP-02` | Sprint 1 | Accounts & Opening Balance (`F-03`) | `@Pilaiwan3492` | `@Apichaya251400` | `#3` / [PR #9](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/9) | Merged (`a53f10d`) |
| `WP-03` | Sprint 1 | Income Transactions (`F-04`) | `@Pilaiwan3492` | `@Apichaya251400` | `#4` / [PR #10](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/10) | Merged (`119fed2`) |
| `WP-04` | Sprint 1 | Credit Card & Split Allocation (`F-05`, `F-06`) | `@Apichaya251400` | `@Pilaiwan3492` | `#5` / [PR #11](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/11) | Merged (`2c6805c`) |
| `WP-05` | Sprint 1 | Credit Card Repayment (`F-07`) | `@Apichaya251400` | `@Pilaiwan3492` | `#6` / [PR #12](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/12) | Merged (`f9d4ad8`) |
| `WP-06` | Sprint 1 | Summaries, History & Golden UI (`F-08`, `F-09`) | `@Apichaya251400` | `@Pilaiwan3492` | `#7` / [PR #13](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/13) | Merged (`2002ad0`) |
| **Lab 5** | Post-S1 | Docker, CI/CD & GCP Cloud Run | Both (`#24–28` `@Apichaya251400`, `#30–36` `@Pilaiwan3492`) | Reciprocal | `#17`–`#23` / PR `#24`–`#36` | Merged (`ba2f9dd`) |
| **Lab 6** | Post-S1 | Independent UAT & `DEF-OUT-01` Fix | Both (`#39,#41,#43–44` `@Apichaya251400`, `#42,#45–46` `@Pilaiwan3492`) | Reciprocal | `#37`, `#38`, `#40` / PR `#39`–`#46` | Merged (`69e6ac5`) |
| **Lab 7** | Maintenance | `BR-07 v1.1` Repayment Change (Backend + UI) | Both (`#51–52,#54` `@Pilaiwan3492`, `#53` `@Apichaya251400`) | Reciprocal | `#49`, `#50` / PR `#51`–`#54` | Merged (`9054b45`) |
| `WP-07` | Sprint 2 | Sprint 2 & 3 Contracts, Schema SDS & STS | `@Apichaya251400` | `@Pilaiwan3492` | `#55` / [PR #61](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/61) | Merged (`d42b720`) |
| `WP-08` | Sprint 2 | Custom Accounts (`F-10`) & Cash Transfer (`F-11`) | `@Apichaya251400` | `@Pilaiwan3492` | `#56` / [PR #62](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/62) | Merged (`10f33c0`) |
| `WP-09` | Sprint 2 | Peer Lending (`F-12`) & General Loans (`F-13`) | `@Apichaya251400` | `@Pilaiwan3492` | `#57` / [PR #65](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/65) | Merged (`8b01547`) |
| `WP-10` | Sprint 2 | Favorite/Duplicate (`F-14`) & Search/Filter (`F-15`) | `@Pilaiwan3492` | `@Apichaya251400` | `#58` / [PR #63](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/63) | Merged (`b7b9f16`) |
| `WP-11` | Sprint 2 | Corrections (`F-16`) & Admin Directory (`F-19`) | `@Pilaiwan3492` | `@Apichaya251400` | `#59` / [PR #64](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/64) | Merged (`f3cd70b`) |
| `WP-12` | Sprint 3 | Category Reports (`F-17`) & Audit/Archival (`F-18`) | `@Pilaiwan3492` | `@Apichaya251400` | `#60` / [PR #66](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/66) | Merged (`5c687a6`) |
| `WP-13` | Sprint 3 / Final | Final E2E/Access Suite, Password-Log Test, Live Cloud Run UAT (`F-14`..`F-19`), & Traceability | `@Apichaya251400` | `@Pilaiwan3492` | `#69` / [PR #71](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/71) | **Merged to `staging-lab5`** (`58564ee`, CI `47407624787`; promotion to `main` & `v1.0.0-final` pending) |
| `WP-14` | Sprint 3 / Final | Final Release (`v1.0.0-final`), Cloud Run Deploy, Persistence Verification, DoD Review, Defect/Debt Register, Reproducible Setup, Demo Video & Self-Contained Final PDF | `@Pilaiwan3492` | `@Apichaya251400` | `#70` / [PR #72](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/72) | **In Progress** (`PR #72` prep open; release, deploy, persistence, video & PDF pending) |

---

## 3. Review & Governance Principles

1. **Contracts Before Code:** Feature contracts (`feature-contracts.md`), schema designs, and test specifications (`test-specification.md`) are reviewed and merged before feature implementation begins (`PR #1`, `PR #51`, `PR #61`).
2. **Substantive Peer Review & Author Isolation:** Authors never approve their own pull requests; every feature, defect fix, and release PR undergoes teammate review with documented change requests or verification sign-off.
3. **Collective Ownership:** Both students share full responsibility for explaining any requirement, architectural decision, test case, or deployed behavior during final evaluation and demonstration.
