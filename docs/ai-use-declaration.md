# AI-Use Declaration

> **Course:** CPE 334 Introduction to Software Engineering in the Age of AI Agents  
> **Project:** Whatsss — Personal Finance Management Web Application (Theme 7)  
> **Team Members:** Pilaiwan Churdchu (`67070503492`, `@Pilaiwan3492`), Aphichaya Klinhual (`67070503447`, `@Apichaya251400`)  
> **Assessment Scope:** Sprints 1–3, Labs 5–7, and `WP-14` Final Delivery Preparation & Release Activities *(Target `v1.0.0-final` release, Cloud Run deployment, persistence re-verification, and final PDF remain in progress under [Issue #70](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/70))*  
> **Document Version:** `v2.1-final-prep` (`Refs #70`, AI-Use Declaration confirmed by `@Apichaya251400` on `PR #72`; final `v1.0.0-final` sign-off pending)

---

## 1. Declared AI Tools & Coding Assistants

* **Antigravity AI Coding Assistant (Google Gemini Models):** Assisted with repository scaffolding, TypeScript/React/Express/Prisma implementation drafts, Vitest/Supertest test scaffolding, CI/CD workflow refinement, and engineering documentation formatting.
* **ChatGPT (OpenAI):** Assisted team members with requirements auditing, boundary-case analysis, code review checklists, and documentation consistency checks.

---

## 2. Summary of AI Assistance vs. Student Implementation & Verification

| Engineering Activity | AI Assistance Used (Drafts & Proposals) | Actual Student Implementation, Oversight & Verification | Current Verification Status |
|---|---|---|---|
| **Requirements, Contracts & Traceability (`docs/srs.md`, `features.md`, `system-sds.md`, `feature-contracts.md`, `traceability.md`)** | Drafted structured SRS/SDS sections, API contract tables, schema evolution plans, and traceability matrix updates across Sprint 1 (`PR #1`), Lab 7 (`PR #51`), Sprint 2/3 (`PR #61`), and `WP-13` (`PR #71`). | Both students calibrated Theme 7 domain rules (`BR-01`..`BR-10`), verified `NFR-DATA-01` vs. `NFR-DATA-02` scope honesty, and conducted reciprocal PR reviews (`PR #1`, `#51`, `#61`, `#68`, `#71`). | `PR #1`–`#68` merged; `WP-13` (`PR #71`, `58564ee`) merged into `staging-lab5`; `WP-14` (`PR #72`) open & pending review; `v1.0.0-final` release pending. |
| **Backend & Frontend Implementation (`server/src/`, `client/src/`)** | Generated initial boilerplate and refactoring proposals for Express controllers/services, Prisma atomic transactions, row-locking (`FOR UPDATE`), and React/Bootstrap UI views (`F-01`..`F-19`). | Students authored, debugged, and manually inspected all financial math (split allocation, `BR-07 v1.1` repayment bounds, `BR-08` exclusion, `BIGINT`/decimal serialization), RBAC (`roleGuard`), and tenant isolation (`404` concealment) across `PR #8`–`#13`, `#43`, `#52`–`#53`, and `#62`–`#66`. | Implemented & merged on `main` (`v0.2.0-sprint2-rc`, `467eb4c`). |
| **Automated Testing & TDD (`server/tests/`, `client/src/**/*.test.tsx`)** | Assisted in drafting unit, mocked integration, Live PostgreSQL 16 integration, and cross-sprint E2E/security test cases. | Students executed Red/Green TDD cycles (`DEF-OUT-01` in `PR #43`, `BR-07 v1.1` in `PR #52`), hardened negative assertions, and verified `0` skipped/disabled required tests in CI (`Main CI #315` on `v0.2.0-sprint2-rc`; `WP-13` CI `47407624787` on `staging-lab5` `58564ee`). | Historical `v0.2.0-sprint2-rc` passed; `WP-13` (`PR #71`) merged into `staging-lab5` (`58564ee`, CI `47407624787`); final `main` CI on `v1.0.0-final` pending. |
| **Containerization, CI/CD & Cloud Run (`Dockerfile`, `docker-compose.yml`, `.github/workflows/`, `deploy/`)** | Assisted with multi-stage Dockerfile structure, GitHub Actions workflow steps, `deploy/release.sh`, and `deploy/smoke_test.py` drafts. | Students configured GCP Cloud Run, Cloud SQL, Artifact Registry, Secret Manager, and executed historical post-deployment smoke tests and persistence checks for Lab 5 (`ba2f9dd`) and `v0.2.0-sprint2-rc` (`Deploy demo #13`). | Historical `v0.2.0-sprint2-rc` deployed; **`v1.0.0-final` Cloud Run deploy & post-redeploy persistence verification remain PENDING (`WP-14`)**. |
| **Final Delivery Report & Process Evidence (`docs/final-delivery/`, `README.md`, `contribution-log.md`)** | Assisted in organizing release history, Issue/PR chain summaries, defect/debt register tables, and reproducible setup instructions. | Both students must independently verify every commit SHA, CI run ID, UAT record, deployment output, and report claim against GitHub and GCP Cloud Run before final submission. | **AI-Use Declaration confirmed by `@Apichaya251400` on `PR #72` (`2026-12-04T19:48:05Z`); `PR #72` final approval/merge and final `v1.0.0-final` evidence remain pending.** |

---

## 3. Human Accountability & Confirmation Status

1. **Draft-Only Rule:** All AI-generated code, tests, configurations, and documentation are treated strictly as proposals and drafts until critically reviewed, executed, and validated by the authoring student and peer-reviewed by the teammate.
2. **Independent Evidence Verification:** Every commit SHA, CI run ID, test count, UAT result, and deployment record cited in the Final Delivery Report must be independently verified by both students against actual GitHub, CI, and GCP Cloud Run records. No unverified or future result may be presented as completed.
3. **Dual-Student Accountability & Confirmation Status:** Pilaiwan Churdchu (`67070503492`, `@Pilaiwan3492`) and Aphichaya Klinhual (`67070503447`, `@Apichaya251400`) share joint technical accountability for the delivered product (`Whatsss`) and its documentation. **Formal teammate confirmation of this updated `WP-14` AI-Use Declaration has been provided by `@Apichaya251400` on [PR #72](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/72#issuecomment-7422402809) (`2026-12-04T19:48:05Z`). Final sign-off on `v1.0.0-final` remains pending.**
