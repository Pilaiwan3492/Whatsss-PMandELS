import { describe, it, expect, beforeAll, afterAll, afterEach } from 'vitest';
import request from 'supertest';
import bcrypt from 'bcrypt';
import { PrismaClient, Prisma } from '@prisma/client';
import { app } from '../../src/app.js';
import { seed, seedStandardAccountsForUser } from '../../prisma/seed.js';
import { assertTestDatabase, executeCleanupsSafely } from '../fixtures/testDbGuard.js';
import {
  captureDemoUserSnapshot,
  assertDemoUserUnmodified,
  DemoUserSnapshot
} from '../fixtures/wp06TestFixtures.js';

/**
 * End-to-End Integration Test: Final Integrated Cross-Sprint Workflow & Complete Access Matrix (WP-13, Issue #69)
 *
 * Targets:
 * - TEST-FINAL-E2E-01: Continuous three-sprint lifecycle across Sprint 1 (F-01..F-09, Lab 7 BR-07 v1.1),
 *   Sprint 2 (F-10..F-16), and Sprint 3 (F-17..F-18) on real PostgreSQL 16 (whatsss_test).
 * - TEST-FINAL-SEC-01: Complete backend authentication (401), role boundary (403 BR-10 incl. DEF-OUT-01
 *   case-insensitive paths & 403 F-19 admin-only), fail-closed is_active (403 ACCOUNT_DISABLED),
 *   and cross-user tenancy isolation (404 BR-01) across all Sprint 1–3 endpoints + NFR-SEC-01 bcrypt check.
 *
 * DATA ISOLATION & IMMUTABILITY INVARIANTS:
 * - Captures and verifies user_demo snapshot before and after execution (zero side effects on demo data).
 * - Honors PostgreSQL BEFORE DELETE trigger & ON DELETE RESTRICT on transaction_audit_logs for tenants
 *   that commit F-16 corrections while fully cleaning up non-audited test tenants.
 */
