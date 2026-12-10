# Sprint 1 Feature Engineering Contracts (Part E)
## Project: Whatsss — Personal Finance Management Web Application

> **Course:** CPE 334 Introduction to Software Engineering in the Age of AI Agents  
> **Semester:** 1/2026 | **Project Theme:** Theme 7 — Personal Money and Expense Logging System  
> **Deliverable:** Project Deliverable 1 (Part E: Sprint 1 Feature Engineering Contracts)  
> **Status:** Accepted Sprint 1 Baseline (`v0.1.0-sprint1`, Frozen) + Lab 7 Maintenance Amendment (`F-07` / `BR-07 v1.1`, [PR #51](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/51) / [Issue #47](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/47) **Approved & Merged** `c358630`; Backend [PR #52](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/52) / [Issue #48](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/48) **Approved & Merged** `7700cba`; Frontend & Live DB Concurrency [PR #53](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/53) / [Issue #49](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/49) **Approved & Merged** `31597de` $\rightarrow$ `main` via [PR #54](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/54) `9054b45` & `v1.0.0-final` `d728e61`; Instructor/TA Sprint 1 CR pre-approval waived per official Lab 7 Spec Sheet Change announcement)

### Document Revision History
| Version | Status | Date | Scope / Reference | Summary |
|---|---|---|---|---|
| `v0.1.0-sprint1` | **Accepted & Frozen Baseline** | 2026-11-08 | PR #14 (`f84e7b16`) | Original Sprint 1 feature contracts (`F-01`..`F-09`). |
| `v1.1-contract` | **Approved & Merged (Lab 7 Part A Contract)** | 2026-11-25 | Lab 7 / [PR #51](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/51) / [Issue #47](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/47) | Defined `BR-07 v1.1` updates to `Feature F-07` (`AC-07-7`..`AC-07-10`). Approved by `@Apichaya251400` on `2026-11-25T16:09:45Z` (Review ID `PRR_kwDOVlVi_s8AAAABaULYGA` on commit `7f068f453990b25a73dbbc8bded32dcfd5964cd9`) and merged into `staging-lab5` (`c35863052765bb1c09982f4884dcfe22bb117e43`) prior to implementation. |
| `v1.1-impl` | **Approved & Merged (Lab 7 Part B Backend)** | 2026-11-25 | Lab 7 / [PR #52](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/52) / [Issue #48](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/48) | Implemented `F-07` / `BR-07 v1.1` backend service and automated test suites. Approved by `@Apichaya251400` on `2026-11-25T19:51:58Z` (Review ID `PRR_kwDOVlVi_s8AAAABaXGj8g`) and merged into `staging-lab5` (`7700cba5d2ba75b6a99ba0edb279ce22a969d38d`). |
| `v1.1-full` | **Approved & Merged (Lab 7 Part B Frontend & Main Release)** | 2026-11-26 | Lab 7 / [PR #53](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/53) (`31597de`) & [PR #54](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/54) (`9054b45`) / [Issue #49](https://github.com/Pilaiwan3492/Whatsss-PMandELS/issues/49) | Implemented `F-07` / `BR-07 v1.1` frontend UI, boundary validation, and component tests (`RepaymentForm.tsx`, `RepaymentForm.test.tsx`: `26/26`), plus direct Request B `pg_backend_pid()` row-lock verification in `LIVE-10` (`db-repayment.test.ts`: `20/20`). Approved by `@Pilaiwan3492` (`2026-11-26T10:50:26Z`), merged to `staging-lab5` (`31597de`) and `main` (`9054b45`), and included in `v1.0.0-final` (`d728e61`). |

---

## 1. Overview & Specification Standards

This document establishes the binding engineering contracts for all nine Sprint 1 features (`F-01` through `F-09`). Each contract specifies:
* Linked Functional Requirements, Business Rules, and NFRs
* Main domain flow and preconditions
* Stable Acceptance Criteria (`AC-XX`)
* Endpoint request/response definitions, HTTP status codes, and validation rules
* Database effects and dependencies

---

## 2. Feature Engineering Contracts

### Feature F-01: Authentication & Session Lifecycle
* **Feature ID:** `F-01`
* **Linked Requirements:** `FR-01`, `FR-02`, `NFR-SEC-01`, `BR-09`
* **Preconditions:** User credentials exist in the database with salted password hash.
* **Main Workflow:**
  1. Client sends username and plaintext password to `POST /api/auth/login`.
  2. Server verifies password against bcrypt hash (`NFR-SEC-01`).
  3. Server sets signed JWT in an `HttpOnly`, `SameSite=Lax`, `Path=/` cookie named `token`. In production (`NODE_ENV === 'production'`), the `Secure` flag is enabled; in local HTTP development, `Secure` is omitted so the cookie persists over local HTTP. No token is returned in the response body.
  4. Authenticated client queries `GET /api/auth/me` with cookie credentials to obtain user profile and verified role (`FR-02`).
  5. Client sends `POST /api/auth/logout` to terminate the session; server clears the cookie with matching attributes (`HttpOnly`, `SameSite=Lax`, `Path=/`, and conditional `Secure` in production) and `Max-Age=0`.
* **Acceptance Criteria:**
  * `AC-01-1`: Valid credentials return `200 OK` with user profile and set HttpOnly session cookie (`TEST-AUTH-01`).
  * `AC-01-2`: Invalid credentials return `401 Unauthorized` with error code `INVALID_CREDENTIALS` (`TEST-AUTH-02`).
  * `AC-01-3`: Calling `GET /api/auth/me` with valid session cookie returns `200 OK` and current user identity and role (`TEST-AUTH-03`).
  * `AC-01-4`: Passwords stored in database are cryptographically hashed using salted one-way hashing (`TEST-AUTH-04`, `NFR-SEC-01`).
  * `AC-01-5`: Calling `POST /api/auth/logout` clears the session cookie with matching attributes. Logout is idempotent and must return `200 OK` even when no active session exists. The operation must not create a new session or expose private user information. Subsequent protected calls must return `401 Unauthorized` (`TEST-AUTH-05`, `TEST-AUTH-LOGOUT-UNAUTHENTICATED`, `FR-01`).
* **UI Behavior:**
  * Login view displays username and password inputs with client-side non-empty validation. Submit button disables during submission and shows a loading state. On HTTP 200, user state updates in React Auth Context and navigates to the financial dashboard (`/dashboard`). On HTTP 401, a clear error banner displays "Invalid username or password".
  * Navigation bar contains user identity pill (`USER` / `ADMIN`) and a prominent "Logout" button. Clicking Logout triggers `POST /api/auth/logout`, clears client auth state, and redirects to `/login`.
* **API Specifications:**
  * `POST /api/auth/login`: Body: `{ "username": "...", "password": "..." }` $\rightarrow$ `200 OK` `{ "success": true, "data": { "user": { "id": "...", "username": "...", "role": "..." } } }` (Sets Header: `Set-Cookie: token=...; HttpOnly; SameSite=Lax; Path=/` with conditional `Secure` in production) or `401 Unauthorized`
  * `GET /api/auth/me`: Cookie: `token=...` $\rightarrow$ `200 OK` `{ "success": true, "data": { "user": { "id": "...", "username": "...", "role": "..." } } }`
  * `POST /api/auth/logout`: Cookie: `token=...` (or unauthenticated / missing cookie) $\rightarrow$ `200 OK` `{ "success": true, "data": { "message": "Logged out successfully" } }` (Idempotent operation: always sets Header `Set-Cookie: token=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0` with conditional `Secure` in production without creating a session or exposing private user data)

---

### Feature F-02: Server-Side Authorization & Privacy Guards
* **Feature ID:** `F-02`
* **Linked Requirements:** `BR-01`, `BR-09`, `BR-10`, `NFR-SEC-02`
* **Preconditions:** Server receives request on a protected endpoint.
* **Main Workflow:**
  1. `AuthGuard` checks for valid session cookie; returns `401 Unauthorized` if absent or expired (`BR-09`).
  2. If an `ADMIN` requests any financial endpoint (`/api/accounts/*`, `/api/transactions/*`, `/api/reports/*`), server intercepts and rejects with `403 Forbidden` (`BR-10`).
  3. If a `USER` submits a request referencing another user's financial record (whether querying by ID, using another user's account as `primary_account_id`, or referencing another user's account as `target_account_id` in an allocation line), database query scopes to `userId: req.user.id` and returns `404 Not Found` (`BR-01`).
* **UI Behavior:**
  * Client router (`react-router`) evaluates authenticated status on route changes. Unauthenticated access to `/dashboard` redirects to `/login`.
  * For users authenticated as `ADMIN`, all financial UI elements (Accounts list, Record Transaction buttons, Financial Summary widgets) are hidden from the navigation bar. If an administrator manually enters `/dashboard` or financial URLs, the application displays a dedicated "Access Restricted: Platform Administrators have zero access to user personal ledgers" screen.
* **Acceptance Criteria:**
  * `AC-02-1`: Unauthenticated requests to protected endpoints return `401 Unauthorized` (`TEST-SEC-02`, `BR-09`).
  * `AC-02-2`: ADMIN requests to financial endpoints return `403 Forbidden` with zero sensitive payload leakage (`TEST-SEC-03`, `BR-10`).
  * `AC-02-3`: USER requests attempting to read or modify another user's financial record (including cross-tenant `primary_account_id` or allocation `target_account_id`) return `404 Not Found` (`TEST-SEC-01`, `BR-01`).
  * `AC-02-4`: The system must validate the Origin header or Referer header for state-changing requests and reject requests from untrusted or unverifiable origins with HTTP 403 and error code `CSRF_ORIGIN_REJECTED` (`TEST-SEC-04`).

---

### Feature F-03: Account Opening Balance Lifecycle
* **Feature ID:** `F-03`
* **Linked Requirements:** `FR-05`, `BR-02`, `NFR-DATA-01`
* **Preconditions:** Authenticated `USER` owns an eligible account (Checking Bank) with `is_opening_locked = false`.
* **Locking Rule & Invariants:**
  1. Accounts are initialized with `is_opening_locked = false`.
  2. Authenticated users may update `opening_balance` on their accounts only while `is_opening_locked = false` (prior to committing the first referencing transaction).
  3. When the first committed transaction referencing the account is committed, the account is atomically locked (`is_opening_locked = true`).
  4. The lock mutation is executed atomically within the exact same database transaction (`prisma.$transaction`) as the referencing transaction and allocation lines.
  5. If the transaction rolls back or fails validation, the account remains unlocked (`is_opening_locked = false`).
  6. Once `is_opening_locked = true`, any subsequent opening balance update attempt must be rejected with HTTP `422 Unprocessable Entity` (`OPENING_BALANCE_LOCKED`).
* **Main Workflow:**
  1. User submits opening balance amount via `PATCH /api/accounts/:id/opening-balance`.
  2. Server verifies the account exists and belongs to the authenticated user (`user_id === req.user.id`). If not found or owned by another user, it returns HTTP `404 Not Found` (`NOT_FOUND`, `BR-01`).
  3. Server validates that `opening_balance` is numeric, non-negative, and has at most 2 decimal places. If invalid, it returns HTTP `400 Bad Request` (`INVALID_OPENING_BALANCE`).
  4. Server asserts that `is_opening_locked === false`. If locked, it returns HTTP `422 Unprocessable Entity` (`OPENING_BALANCE_LOCKED`).
  5. Server updates `opening_balance` and `updated_at`.
  6. Balance calculation engine incorporates opening balance into account balance without counting it as income or expense (`BR-02`).
  7. Upon committing the first referencing transaction (e.g. Transaction 1: Salary Income), the server atomically sets `is_opening_locked = true`. If the transaction rolls back, the lock is not applied.
* **UI Behavior:**
  * Account Card in Accounts view shows "Set Opening Balance" button when `is_opening_locked = false`.
  * Clicking button opens modal with a currency-formatted numeric input (`0.00`).
  * If `is_opening_locked = true`, button is replaced by a disabled lock badge with tooltip: "Opening balance is locked permanently following first transaction".
* **Acceptance Criteria:**
  * `AC-03-1`: Submitting valid opening balance (e.g., `10000.00 THB`) on unlocked account via `PATCH /api/accounts/:id/opening-balance` returns `200 OK` and updates balance (`TEST-OPEN-01`).
  * `AC-03-2`: Submitting negative amount (`-500.00`), non-numeric value, or invalid precision exceeding 2 decimal places (`100.123`) returns `400 Bad Request` with error code `INVALID_OPENING_BALANCE` (`TEST-OPEN-03`).
  * `AC-03-3`: Opening balance updates on an account with committed transactions return `422 Unprocessable Entity` with error code `OPENING_BALANCE_LOCKED` (`TEST-OPEN-04`).
  * `AC-03-4`: Opening balance is verified omitted from income and expense summaries via `GET /api/reports/summary` (`TEST-OPEN-02`, `BR-02`).
* **API Specification:**
  * **Endpoint:** `PATCH /api/accounts/:id/opening-balance`
  * **Headers:** `Content-Type: application/json`, Cookie: `token=...`
  * **URL Parameters:** `id` (UUID of the target account)
  * **Request Validation Rules:**
    * `opening_balance` is required and must be a number (`typeof opening_balance === 'number'`).
    * `opening_balance` must be greater than or equal to `0.00` (`opening_balance >= 0.00`).
    * `opening_balance` allows at most two decimal places of precision.
    * Modification is strictly prohibited once the account's `is_opening_locked` flag is `true`.
  * **Request Body Example:**
    ```json
    {
      "opening_balance": 10000.00
    }
    ```
  * **Response Status Codes & Error Mapping:**
    | Condition | HTTP Status | Response Payload / Error Code | Description |
    |---|:---:|---|---|
    | Valid update on unlocked account | `200 OK` | `{ "success": true, "data": { "account": { ... } } }` | Opening balance successfully updated. |
    | Negative, non-numeric, or invalid decimal balance | `400 Bad Request` | `INVALID_OPENING_BALANCE` | Opening balance must be a non-negative number with at most 2 decimal places. |
    | Account not found or owned by another user | `404 Not Found` | `NOT_FOUND` | Account does not exist or access concealed per `BR-01`. |
    | Account opening balance is already locked | `422 Unprocessable Entity` | `OPENING_BALANCE_LOCKED` | Opening balance cannot be updated after the first transaction. |
  * **Success Response Example (`200 OK`):**
    ```json
    {
      "success": true,
      "data": {
        "account": {
          "id": "550e8400-e29b-41d4-a716-446655440000",
          "name": "Checking Bank",
          "type": "CASH",
          "opening_balance": 10000.00,
          "is_opening_locked": false,
          "updated_at": "2026-11-06T08:00:00.000Z"
        }
      }
    }
    ```
  * **Error Response Example — Validation Failure (`400 Bad Request`):**
    ```json
    {
      "success": false,
      "error": {
        "code": "INVALID_OPENING_BALANCE",
        "message": "Opening balance must be a non-negative numeric value with up to 2 decimal places.",
        "details": []
      }
    }
    ```
  * **Error Response Example — Resource Not Found (`404 Not Found`):**
    ```json
    {
      "success": false,
      "error": {
        "code": "NOT_FOUND",
        "message": "Account not found.",
        "details": []
      }
    }
    ```
  * **Error Response Example — Account Locked (`422 Unprocessable Entity`):**
    ```json
    {
      "success": false,
      "error": {
        "code": "OPENING_BALANCE_LOCKED",
        "message": "Opening balance cannot be updated after the first transaction.",
        "details": []
      }
    }
    ```

---

### Feature F-04: Income Transaction Processing
* **Feature ID:** `F-04`
* **Linked Requirements:** `FR-06`, `BR-03`, `NFR-DATA-01`
* **Preconditions:** Authenticated `USER` has an active Cash account (Bank) and an Income account (Salary).
* **Main Workflow:**
  1. User submits income transaction with destination Cash account ID, total amount, transaction date, and allocation to Income account.
  2. Server verifies account ownership and validates positive amount.
  3. In a database transaction, server creates `Transaction` (Transaction 1 of Golden Journey) and 1 linked `AllocationLine` targeting `Salary` account.
  4. System updates receiving bank balance and locks opening balance of bank account atomically.
* **UI Behavior:**
  * User clicks "Record Income" in dashboard action bar. Modal opens with fields: Destination Cash Account (dropdown defaulted to Checking Bank), Amount (numeric), Date (date picker defaulted to current date), Description (text), and Income Category (dropdown defaulted to Salary).
  * Form requires all fields; submit button disables and displays loading indicator during submission. On 201 Created, modal closes, bank balance updates in UI state, and transaction list prepends the new record. On error, a descriptive error message displays inline.
* **Acceptance Criteria:**
  * `AC-04-1`: Recording salary of 20000.00 THB on date 2026-11-06 returns 201 Created and increases bank balance by 20000.00 (`TEST-INC-01`, `BR-03`).
  * `AC-04-2`: Submitting income transaction with invalid/missing date or non-positive amount returns `400 Bad Request` (`TEST-INC-02`).
* **API Specification:**
  * `POST /api/transactions/income`: Body: `{ "primary_account_id": "acc-bank", "total_amount": 20000.00, "transaction_date": "2026-11-06", "income_account_id": "acc-salary", "description": "Monthly Salary" }` $\rightarrow$ `201 Created`

---

### Feature F-05: Credit Card Purchase Processing
* **Feature ID:** `F-05`
* **Linked Requirements:** `FR-07`, `BR-04`, `NFR-DATA-01`
* **Preconditions:** Authenticated `USER` has an active `Loan Taken` account (Credit Card).
* **Main Workflow:**
  1. User submits purchase transaction charged to credit card account with total amount, transaction date, and expense allocations.
  2. Server verifies total amount is positive and creates the transaction (Transaction 2 of Golden Journey).
  3. System increases credit card debt balance by the total amount (`BR-04`).
* **UI Behavior:**
  * User clicks "Record Credit Card Purchase" button. Modal presents form with Primary Account selector (defaults to Credit Card), Transaction Date, Description, and Total Amount field.
  * Form integrates with the Multiple Allocations component (`F-06`). On successful submit, modal closes, Credit Card debt card updates immediately, and transaction table updates.
* **Acceptance Criteria:**
  * `AC-05-1`: Submitting valid credit card purchase returns `201 Created` and increases credit card debt balance (`TEST-EXP-01`, `BR-04`).
  * `AC-05-2`: Omitting credit card primary account ID returns `400 Bad Request` (`TEST-EXP-02`).
  * `AC-05-3`: Submitting invalid, negative, non-numeric (e.g., `1000abc`), exponent notation (`1e3`), or excessive decimal precision (> 2 decimal places) for transaction or allocation amounts, or referencing an ineligible primary account, returns `400 Bad Request` with error code `INVALID_TRANSACTION_AMOUNT`, `INVALID_ALLOCATION_AMOUNT`, or `INVALID_PRIMARY_ACCOUNT` (`TEST-VAL-01`).

---

### Feature F-06: Multiple Allocations Engine
* **Feature ID:** `F-06`
* **Linked Requirements:** `FR-08`, `BR-05`, `BR-06`
* **Preconditions:** Transaction payload includes one or more allocation lines.
* **Main Workflow:**
  1. User submits credit purchase with multiple allocation lines (Dining: `1000.00`, Grocery: `2000.00`).
  2. Server computes $\sum \text{allocations.amount}$.
  3. If sum equals `total_amount` (`3000.00`), transaction succeeds and creates both allocation lines (`BR-05`, `BR-06`).
  4. If sum does not equal `total_amount`, server rolls back and rejects with `422 Unprocessable Entity` (`BR-06`).
* **UI Behavior:**
  * Inside the Expense Form, an "Allocations Breakdown" table allows dynamic addition/removal of allocation rows (`+ Add Split Line`).
  * Each row includes Category Account dropdown (e.g., Dining, Grocery), Amount input, and Notes.
  * Live client-side calculation calculates $\text{Remaining to Allocate} = \text{Total Amount} - \sum \text{Row Amounts}$.
  * If $\text{Remaining to Allocate} \neq 0.00$, a warning badge displays in amber and the Submit button is disabled. If an unbalanced request reaches the server, the server returns 422 and an inline alert displays "Allocations sum does not match total amount".
* **Acceptance Criteria:**
  * `AC-06-1`: Multi-line allocation where sum equals total amount (e.g., `1000 + 2000 = 3000`) returns `201 Created` and creates both allocation lines (`TEST-ALLOC-01`, `BR-05`).
  * `AC-06-2`: Multi-line allocation where sum does not equal total amount (e.g., `1000 + 1500 != 3000`) returns `422 Unprocessable Entity` with error code `ALLOCATION_SUM_MISMATCH` (`TEST-ALLOC-02`, `BR-06`).
  * `AC-06-3`: Submitting multiple allocation lines targeting duplicate expense categories (identical `target_account_id`) returns `400 Bad Request` with error code `DUPLICATE_ALLOCATION_ACCOUNT` to ensure every allocation line references a distinct expense category (`TEST-ALLOC-03`).
* **API Specification:**
  * `POST /api/transactions/expense`: Body:
    ```json
    {
      "primary_account_id": "acc-credit-card",
      "total_amount": 3000.00,
      "transaction_date": "2026-11-06",
      "description": "Weekly shopping",
      "allocations": [
        { "target_account_id": "acc-dining", "amount": 1000.00, "notes": "Dinner" },
        { "target_account_id": "acc-grocery", "amount": 2000.00, "notes": "Supermarket" }
      ]
    }
    ```
    $\rightarrow$ `201 Created` or `422 Unprocessable Entity`

---

### Feature F-07: Credit Card Repayment Engine
* **Feature ID:** `F-07`
* **Linked Requirements:** `FR-09`, `BR-07`, `BR-08`
* **Preconditions:** Authenticated `USER` has a funding `CASH` account and an eligible Credit Card `LOAN_TAKEN` debt account (`Visa Credit Card` in Sprint 1; see Adopted Sprint 1 Design Decision below).
* **Repayment Allocation Specification:**
  > Repayment records a Transaction (Transaction 3 of Golden Journey) with **1 Allocation Line** targeting the eligible Credit Card `LOAN_TAKEN` account. Because the allocation target is of type `LOAN_TAKEN` (debt settlement) rather than `EXPENSE`, the financial summary engine excludes this amount from total expenses (`BR-08`).
* **Account Identification & Design Decision (`F-07` vs. Generic `LOAN_TAKEN`):**
  > In the Sprint 1 schema (`server/prisma/schema.prisma`), `AccountType` contains `CASH`, `LOAN_TAKEN`, `LOAN_GIVEN`, `INCOME`, and `EXPENSE` with no subtype column. Because `FR-15` (Generic Borrowing) is deferred to Sprint 2 (`docs/srs.md` §4.2), `Visa Credit Card` is the only `LOAN_TAKEN` account in Sprint 1 (`seed.ts`). **Adopted Sprint 1 Design Decision:** Keeping schema changes out of scope for Lab 7 Sprint 1 maintenance, `F-07` enforces `fromAccount.type === 'CASH'` and `toAccount.type === 'LOAN_TAKEN'` (rejecting `LOAN_GIVEN`, `CASH`, `INCOME`, `EXPENSE` targets with `400 INVALID_ACCOUNT_TYPE`). **Sprint 2 Prerequisite:** Before `FR-15` creates generic `LOAN_TAKEN` borrowing accounts, Sprint 2 must add an explicit subtype/discriminator or separate borrowing endpoint so generic borrowing never enters `F-07`.
* **Main Workflow & Atomic Transaction / Concurrency Contract:**
  1. Authenticate the `USER` (`401 UNAUTHORIZED` if missing, `403 ADMIN_FINANCIAL_ACCESS_FORBIDDEN` for `ADMIN` per `BR-10`).
  2. Verify ownership of `from_account_id` and `to_account_id` (`404 NOT_FOUND` on cross-tenant accounts per `BR-01`), and verify account types (`fromAccount.type === 'CASH'` and `toAccount.type === 'LOAN_TAKEN'`, else `400 INVALID_ACCOUNT_TYPE`).
  3. Validate request format (`400 INVALID_AMOUNT` for missing, non-numeric, non-positive, exponent notation, or `> 2` decimal places; `400 INVALID_TRANSACTION_DATE`; `400 INVALID_DESCRIPTION`).
  4. Open an atomic database transaction (`prismaClient.$transaction`).
  5. Acquire sorted pessimistic row-level write locks (`acquireAccountRowLocks` / `SELECT ... FOR UPDATE`) on both accounts.
  6. Re-read latest `currentCashBalance` and calculate authoritative `currentDebt` under lock (never trusting client-supplied debt).
  7. Perform all monetary calculations using decimal-safe arithmetic (`Prisma.Decimal` `ROUND_HALF_UP`).
  8. Apply validation precedence: `ZERO_OUTSTANDING_DEBT` (`422`) $\rightarrow$ `REPAYMENT_EXCEEDS_DEBT` (`422`) $\rightarrow$ `INSUFFICIENT_FUNDS` (`422`) $\rightarrow$ `MIN_REPAYMENT_NOT_MET` (`422`: `max(500.00, roundHalfUp2(currentDebt * 0.10))` for `>= 500.00`, or full settlement for `< 500.00`) $\rightarrow$ `MINIMUM_CASH_RESERVE_VIOLATION` (`422`: `currentCashBalance - amount < 100.00` on partial repayments; full settlement `amount == currentDebt` exempt only when `currentCashBalance >= amount`).
  9. Lock opening balances (`lockAccounts`), create 1 `Transaction` (`PAYMENT_CHARGE`) and 1 `AllocationLine` targeting `to_account_id`, and commit atomically only when all validations pass. Any failure rolls back with zero partial records or balance changes.
  10. Exclude repayment from `ExpenseTotal` (`BR-08`).
* **UI Behavior (`client/src/components/RepaymentForm.tsx`):**
  * Credit Card Account Card presents a dedicated "Pay Credit Card" button opening the repayment modal.
  * Modal displays: **Latest Outstanding Credit-Card Debt**, **Computed Minimum Repayment Amount** (updated dynamically when card/debt changes), **Available Cash Balance**, **Estimated Remaining Cash After Repayment** (highlighting the `100.00 THB` partial-repayment reserve rule), and **Full-Settlement Status** ("Pay in Full" quick-fill).
  * Client validation (`toCents` integer-cent arithmetic) provides UX warnings for minimum repayment and cash reserve without replacing authoritative backend validation, and displays server-provided `422` / `400` error messages consistently. On `201 Created`, modal closes and dashboard balances refresh.
* **Acceptance Criteria:**
  * `AC-07-1`: Submitting valid repayment equal to debt (e.g., `3000.00 THB`) returns `201 Created`, creates 1 allocation line targeting `Loan Taken`, decreases bank balance to `27000.00`, and decreases credit debt to `0.00` (`TEST-REPAY-01`, `BR-07`).
  * `AC-07-2`: Verified that financial expense summary does not increase after repayment (`TEST-REPAY-02`, `BR-08`).
  * `AC-07-3`: Submitting partial repayment strictly less than debt (e.g., `1500.00 THB` against `3000.00 THB` debt) returns `201 Created` and reduces debt to `1500.00 THB` (`TEST-REPAY-05`).
  * `AC-07-4`: Submitting repayment amount strictly exceeding outstanding debt returns `422 Unprocessable Entity` with error code `REPAYMENT_EXCEEDS_DEBT` (`TEST-REPAY-03`).
  * `AC-07-5`: Submitting repayment when source bank balance is insufficient returns `422 Unprocessable Entity` with error code `INSUFFICIENT_FUNDS` (`TEST-REPAY-04`).
  * `AC-07-6`: Submitting non-positive repayment amount ($\le 0.00$) or non-numeric value returns `400 Bad Request` with error code `INVALID_AMOUNT` (`TEST-REPAY-06`).
  * `AC-07-7` *(Lab 7 v1.1 — Approved)*: Submitting a repayment below the minimum repayment floor ($\max(500.00, \text{roundHalfUp}_2(\text{debt} \times 0.10))$ when $\text{debt} \ge 500.00$, or $< \text{debt}$ when $\text{debt} < 500.00$) returns `422 Unprocessable Entity` with error code `MIN_REPAYMENT_NOT_MET` (`TEST-REPAY-07`, `TEST-REPAY-08`, `TEST-UI-REPAY-12`..`14`, `17`, `26`).
  * `AC-07-8` *(Lab 7 v1.1 — Approved)*: Submitting a partial repayment that leaves $< 100.00$ THB in the funding Cash account returns `422 Unprocessable Entity` with error code `MINIMUM_CASH_RESERVE_VIOLATION` (`TEST-REPAY-09`, `TEST-REPAY-09-CONCURRENT`, `LIVE-03`, `LIVE-10`, `TEST-UI-REPAY-15`, `18`, `19`, `25`); full settlement (`amount == currentDebt`) is exempt when `currentCashBalance >= amount` (`TEST-REPAY-10`, `LIVE-06`, `TEST-UI-REPAY-16`).
  * `AC-07-9` *(Lab 7 v1.1 — Approved)*: If latest outstanding credit-card debt is `0.00 THB`, any repayment request is rejected with `422 Unprocessable Entity` (`ZERO_OUTSTANDING_DEBT`); zero records written (`TEST-REPAY-11`, `LIVE-05`, `TEST-UI-REPAY-21`, `TEST-UI-REPAY-22`).
  * `AC-07-10` *(Lab 7 v1.1 — Approved)*: Targeting a non-`LOAN_TAKEN` account (`LOAN_GIVEN`, `CASH`, `INCOME`, `EXPENSE`) or non-`CASH` source account returns `400 Bad Request` (`INVALID_ACCOUNT_TYPE`), writes zero records, and leaves balances unchanged (`TEST-REPAY-14`, `TEST-UI-REPAY-23`, `TEST-UI-REPAY-24`). Additionally, `TEST-REPAY-15` verifies the `500.00 THB` floor at `Debt = 3000.00`, and `TEST-REPAY-16` / `TEST-UI-REPAY-20` verify server and client validation precedence.
* **API Specification (`POST /api/transactions/repayment`):**
  * **Request Body:** `{ "from_account_id": "acc-bank", "to_account_id": "acc-credit-card", "amount": 3000.00, "transaction_date": "2026-11-06", "description": "..." }`
  * **Success (`201 Created`):** `{ "success": true, "data": { "transaction": { ... }, "updated_cash_balance": "...", "updated_debt": "..." } }`
  * **Error Responses (`{ "success": false, "error": { "code": "...", "message": "...", "details": [] } }`):**
    * `401 UNAUTHORIZED` — unauthenticated request (`BR-09`).
    * `403 ADMIN_FINANCIAL_ACCESS_FORBIDDEN` — `ADMIN` user attempting financial access (`BR-10`).
    * `404 NOT_FOUND` — `from_account_id` or `to_account_id` not found or owned by another user (`BR-01`).
    * `400 INVALID_AMOUNT`, `400 INVALID_ACCOUNT_TYPE`, `400 INVALID_TRANSACTION_DATE`, `400 INVALID_DESCRIPTION`.
    * `422 ZERO_OUTSTANDING_DEBT`, `422 REPAYMENT_EXCEEDS_DEBT`, `422 INSUFFICIENT_FUNDS`, `422 MIN_REPAYMENT_NOT_MET`, `422 MINIMUM_CASH_RESERVE_VIOLATION`.

---

### Feature F-08: Balance & Financial Summary Engine
* **Feature ID:** `F-08`
* **Linked Requirements:** `FR-10`, `BR-02`, `BR-08`
* **Preconditions:** Authenticated `USER` queries summary endpoint.
* **Main Workflow:**
  1. Client sends `GET /api/reports/summary`.
  2. Server computes:
     * Cash Balance: $\text{Bank Opening} + \text{Salary} - \text{Repayment} = 10000 + 20000 - 3000 = 27000$
     * Debt Balance: $\text{Credit Opening} + \text{Purchases} - \text{Repayment} = 0 + 3000 - 3000 = 0$
     * Total Income: $\text{Salary} = 20000$ (Excludes Opening Balance per `BR-02`)
     * Total Expense: $\text{Dining} + \text{Grocery} = 1000 + 2000 = 3000$ (Excludes Repayment per `BR-08`)
  3. Server returns computed figures with `200 OK`.
* **UI Behavior:**
  * Top of dashboard displays 4 Summary Metric Cards: "Checking Bank Balance", "Credit Card Debt", "Total Income", and "Total Expenses".
  * Figures are formatted to 2 decimal places with currency symbol (`THB`). Cards show animated skeleton placeholders during data fetching and auto-refresh whenever an income, expense, or repayment mutation completes.
* **Acceptance Criteria:**
  * `AC-08-1`: Calling summary endpoint returns exact deterministic figures matching the Golden Journey state: Bank = `27000.00`, Debt = `0.00`, Income = `20000.00`, Expense = `3000.00` (`TEST-BAL-01`, `FR-10`).
* **API Specification:**
  * `GET /api/reports/summary`: Cookie: `token=...` $\rightarrow$ `200 OK` `{ "success": true, "data": { "bank_balance": 27000.00, "credit_debt": 0.00, "total_income": 20000.00, "total_expense": 3000.00 } }`

---

### Feature F-09: Transaction History Persistence
* **Feature ID:** `F-09`
* **Linked Requirements:** `FR-11`, `NFR-DATA-01`
* **Preconditions:** Authenticated `USER` has recorded transactions.
* **Main Workflow:**
  1. Client sends `GET /api/transactions`.
  2. Server queries transactions belonging to `req.user.id` ordered by `transaction_date DESC`.
  3. Server returns exactly 3 transactions recorded across the Golden Journey (Salary [1 allocation], CC Purchase [2 allocations], CC Repayment [1 allocation]) totaling 4 allocation lines.
* **UI Behavior:**
  * Main dashboard lower pane renders a responsive Transaction History Table with columns: Date, Form / Type badge, Primary Account, Split Allocations (individual category tag pills with amounts), and Total Amount.
  * Displays a clean empty-state placeholder ("No transactions recorded yet") prior to recording the first transaction. Table updates reactively upon creating transactions.
* **Acceptance Criteria:**
  * `AC-09-1`: Calling endpoint returns `200 OK` with exactly 3 recorded transactions and 4 allocation lines total (`TEST-HIST-01`, `FR-11`).
  * `AC-09-2`: Data persists and is returned identically across backend server process restarts (`TEST-PERSIST-01`, `NFR-DATA-01`).
* **API Specification:**
  * `GET /api/transactions`: Cookie: `token=...` $\rightarrow$ `200 OK` `{ "success": true, "data": { "transactions": [ ... ] } }`


## 3. Lab 7 Maintenance Amendment and Revision History

- **v1.0 — Accepted Sprint 1 baseline (`v0.1.0-sprint1`):** Preserve the originally accepted feature contracts (`f84e7b16`).
- **v1.1-contract & v1.1-full — Approved & Merged Lab 7 amendment (`2026-11-25` / `2026-11-26`, PR #51–#54):** Adds F-07 minimum repayment, small-debt full-settlement, cash-reserve, zero-debt, and Sprint 1 `LOAN_TAKEN` scoping contracts. Approved by `@Apichaya251400` on `2026-11-25T16:09:45Z` (Review ID `PRR_kwDOVlVi_s8AAAABaULYGA`, PR #51 merged at `c35863052765bb1c09982f4884dcfe22bb117e43`) prior to backend (`PR #52`, Approved & Merged at `7700cba5d2ba75b6a99ba0edb279ce22a969d38d`), frontend (`PR #53`, Approved by `@Pilaiwan3492` on `2026-11-26T10:50:26Z` & Merged at `31597de2973c0164c7b2193e15bcc157186290e1`), and `main` integration (`PR #54`, `9054b4526ceec3e4197a408b2f5d253893ab9e3d`, included in `v1.0.0-final` `d728e61`). Instructor/TA pre-approval for Sprint 1 Change Requests is waived per official Lab 7 Spec Sheet Change announcement.
- **Sprint 2 (`FR-15`) prerequisite (Resolved in `WP-08` / [PR #62](https://github.com/Pilaiwan3492/Whatsss-PMandELS/pull/62)):** Resolved by adding `AccountSubtype` (`CREDIT_CARD` vs. `GENERAL_LOAN`) in `schema.prisma` (`WP-08`), separating `F-07` credit card repayments from `F-13` general loan borrowing/repayment.
