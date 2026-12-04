# AI-Use Declaration

> **Course:** CPE 334 Introduction to Software Engineering in the Age of AI Agents  
> **Project:** Whatsss — Personal Finance Management Web Application (Theme 7)  
> **Team Members:** Pilaiwan Churdchu (`67070503492`, `@Pilaiwan3492`), Aphichaya Klinhual (`67070503447`, `@Apichaya251400`)  
> **Assessment Scope:** Sprints 1–3, Labs 5–7, and Final Project Delivery (`v1.0.0-final`)  
> **Document Version:** `v2.0-final-prep` (`Refs #70`)

---

## 1. Declared AI Tools & Coding Assistants

* **Antigravity AI Coding Assistant (Google Gemini Models):** Assisted with repository scaffolding, TypeScript/React/Express/Prisma implementation drafts, Vitest/Supertest test generation, CI/CD workflow refinement, and engineering documentation formatting.
* **ChatGPT (OpenAI):** Assisted team members with requirements auditing, boundary-case analysis, code review checklists, and documentation consistency checks.

---

## 2. Summary of AI Assistance & Human Verification Across Sprints 1–3

| Engineering Activity | AI Assistance Used | Human Verification & Oversight Performed | Teammate Peer Review & CI Verification |
|---|---|---|---|
| **Requirements, Contracts & Traceability (`docs/srs.md`, `features.md`, `system-sds.md`, `feature-contracts.md`, `traceability.md`)** | Drafted structured SRS/SDS sections, API contract tables, schema evolution plans, and traceability matrix updates across Sprint 1 (`PR #1`), Lab 7 (`PR #51`), Sprint 2/3 (`PR #61`), and Final Delivery (`PR #71`). | Both students calibrated Theme 7 domain rules (`BR-01`..`BR-10`), verified `NFR-DATA-01` vs `NFR-DATA-02` scope honesty, and ensured zero silent deletion of baseline requirements. | Peer-reviewed on GitHub (`PR #1`, `#51`, `#61`, `#68`, `#71`) with substantive comments and corrections prior to merge. |
| **Backend & Frontend Implementation (`server/src/`, `client/src/`)** | Generated initial boilerplate and refactoring proposals for Express controllers/services, Prisma atomic transactions, row-locking (`FOR UPDATE`), and React/Bootstrap UI views (`F-01`..`F-19`). | Students manually inspected all financial math (split allocation, `BR-07 v1.1` repayment bounds, `BR-08` exclusion, `BIGINT`/decimal serialization), RBAC (`roleGuard`), and tenant isolation (`404` concealment). | Every implementation PR (`#8`–`#13`, `#43`, `#52`–`#53`, `#62`–`#66`) underwent reciprocal teammate review and passed all automated CI checks. |
| **Automated Testing & TDD (`server/tests/`, `client/src/**/*.test.tsx`)** | Assisted in drafting unit, mocked integration, Live PostgreSQL 16 integration, and cross-sprint E2E/security test cases (`TEST-REPAY-07..16`, `TEST-FINAL-E2E-01`, `TEST-FINAL-SEC-01`, `TEST-AUTH-04-LOG`). | Students executed Red/Green TDD cycles (`DEF-OUT-01` in `PR #43`, `BR-07 v1.1` in `PR #52`), hardened negative assertions, and verified zero skipped/disabled required tests. | Verified by GitHub Actions CI (`ci.yml` + `ci-docker.yml`) on every commit with real PostgreSQL 16 execution. |
| **Containerization, CI/CD & Cloud Run (`Dockerfile`, `docker-compose.yml`, `.github/workflows/`, `deploy/`)** | Assisted with multi-stage Dockerfile optimization, GitHub Actions workflow steps, `deploy/release.sh` JSON parsing fallback, and HTTPS-enforced `deploy/smoke_test.py`. | Students manually configured GCP Cloud Run, Cloud SQL, Artifact Registry, Secret Manager, and verified live post-deployment smoke tests and persistence across restarts. | Verified via live GitHub Actions Deploy runs and Check C-03 clean-clone container probes. |
| **Final Delivery Report & Process Evidence (`docs/final-delivery/`, `README.md`, `contribution-log.md`)** | Assisted in organizing release history, Issue/PR chain summaries, defect/debt register tables, and reproducible setup instructions. | Students cross-checked every commit SHA, PR number, CI run ID, UAT record, and defect status against live GitHub and GCP Cloud Run evidence. | Peer-reviewed on `WP-14` PRs prior to `v1.0.0-final` release and LEB2 submission. |

---

## 3. Student Ownership & Integrity Statement

Both team members affirm that:
1. All AI-generated code, tests, configurations, and documentation were treated strictly as drafts until critically reviewed, executed, and validated by the authoring student and peer-reviewed by the teammate.
2. No test result, CI run, UAT sign-off, or deployment evidence has been fabricated; every cited result corresponds to genuine execution recorded in GitHub Actions, Git history, or GCP Cloud Run.
3. Both students understand and accept full technical accountability for the delivered product (`Whatsss`) and can independently explain any requirement, design decision, security control, or test case during assessment.