describe('E2E Integration Test: Final Three-Sprint Release Journey & Access Matrix (WP-13, TEST-FINAL-E2E-01, TEST-FINAL-SEC-01)', () => {
  let prisma: PrismaClient;
  let isDbConnected = false;
  const isGitHubActions = process.env.GITHUB_ACTIONS === 'true';
  const isCI = process.env.CI === 'true' || isGitHubActions;
  const allowLiveDb = process.env.ALLOW_LIVE_DB_TESTS === 'true';
  const databaseUrl = process.env.DATABASE_URL || '';
  const TRUSTED_ORIGIN = 'http://localhost:5173';

  let demoUserSnapshot: DemoUserSnapshot;
  const cleanupCallbacks: Array<() => Promise<void>> = [];

  beforeAll(async () => {
    if (!isCI && !allowLiveDb) {
      console.warn(
        '[WP-13 NOTICE] Live PostgreSQL final-release E2E tests are skipped locally by default. ' +
          'Set ALLOW_LIVE_DB_TESTS=true with dedicated test database ("whatsss_test") to execute locally.'
      );
      return;
    }

    assertTestDatabase(databaseUrl, {
      isCI,
      allowLiveDb,
      nodeEnv: process.env.NODE_ENV
    });

    prisma = new PrismaClient({ datasources: { db: { url: databaseUrl } } });
    try {
      await prisma.$connect();
      await prisma.$queryRaw`SELECT 1`;
      isDbConnected = true;
    } catch (err) {
      if (isCI || allowLiveDb) {
        throw new Error(`[WP-13 LIVE DB FAILURE] PostgreSQL connection failed: ${err}`);
      }
      return;
    }

    await seed(prisma);
    demoUserSnapshot = await captureDemoUserSnapshot(prisma);
  });

  afterEach(async () => {
    if (!isDbConnected || cleanupCallbacks.length === 0) return;
    await executeCleanupsSafely(cleanupCallbacks);
  });

  afterAll(async () => {
    const teardownErrors: string[] = [];
    try {
      if (isDbConnected && demoUserSnapshot) {
        try {
          await assertDemoUserUnmodified(prisma, demoUserSnapshot);
        } catch (err) {
          teardownErrors.push(err instanceof Error ? err.message : String(err));
        }
      }
    } finally {
      if (prisma) {
        try {
          await prisma.$disconnect();
        } catch (err) {
          teardownErrors.push(err instanceof Error ? err.message : String(err));
        }
      }
    }

    if (teardownErrors.length > 0) {
      throw new Error(`WP-13 final-release teardown failed:\n${teardownErrors.join('\n')}`);
    }
  });

  async function createIsolatedUser(
    prefix: string,
    role: 'USER' | 'ADMIN' = 'USER',
    opts?: { preserveAuditLoggedRows?: boolean; seedAccounts?: boolean }
  ) {
    const suffix = `wp13_${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const rawPassword = 'FinalReleasePass2026!';
    const passwordHash = await bcrypt.hash(rawPassword, 10);

    const user = await prisma.user.create({
      data: {
        username: suffix,
        email: `${suffix}@whatsss.test`,
        password_hash: passwordHash,
        role,
        is_active: true
      }
    });

    const shouldSeedAccounts = opts?.seedAccounts ?? role === 'USER';
    if (shouldSeedAccounts) {
      await seedStandardAccountsForUser(prisma, user);
    }

    cleanupCallbacks.push(async () => {
      if (opts?.preserveAuditLoggedRows) {
        // Respect PostgreSQL BEFORE DELETE trigger & ON DELETE RESTRICT on transaction_audit_logs
        await prisma.allocationLine.deleteMany({
          where: { transaction: { user_id: user.id, audit_logs: { none: {} } } }
        });
        await prisma.transaction.deleteMany({
          where: { user_id: user.id, audit_logs: { none: {} } }
        });
        return;
      }
      await prisma.allocationLine.deleteMany({ where: { transaction: { user_id: user.id } } });
      await prisma.transaction.deleteMany({ where: { user_id: user.id } });
      await prisma.account.deleteMany({ where: { user_id: user.id } });
      await prisma.user.delete({ where: { id: user.id } });
    });

    const loginRes = await request(app)
      .post('/api/auth/login')
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .send({ username: user.username, password: rawPassword });

    expect(loginRes.status).toBe(200);
    const setCookieHeader = loginRes.headers['set-cookie'] as unknown as string[];
    const cookie = setCookieHeader[0].split(';')[0];

    const accountsList = shouldSeedAccounts
      ? await prisma.account.findMany({ where: { user_id: user.id } })
      : [];
    const byName = (name: string) => accountsList.find((a) => a.name === name)!;

    return {
      user,
      rawPassword,
      cookie,
      accounts: shouldSeedAccounts
        ? {
            checking: byName('Checking Bank'),
            cc: byName('Visa Credit Card'),
            salary: byName('Salary'),
            dining: byName('Dining'),
            grocery: byName('Grocery')
          }
        : null
    };
  }

  it('TEST-FINAL-E2E-01: executes continuous three-sprint integrated workflow (F-01..F-18) with mathematical ledger & audit integrity', async (ctx) => {
    if (!isCI && !allowLiveDb) {
      ctx.skip();
      return;
    }

    const tenant = await createIsolatedUser('e2e_full', 'USER', { preserveAuditLoggedRows: true });
    const accounts = tenant.accounts!;

    // =========================================================================
    // SPRINT 1 (F-01..F-09 + Lab 7 BR-07 v1.1)
    // =========================================================================

    // F-01: Identity & role resolution
    const meRes = await request(app).get('/api/auth/me').set('Cookie', tenant.cookie);
    expect(meRes.status).toBe(200);
    expect(meRes.body.data.user.username).toBe(tenant.user.username);
    expect(meRes.body.data.user.role).toBe('USER');

    // F-03: Opening Balance (10,000.00 THB) — excluded from income/expense (BR-02)
    const openRes = await request(app)
      .patch(`/api/accounts/${accounts.checking.id}/opening-balance`)
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({ opening_balance: 10000.0 });
    expect(openRes.status).toBe(200);
    expect(Number(openRes.body.data.account.opening_balance)).toBe(10000.0);

    // F-04: Salary Income (+20,000.00 THB -> Checking = 30,000.00, Income = 20,000.00, locked)
    const incomeRes = await request(app)
      .post('/api/transactions/income')
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({
        primary_account_id: accounts.checking.id,
        income_account_id: accounts.salary.id,
        total_amount: '20000.00',
        transaction_date: '2026-11-02',
        description: '[WP13-FINAL] November Salary'
      });
    expect(incomeRes.status).toBe(201);

    // F-03 Negative: Opening balance permanently locked after first committed transaction
    const lockedRes = await request(app)
      .patch(`/api/accounts/${accounts.checking.id}/opening-balance`)
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({ opening_balance: 99999.0 });
    expect(lockedRes.status).toBe(422);
    expect(lockedRes.body.error.code).toBe('OPENING_BALANCE_LOCKED');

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

    // F-05 & F-06 Valid: Credit Card Split Purchase (3,000.00 = Dining 1,000 + Grocery 2,000)
    const expenseRes = await request(app)
      .post('/api/transactions/expense')
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({
        primary_account_id: accounts.cc.id,
        total_amount: '3000.00',
        transaction_date: '2026-11-03',
        description: '[WP13-FINAL] Weekend Dining & Grocery',
        allocations: [
          { target_account_id: accounts.dining.id, amount: '1000.00', notes: 'Dinner' },
          { target_account_id: accounts.grocery.id, amount: '2000.00', notes: 'Supermarket' }
        ]
      });
    expect(expenseRes.status).toBe(201);
    const expenseTxnId = expenseRes.body.data.transaction.id as string;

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

    // F-07 Valid: Partial CC Repayment 1,000.00 (Checking 30,000 -> 29,000; CC Debt 3,000 -> 2,000; Expense stays 3,000)
    const repayRes = await request(app)
      .post('/api/transactions/repayment')
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({
        from_account_id: accounts.checking.id,
        to_account_id: accounts.cc.id,
        amount: '1000.00',
        transaction_date: '2026-11-04',
        description: '[WP13-FINAL] Partial CC Repayment'
      });
    expect(repayRes.status).toBe(201);

    // =========================================================================
    // SPRINT 2 (F-10..F-16)
    // =========================================================================

    // F-10: Create custom accounts across CASH, LOAN_GIVEN, and LOAN_TAKEN (GENERAL_LOAN)
    const createSavingsRes = await request(app)
      .post('/api/accounts')
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({ name: 'Savings Vault', type: 'CASH', opening_balance: '0.00' });
    expect(createSavingsRes.status).toBe(201);
    const savingsId = createSavingsRes.body.data.account.id as string;

    // F-10 Negative (AC-10-2): Case/whitespace normalized duplicate rejected with 409
    const dupAccountRes = await request(app)
      .post('/api/accounts')
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({ name: '  SAVINGS   VAULT  ', type: 'CASH', opening_balance: '0.00' });
    expect(dupAccountRes.status).toBe(409);
    expect(dupAccountRes.body.error.code).toBe('DUPLICATE_ACCOUNT_NAME');

    // F-10 Rename (AC-10-3)
    const renameRes = await request(app)
      .patch(`/api/accounts/${savingsId}`)
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({ name: 'Emergency Savings' });
    expect(renameRes.status).toBe(200);
    expect(renameRes.body.data.account.name).toBe('Emergency Savings');

    const createLoanGivenRes = await request(app)
      .post('/api/accounts')
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({ name: 'Friend Loan', type: 'LOAN_GIVEN', opening_balance: '0.00' });
    expect(createLoanGivenRes.status).toBe(201);
    const friendLoanId = createLoanGivenRes.body.data.account.id as string;

    const createGenLoanRes = await request(app)
      .post('/api/accounts')
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({
        name: 'Personal Loan',
        type: 'LOAN_TAKEN',
        subtype: 'GENERAL_LOAN',
        opening_balance: '0.00'
      });
    expect(createGenLoanRes.status).toBe(201);
    const genLoanId = createGenLoanRes.body.data.account.id as string;

    // F-11: Internal Cash Transfer 4,000.00 (Checking 29,000 -> 25,000; Emergency Savings 0 -> 4,000; BR-02)
    const xferRes = await request(app)
      .post('/api/transactions/transfer')
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({
        from_account_id: accounts.checking.id,
        to_account_id: savingsId,
        amount: '4000.00',
        transaction_date: '2026-11-05',
        description: '[WP13-FINAL] Reserve Transfer'
      });
    expect(xferRes.status).toBe(201);

    // F-12: Loan Given 1,500.00 + Full Recovery 1,500.00 (Friend Loan receivable returns to 0.00; BR-08)
    const loanGivenRes = await request(app)
      .post('/api/transactions/loan-given')
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({
        from_account_id: accounts.checking.id,
        to_account_id: friendLoanId,
        amount: '1500.00',
        transaction_date: '2026-11-06',
        description: '[WP13-FINAL] Lend to Friend'
      });
    expect(loanGivenRes.status).toBe(201);

    const loanRecovRes = await request(app)
      .post('/api/transactions/loan-recovery')
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({
        from_account_id: friendLoanId,
        to_account_id: accounts.checking.id,
        amount: '1500.00',
        transaction_date: '2026-11-07',
        description: '[WP13-FINAL] Full Friend Recovery'
      });
    expect(loanRecovRes.status).toBe(201);

    // F-13: General Loan Borrowing 2,000.00 + General Loan Repayment 200.00 (exempt from CC 500 THB floor; BR-07 v1.1)
    const borrowRes = await request(app)
      .post('/api/transactions/loan-borrowing')
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({
        from_account_id: genLoanId,
        to_account_id: accounts.checking.id,
        amount: '2000.00',
        transaction_date: '2026-11-08',
        description: '[WP13-FINAL] General Loan Drawdown'
      });
    expect(borrowRes.status).toBe(201);

    // Verify F-07 strictly rejects GENERAL_LOAN subtype (AC-13-4)
    const subtypeBoundaryRes = await request(app)
      .post('/api/transactions/repayment')
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({
        from_account_id: accounts.checking.id,
        to_account_id: genLoanId,
        amount: '600.00',
        transaction_date: '2026-11-09',
        description: 'Wrong Endpoint for General Loan'
      });
    expect(subtypeBoundaryRes.status).toBe(400);
    expect(subtypeBoundaryRes.body.error.code).toBe('INVALID_ACCOUNT_TYPE');

    const genRepayRes = await request(app)
      .post('/api/transactions/loan-repayment')
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({
        from_account_id: accounts.checking.id,
        to_account_id: genLoanId,
        amount: '200.00',
        transaction_date: '2026-11-09',
        description: '[WP13-FINAL] General Loan Repayment 200'
      });
    expect(genRepayRes.status).toBe(201);

    // F-14: Favorite toggle & Duplicate split CC purchase (is_favorite resets to false on clone)
    const favRes = await request(app)
      .patch(`/api/transactions/${expenseTxnId}/favorite`)
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({ is_favorite: true });
    expect(favRes.status).toBe(200);

    const dupTxnRes = await request(app)
      .post(`/api/transactions/${expenseTxnId}/duplicate`)
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({ transaction_date: '2026-11-10' });
    expect(dupTxnRes.status).toBe(201);
    const duplicatedTxnId = dupTxnRes.body.data.transaction.id as string;
    expect(duplicatedTxnId).not.toBe(expenseTxnId);
    expect(dupTxnRes.body.data.transaction.is_favorite).toBe(false);

    // F-15: Multi-criteria search & filtering (date range + favorite + semantic type + keyword)
    const searchRes = await request(app)
      .get('/api/transactions?startDate=2026-11-03&endDate=2026-11-10&favorite=true&type=EXPENSE&q=Weekend')
      .set('Cookie', tenant.cookie);
    expect(searchRes.status).toBe(200);
    expect(searchRes.body.data.transactions).toHaveLength(1);
    expect(searchRes.body.data.transactions[0].id).toBe(expenseTxnId);

    // F-16: Two sequential atomic corrections on duplicated expense (3000 -> 2500 -> 2600)
    const corr1Res = await request(app)
      .put(`/api/transactions/${duplicatedTxnId}`)
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({
        total_amount: '2500.00',
        transaction_date: '2026-11-10',
        description: '[WP13-FINAL] Corrected Split Rev 1',
        allocations: [
          { target_account_id: accounts.dining.id, amount: '1000.00', notes: 'Dinner' },
          { target_account_id: accounts.grocery.id, amount: '1500.00', notes: 'Adjusted Grocery' }
        ]
      });
    expect(corr1Res.status).toBe(200);

    const corr2Res = await request(app)
      .put(`/api/transactions/${duplicatedTxnId}`)
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({
        total_amount: '2600.00',
        transaction_date: '2026-11-10',
        description: '[WP13-FINAL] Corrected Split Rev 2',
        allocations: [
          { target_account_id: accounts.dining.id, amount: '1100.00', notes: 'Dinner + Tip' },
          { target_account_id: accounts.grocery.id, amount: '1500.00', notes: 'Adjusted Grocery' }
        ]
      });
    expect(corr2Res.status).toBe(200);

    // =========================================================================
    // SPRINT 3 (F-17 Category Spending Reports & F-18 Audit History + Archival)
    // =========================================================================

    // F-17: Category Spending Report (excludes opening balance, salary, transfer, repayments, loans)
    // Dining = 1000 + 1100 = 2100.00 (37.50%); Grocery = 2000 + 1500 = 3500.00 (62.50%); Total = 5600.00
    const catReportRes = await request(app)
      .get('/api/reports/categories?startDate=2026-11-01&endDate=2026-11-30')
      .set('Cookie', tenant.cookie);
    expect(catReportRes.status).toBe(200);
    expect(catReportRes.body.data.period).toEqual({
      start_date: '2026-11-01',
      end_date: '2026-11-30'
    });
    expect(catReportRes.body.data.total_expense).toBe('5600.00');
    expect(catReportRes.body.data.categories).toEqual([
      {
        category_id: accounts.grocery.id,
        category_name: 'Grocery',
        total_amount: '3500.00',
        percentage: '62.50',
        transaction_count: 2
      },
      {
        category_id: accounts.dining.id,
        category_name: 'Dining',
        total_amount: '2100.00',
        percentage: '37.50',
        transaction_count: 2
      }
    ]);

    // F-18 (Audit History): 2 immutable logs ordered reverse-chronologically by BIGINT sequence_number DESC
    const auditRes = await request(app)
      .get(`/api/transactions/${duplicatedTxnId}/audit-history`)
      .set('Cookie', tenant.cookie);
    expect(auditRes.status).toBe(200);
    const logs = auditRes.body.data.audit_logs;
    expect(logs).toHaveLength(2);
    expect(typeof logs[0].sequence_number).toBe('string');
    expect(typeof logs[1].sequence_number).toBe('string');
    expect(BigInt(logs[0].sequence_number) > BigInt(logs[1].sequence_number)).toBe(true);
    expect(logs[0].new_snapshot.total_amount).toBe('2600.00');
    expect(logs[1].new_snapshot.total_amount).toBe('2500.00');

    // F-18 (Account Archival): Non-zero CASH account (4000.00) rejected; zero-balance Friend Loan (0.00) succeeds
    const nonZeroArchRes = await request(app)
      .patch(`/api/accounts/${savingsId}/archive`)
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({ is_archived: true });
    expect(nonZeroArchRes.status).toBe(422);
    expect(nonZeroArchRes.body.error.code).toBe('ACCOUNT_BALANCE_NON_ZERO');

    const zeroArchRes = await request(app)
      .patch(`/api/accounts/${friendLoanId}/archive`)
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({ is_archived: true });
    expect(zeroArchRes.status).toBe(200);
    expect(zeroArchRes.body.data.account.is_archived).toBe(true);

    // F-18 (Archived Guard): Posting to archived Friend Loan rejected with 422 ACCOUNT_ARCHIVED
    const postArchivedRes = await request(app)
      .post('/api/transactions/loan-given')
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', tenant.cookie)
      .send({
        from_account_id: accounts.checking.id,
        to_account_id: friendLoanId,
        amount: '500.00',
        transaction_date: '2026-11-11',
        description: 'Blocked on Archived Account'
      });
    expect(postArchivedRes.status).toBe(422);
    expect(postArchivedRes.body.error.code).toBe('ACCOUNT_ARCHIVED');

    // =========================================================================
    // FINAL LEDGER & SUMMARY RECONCILIATION (F-08)
    // Checking = 10000 + 20000 - 1000 - 4000 - 1500 + 1500 + 2000 - 200 = 26800.00
    // Emergency Savings = 4000.00 => Aggregate Bank Balance = 30800.00
    // Visa CC = 3000 - 1000 + 2600 = 4600.00; Personal Loan = 2000 - 200 = 1800.00 => Aggregate Debt = 6400.00
    // Total Income = 20000.00; Total Expense = 5600.00
    // =========================================================================
    const summaryRes = await request(app).get('/api/reports/summary').set('Cookie', tenant.cookie);
    expect(summaryRes.status).toBe(200);
    expect(summaryRes.body.data.bank_balance).toBe(30800.0);
    expect(summaryRes.body.data.credit_debt).toBe(6400.0);
    expect(summaryRes.body.data.total_income).toBe(20000.0);
    expect(summaryRes.body.data.total_expense).toBe(5600.0);
    expect(summaryRes.body.data.category_breakdown['Dining']).toBe(2100.0);
    expect(summaryRes.body.data.category_breakdown['Grocery']).toBe(3500.0);

    // Confirm user_demo baseline untouched
    await assertDemoUserUnmodified(prisma, demoUserSnapshot);
  });

  it('TEST-FINAL-SEC-01: enforces complete backend auth (401), role boundaries (403 BR-10/F-19), fail-closed is_active (403), cross-user isolation (404 BR-01), and bcrypt cost >= 10 (NFR-SEC-01) across all Sprint 1–3 endpoints', async (ctx) => {
    if (!isCI && !allowLiveDb) {
      ctx.skip();
      return;
    }

    const userA = await createIsolatedUser('sec_user_a', 'USER');
    const userB = await createIsolatedUser('sec_user_b', 'USER');
    const disabledTarget = await createIsolatedUser('sec_disabled', 'USER');
    const admin = await createIsolatedUser('sec_admin', 'ADMIN', { seedAccounts: false });

    // NFR-SEC-01 Check: Verify persisted bcrypt hash format and work factor >= 10
    const persistedUserA = await prisma.user.findUnique({ where: { id: userA.user.id } });
    expect(persistedUserA).not.toBeNull();
    const costMatch = persistedUserA!.password_hash.match(/^\$2[ab]\$(\d{2})\$/);
    expect(costMatch).not.toBeNull();
    expect(Number(costMatch![1])).toBeGreaterThanOrEqual(10);

    // Seed positive balances on User A Checking and User B loan accounts so cross-tenant
    // loan-recovery / loan-repayment attempts fail strictly on BR-01 ownership (404 NOT_FOUND)
    // rather than zero-balance or insufficient-funds checks.
    await prisma.account.update({
      where: { id: userA.accounts!.checking.id },
      data: { opening_balance: new Prisma.Decimal('5000.00') }
    });

    // Seed real Sprint 2/3 records owned by User B so cross-tenant checks use real persisted UUIDs
    const userBLoanGiven = await prisma.account.create({
      data: {
        user_id: userB.user.id,
        name: 'User B Friend Loan',
        normalized_name: 'user b friend loan',
        type: 'LOAN_GIVEN',
        subtype: 'DEFAULT',
        opening_balance: new Prisma.Decimal('1000.00')
      }
    });
    const userBGenLoan = await prisma.account.create({
      data: {
        user_id: userB.user.id,
        name: 'User B Personal Loan',
        normalized_name: 'user b personal loan',
        type: 'LOAN_TAKEN',
        subtype: 'GENERAL_LOAN',
        opening_balance: new Prisma.Decimal('1000.00')
      }
    });
    const userBExpenseRes = await request(app)
      .post('/api/transactions/expense')
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', userB.cookie)
      .send({
        primary_account_id: userB.accounts!.cc.id,
        total_amount: '1200.00',
        transaction_date: '2026-11-15',
        description: 'User B Private Expense',
        allocations: [{ target_account_id: userB.accounts!.dining.id, amount: '1200.00' }]
      });
    expect(userBExpenseRes.status).toBe(201);
    const userBTxnId = userBExpenseRes.body.data.transaction.id as string;

    // -------------------------------------------------------------------------
    // 1. UNAUTHENTICATED ACCESS MATRIX (401 UNAUTHORIZED, BR-09)
    // -------------------------------------------------------------------------
    const unauthChecks: Array<{ method: 'get' | 'post' | 'patch' | 'put'; path: string; body?: object }> = [
      { method: 'get', path: '/api/accounts' },
      { method: 'post', path: '/api/accounts', body: { name: 'Anon', type: 'CASH' } },
      { method: 'patch', path: `/api/accounts/${userB.accounts!.checking.id}`, body: { name: 'Hacked' } },
      { method: 'patch', path: `/api/accounts/${userB.accounts!.checking.id}/archive`, body: { is_archived: true } },
      { method: 'post', path: '/api/transactions/transfer', body: {} },
      { method: 'post', path: '/api/transactions/loan-given', body: {} },
      { method: 'post', path: '/api/transactions/loan-recovery', body: {} },
      { method: 'post', path: '/api/transactions/loan-borrowing', body: {} },
      { method: 'post', path: '/api/transactions/loan-repayment', body: {} },
      { method: 'patch', path: `/api/transactions/${userBTxnId}/favorite`, body: { is_favorite: true } },
      { method: 'post', path: `/api/transactions/${userBTxnId}/duplicate`, body: {} },
      { method: 'put', path: `/api/transactions/${userBTxnId}`, body: {} },
      { method: 'get', path: `/api/transactions/${userBTxnId}/audit-history` },
      { method: 'get', path: '/api/reports/categories' },
      { method: 'get', path: '/api/admin/users' },
      { method: 'patch', path: `/api/admin/users/${userB.user.id}/status`, body: { is_active: false } }
    ];

    for (const check of unauthChecks) {
      let req = request(app)[check.method](check.path).set('Origin', TRUSTED_ORIGIN);
      if (check.body !== undefined) {
        req = req.set('Content-Type', 'application/json').send(check.body);
      }
      const res = await req;
      expect(res.status, `Unauth ${check.method.toUpperCase()} ${check.path}`).toBe(401);
      expect(res.body.error.code).toBe('UNAUTHORIZED');
    }

    // -------------------------------------------------------------------------
    // 2. ADMIN FINANCIAL PRIVACY MATRIX (403 BR-10, incl. DEF-OUT-01 mixed-case)
    // -------------------------------------------------------------------------
    const adminForbiddenFinancialChecks: Array<{
      method: 'get' | 'post' | 'patch' | 'put';
      path: string;
      body?: object;
    }> = [
      { method: 'get', path: '/api/accounts' },
      { method: 'get', path: '/api/Accounts/' },
      { method: 'post', path: '/api/accounts', body: { name: 'Admin Cash', type: 'CASH' } },
      { method: 'patch', path: `/api/accounts/${userB.accounts!.checking.id}/archive`, body: { is_archived: true } },
      { method: 'post', path: '/api/transactions/transfer', body: {} },
      { method: 'post', path: '/api/Transactions/loan-given', body: {} },
      { method: 'post', path: '/api/transactions/loan-recovery', body: {} },
      { method: 'post', path: '/api/transactions/loan-borrowing', body: {} },
      { method: 'post', path: '/api/transactions/loan-repayment', body: {} },
      { method: 'patch', path: `/api/transactions/${userBTxnId}/favorite`, body: { is_favorite: true } },
      { method: 'post', path: `/api/transactions/${userBTxnId}/duplicate`, body: {} },
      { method: 'put', path: `/api/transactions/${userBTxnId}`, body: {} },
      { method: 'get', path: `/api/Transactions/${userBTxnId}/audit-history` },
      { method: 'get', path: '/api/reports/categories' },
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

    // Verify ADMIN succeeds on non-financial user directory with zero password_hash or financial fields (F-19, NFR-SEC-01)
    const adminDirRes = await request(app).get('/api/admin/users').set('Cookie', admin.cookie);
    expect(adminDirRes.status).toBe(200);
    const listedUsers = adminDirRes.body.data.users as Array<Record<string, unknown>>;
    expect(listedUsers.length).toBeGreaterThanOrEqual(4);
    for (const u of listedUsers) {
      expect(u).not.toHaveProperty('password_hash');
      expect(u).not.toHaveProperty('accounts');
      expect(u).not.toHaveProperty('transactions');
    }

    // -------------------------------------------------------------------------
    // 3. STANDARD USER BARRED FROM ADMIN ENDPOINTS (403 ADMIN_ONLY_ENDPOINT)
    // -------------------------------------------------------------------------
    const userAdminGetRes = await request(app).get('/api/admin/users').set('Cookie', userA.cookie);
    expect(userAdminGetRes.status).toBe(403);
    expect(userAdminGetRes.body.error.code).toBe('ADMIN_ONLY_ENDPOINT');

    const userAdminPatchRes = await request(app)
      .patch(`/api/admin/users/${userB.user.id}/status`)
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', userA.cookie)
      .send({ is_active: false });
    expect(userAdminPatchRes.status).toBe(403);
    expect(userAdminPatchRes.body.error.code).toBe('ADMIN_ONLY_ENDPOINT');

    // -------------------------------------------------------------------------
    // 4. FAIL-CLOSED DISABLED USER ENFORCEMENT (403 ACCOUNT_DISABLED, FR-04)
    // -------------------------------------------------------------------------
    const disableRes = await request(app)
      .patch(`/api/admin/users/${disabledTarget.user.id}/status`)
      .set('Origin', TRUSTED_ORIGIN)
      .set('Content-Type', 'application/json')
      .set('Cookie', admin.cookie)
      .send({ is_active: false });
    expect(disableRes.status).toBe(200);

    // Previously valid JWT cookie is immediately revoked on all Sprint 1–3 endpoints
    const disabledPaths: Array<{ method: 'get' | 'post'; path: string; body?: object }> = [
      { method: 'get', path: '/api/auth/me' },
      { method: 'get', path: '/api/accounts' },
      { method: 'get', path: '/api/reports/categories' },
      { method: 'post', path: '/api/transactions/transfer', body: {} }
    ];
    for (const check of disabledPaths) {
      let req = request(app)[check.method](check.path).set('Origin', TRUSTED_ORIGIN).set('Cookie', disabledTarget.cookie);
      if (check.body !== undefined) {
        req = req.set('Content-Type', 'application/json').send(check.body);
      }
      const res = await req;
      expect(res.status, `Disabled ${check.method.toUpperCase()} ${check.path}`).toBe(403);
      expect(res.body.error.code).toBe('ACCOUNT_DISABLED');
    }

    // -------------------------------------------------------------------------
    // 5. CROSS-USER TENANCY ISOLATION ACROSS ALL SPRINT 2–3 ENDPOINTS (404 BR-01)
    // -------------------------------------------------------------------------
    const txCountBeforeCrossTenant = await prisma.transaction.count({
      where: { user_id: { in: [userA.user.id, userB.user.id] } }
    });
    const allocCountBeforeCrossTenant = await prisma.allocationLine.count({
      where: { transaction: { user_id: { in: [userA.user.id, userB.user.id] } } }
    });
    const userAAccountsBeforeRes = await request(app).get('/api/accounts').set('Cookie', userA.cookie);
    const userBAccountsBeforeRes = await request(app).get('/api/accounts').set('Cookie', userB.cookie);
    expect(userAAccountsBeforeRes.status).toBe(200);
    expect(userBAccountsBeforeRes.status).toBe(200);
    const snapshotBalances = (accounts: Array<{ id: string; current_balance: number }>) =>
      Object.fromEntries(accounts.map((a) => [a.id, a.current_balance]));
    const userABalancesBefore = snapshotBalances(userAAccountsBeforeRes.body.data.accounts);
    const userBBalancesBefore = snapshotBalances(userBAccountsBeforeRes.body.data.accounts);

    const crossTenant404Checks: Array<{
      method: 'get' | 'post' | 'patch' | 'put';
      path: string;
      body?: object;
    }> = [
      { method: 'get', path: `/api/accounts/${userB.accounts!.checking.id}` },
      { method: 'patch', path: `/api/accounts/${userB.accounts!.checking.id}`, body: { name: 'Stolen Bank' } },
      { method: 'patch', path: `/api/accounts/${userB.accounts!.checking.id}/archive`, body: { is_archived: true } },
      {
        method: 'post',
        path: '/api/transactions/transfer',
        body: {
          from_account_id: userA.accounts!.checking.id,
          to_account_id: userB.accounts!.checking.id,
          amount: '100.00',
          transaction_date: '2026-11-16',
          description: 'Cross-Tenant Transfer'
        }
      },
      {
        method: 'post',
        path: '/api/transactions/loan-given',
        body: {
          from_account_id: userA.accounts!.checking.id,
          to_account_id: userBLoanGiven.id,
          amount: '100.00',
          transaction_date: '2026-11-16',
          description: 'Cross-Tenant Loan Given'
        }
      },
      {
        method: 'post',
        path: '/api/transactions/loan-recovery',
        body: {
          from_account_id: userBLoanGiven.id,
          to_account_id: userA.accounts!.checking.id,
          amount: '100.00',
          transaction_date: '2026-11-16',
          description: 'Cross-Tenant Loan Recovery'
        }
      },
      {
        method: 'post',
        path: '/api/transactions/loan-borrowing',
        body: {
          from_account_id: userBGenLoan.id,
          to_account_id: userA.accounts!.checking.id,
          amount: '100.00',
          transaction_date: '2026-11-16',
          description: 'Cross-Tenant Loan Borrowing'
        }
      },
      {
        method: 'post',
        path: '/api/transactions/loan-repayment',
        body: {
          from_account_id: userA.accounts!.checking.id,
          to_account_id: userBGenLoan.id,
          amount: '100.00',
          transaction_date: '2026-11-16',
          description: 'Cross-Tenant Loan Repayment'
        }
      },
      { method: 'patch', path: `/api/transactions/${userBTxnId}/favorite`, body: { is_favorite: true } },
      { method: 'post', path: `/api/transactions/${userBTxnId}/duplicate`, body: {} },
      {
        method: 'put',
        path: `/api/transactions/${userBTxnId}`,
        body: {
          total_amount: '1200.00',
          transaction_date: '2026-11-15',
          description: 'Cross-Tenant Correction Attempt',
          allocations: [{ target_account_id: userA.accounts!.dining.id, amount: '1200.00' }]
        }
      },
      { method: 'get', path: `/api/transactions/${userBTxnId}/audit-history` }
    ];

    for (const check of crossTenant404Checks) {
      let req = request(app)[check.method](check.path).set('Origin', TRUSTED_ORIGIN).set('Cookie', userA.cookie);
      if (check.body !== undefined) {
        req = req.set('Content-Type', 'application/json').send(check.body);
      }
      const res = await req;
      expect(res.status, `Cross-tenant ${check.method.toUpperCase()} ${check.path}`).toBe(404);
      expect(res.body.error.code).toBe('NOT_FOUND');
    }

    // Confirm zero transactions/allocations were created and zero account balances changed across all 12 cross-tenant attempts
    const txCountAfterCrossTenant = await prisma.transaction.count({
      where: { user_id: { in: [userA.user.id, userB.user.id] } }
    });
    const allocCountAfterCrossTenant = await prisma.allocationLine.count({
      where: { transaction: { user_id: { in: [userA.user.id, userB.user.id] } } }
    });
    expect(txCountAfterCrossTenant).toBe(txCountBeforeCrossTenant);
    expect(allocCountAfterCrossTenant).toBe(allocCountBeforeCrossTenant);

    const userAAccountsAfterRes = await request(app).get('/api/accounts').set('Cookie', userA.cookie);
    const userBAccountsAfterRes = await request(app).get('/api/accounts').set('Cookie', userB.cookie);
    expect(userAAccountsAfterRes.status).toBe(200);
    expect(userBAccountsAfterRes.status).toBe(200);
    expect(snapshotBalances(userAAccountsAfterRes.body.data.accounts)).toEqual(userABalancesBefore);
    expect(snapshotBalances(userBAccountsAfterRes.body.data.accounts)).toEqual(userBBalancesBefore);

    // Cross-tenant search & category report return zero User B data
    const crossSearchRes = await request(app)
      .get(`/api/transactions?accountId=${userB.accounts!.cc.id}&q=Private`)
      .set('Cookie', userA.cookie);
    expect(crossSearchRes.status).toBe(200);
    expect(crossSearchRes.body.data.transactions).toEqual([]);

    const crossReportRes = await request(app)
      .get('/api/reports/categories?startDate=2026-11-01&endDate=2026-11-30')
      .set('Cookie', userA.cookie);
    expect(crossReportRes.status).toBe(200);
    expect(crossReportRes.body.data.total_expense).toBe('0.00');
    expect(crossReportRes.body.data.categories).toEqual([]);
  });
});
