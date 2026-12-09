import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.js';
import {
  getFinancialSummary,
  getCategorySpendingReport,
  FinancialSummaryData,
  CategorySpendingReportData
} from '../api/reportApi.js';
import { getTransactions, HistoryTransaction } from '../api/transactionApi.js';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();

  const [summary, setSummary] = useState<FinancialSummaryData | null>(null);
  const [summaryLoading, setSummaryLoading] = useState<boolean>(true);
  const [summaryError, setSummaryError] = useState<string | null>(null);

  const [recentTransactions, setRecentTransactions] = useState<HistoryTransaction[]>([]);
  const [historyLoading, setHistoryLoading] = useState<boolean>(true);
  const [historyError, setHistoryError] = useState<string | null>(null);

  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [categoryReport, setCategoryReport] = useState<CategorySpendingReportData | null>(null);
  const [categoryLoading, setCategoryLoading] = useState<boolean>(false);
  const [categoryError, setCategoryError] = useState<string | null>(null);

  const isMountedRef = useRef<boolean>(true);
  const categoryRequestIdRef = useRef<number>(0);
  const summaryRequestIdRef = useRef<number>(0);
  const historyRequestIdRef = useRef<number>(0);

  const loadCategoryReport = async (sDate?: string, eDate?: string) => {
    if (typeof getCategorySpendingReport !== 'function') return;
    const requestId = ++categoryRequestIdRef.current;
    setCategoryLoading(true);
    setCategoryError(null);
    setCategoryReport(null);
    try {
      const data = await getCategorySpendingReport({
        startDate: sDate || undefined,
        endDate: eDate || undefined
      });
      if (!isMountedRef.current || requestId !== categoryRequestIdRef.current) return;
      if (data && Array.isArray(data.categories)) {
        setCategoryReport(data);
      }
    } catch (err: any) {
      if (!isMountedRef.current || requestId !== categoryRequestIdRef.current) return;
      setCategoryReport(null);
      const msg = err?.response?.data?.error?.message || err?.message || 'Failed to load category spending';
      setCategoryError(msg);
    } finally {
      if (isMountedRef.current && requestId === categoryRequestIdRef.current) {
        setCategoryLoading(false);
      }
    }
  };

  const loadSummary = async () => {
    const requestId = ++summaryRequestIdRef.current;
    setSummaryLoading(true);
    setSummaryError(null);
    try {
      const summaryData = await getFinancialSummary();
      if (!isMountedRef.current || requestId !== summaryRequestIdRef.current) return;
      setSummary(summaryData);
    } catch (err: any) {
      if (!isMountedRef.current || requestId !== summaryRequestIdRef.current) return;
      const msg = err?.response?.data?.error?.message || err?.message || 'Failed to load financial summary';
      setSummaryError(msg);
    } finally {
      if (isMountedRef.current && requestId === summaryRequestIdRef.current) {
        setSummaryLoading(false);
      }
    }
  };

  const loadRecentTransactions = async () => {
    const requestId = ++historyRequestIdRef.current;
    setHistoryLoading(true);
    setHistoryError(null);
    try {
      const txns = await getTransactions();
      if (!isMountedRef.current || requestId !== historyRequestIdRef.current) return;
      setRecentTransactions(Array.isArray(txns) ? txns.slice(0, 5) : []);
    } catch {
      if (!isMountedRef.current || requestId !== historyRequestIdRef.current) return;
      setHistoryError('Unable to load recent transactions.');
    } finally {
      if (isMountedRef.current && requestId === historyRequestIdRef.current) {
        setHistoryLoading(false);
      }
    }
  };

  const fetchDashboardData = async () => {
    await Promise.all([loadSummary(), loadRecentTransactions(), loadCategoryReport(startDate, endDate)]);
  };

  useEffect(() => {
    isMountedRef.current = true;
    fetchDashboardData();
    return () => {
      isMountedRef.current = false;
      categoryRequestIdRef.current += 1;
      summaryRequestIdRef.current += 1;
      historyRequestIdRef.current += 1;
    };
  }, []);

  const formatCurrency = (amount: number | undefined): string => {
    if (amount === undefined || isNaN(amount)) return '0.00 THB';
    return `${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} THB`;
  };

  return (
    <div>
      {/* Page Header & Quick Actions */}
      <div className="wf-page-header">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <h2 className="wf-page-title">Welcome, {user?.username}!</h2>
            <p className="wf-page-subtitle">
              Role: <span className="badge bg-primary">{user?.role}</span>
              <span className="mx-2 text-muted">&bull;</span>
              Email: {user?.email}
            </p>
          </div>
          <div className="d-flex gap-2 flex-wrap">
            <Link to="/accounts" className="btn btn-success btn-sm d-inline-flex align-items-center gap-1" id="btn-quick-income">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              <span className="visually-hidden">+</span>{' '}Record Income
            </Link>
            <Link to="/accounts" className="btn btn-navy btn-sm d-inline-flex align-items-center gap-1" id="btn-quick-expense">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
              </svg>
              <span className="visually-hidden">-</span>{' '}Record Expense
            </Link>
            <Link to="/accounts" className="btn btn-primary btn-sm d-inline-flex align-items-center gap-1" id="btn-quick-repayment">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <line x1="2" y1="10" x2="22" y2="10" />
              </svg>
              <span>Pay Debt</span>
            </Link>
            <Link to="/accounts" className="btn btn-outline-primary btn-sm d-inline-flex align-items-center gap-1" id="btn-quick-transfer">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <polyline points="17 1 21 5 17 9" />
                <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                <polyline points="7 23 3 19 7 15" />
                <path d="M21 13v2a4 4 0 0 1-4 4H3" />
              </svg>
              <span>Transfer Cash</span>
            </Link>
            <Link to="/transactions" className="btn btn-outline-secondary btn-sm d-inline-flex align-items-center gap-1" id="btn-view-history">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span>History</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Summary Error Alert */}
      {summaryError && (
        <div className="alert alert-danger d-flex justify-content-between align-items-center mb-4" role="alert" data-testid="summary-error-alert">
          <div>
            <strong>Error:</strong> {summaryError}
          </div>
          <button className="btn btn-outline-danger btn-sm" onClick={fetchDashboardData}>
            Retry
          </button>
        </div>
      )}

      {/* Loading State for Summary */}
      {summaryLoading ? (
        <div className="d-flex justify-content-center align-items-center py-5" data-testid="dashboard-loading">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading dashboard metrics...</span>
          </div>
        </div>
      ) : summary ? (
        <>
          {/* 4 Summary Metric Cards (AC-08-1) */}
          <div className="row g-3 mb-4" data-testid="summary-cards">
            {/* 1. Checking Bank Balance */}
            <div className="col-12 col-sm-6 col-xl-3">
              <div className="wf-metric-card accent-success">
                <div className="d-flex justify-content-between align-items-start gap-2">
                  <span className="wf-metric-label">Checking Bank Balance</span>
                  <span className="wf-metric-icon icon-success" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
                      <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
                    </svg>
                  </span>
                </div>
                <h3 className="wf-metric-value text-success" data-testid="metric-bank-balance">
                  {formatCurrency(summary.bank_balance)}
                </h3>
                <small className="text-muted">Liquid cash funds</small>
              </div>
            </div>

            {/* 2. Credit Card Debt */}
            <div className="col-12 col-sm-6 col-xl-3">
              <div className="wf-metric-card accent-danger">
                <div className="d-flex justify-content-between align-items-start gap-2">
                  <span className="wf-metric-label">Credit Card Debt</span>
                  <span className="wf-metric-icon icon-danger" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="5" width="20" height="14" rx="2" />
                      <line x1="2" y1="10" x2="22" y2="10" />
                    </svg>
                  </span>
                </div>
                <h3
                  className={`wf-metric-value ${summary.credit_debt === 0 ? 'text-secondary' : 'text-danger'}`}
                  data-testid="metric-credit-debt"
                >
                  {formatCurrency(summary.credit_debt)}
                </h3>
                <small className="text-muted">
                  {summary.credit_debt === 0 ? 'Fully settled (0 debt)' : 'Outstanding liability'}
                </small>
              </div>
            </div>

            {/* 3. Total Income */}
            <div className="col-12 col-sm-6 col-xl-3">
              <div className="wf-metric-card accent-blue">
                <div className="d-flex justify-content-between align-items-start gap-2">
                  <span className="wf-metric-label">Total Income</span>
                  <span className="wf-metric-icon icon-blue" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                      <polyline points="17 6 23 6 23 12" />
                    </svg>
                  </span>
                </div>
                <h3 className="wf-metric-value" style={{ color: 'var(--wf-accent)' }} data-testid="metric-total-income">
                  {formatCurrency(summary.total_income)}
                </h3>
                <small className="text-muted">Excludes opening balance</small>
              </div>
            </div>

            {/* 4. Total Expense */}
            <div className="col-12 col-sm-6 col-xl-3">
              <div className="wf-metric-card accent-warning">
                <div className="d-flex justify-content-between align-items-start gap-2">
                  <span className="wf-metric-label">Total Expenses</span>
                  <span className="wf-metric-icon icon-warning" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
                      <polyline points="17 18 23 18 23 12" />
                    </svg>
                  </span>
                </div>
                <h3 className="wf-metric-value text-dark" data-testid="metric-total-expense">
                  {formatCurrency(summary.total_expense)}
                </h3>
                <small className="text-muted">Excludes debt repayments</small>
              </div>
            </div>
          </div>

          {/* Lower Pane: Category Breakdown & Recent Transactions */}
          <div className="row g-4 mb-4">
            {/* Expense Category Breakdown */}
            <div className="col-12 col-lg-5">
              <div className="card h-100">
                <div className="card-header py-3">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="fw-bold mb-0" style={{ color: 'var(--wf-navy)' }}>
                      Expense Category Breakdown
                    </h5>
                    {categoryReport && (
                      <span
                        className="badge wf-tabular"
                        style={{
                          backgroundColor: 'var(--wf-light-blue)',
                          color: 'var(--wf-navy)',
                          border: '1px solid var(--wf-light-blue-border)'
                        }}
                        data-testid="category-report-total"
                      >
                        Total: {Number(categoryReport.total_expense).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} THB
                      </span>
                    )}
                  </div>
                  <div className="d-flex gap-2 align-items-end flex-wrap">
                    <div>
                      <label htmlFor="report-start-date" className="form-label small text-muted mb-1">
                        Start Date
                      </label>
                      <input
                        id="report-start-date"
                        type="date"
                        className="form-control form-control-sm"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                      />
                    </div>
                    <div>
                      <label htmlFor="report-end-date" className="form-label small text-muted mb-1">
                        End Date
                      </label>
                      <input
                        id="report-end-date"
                        type="date"
                        className="form-control form-control-sm"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                      />
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={() => loadCategoryReport(startDate, endDate)}
                    >
                      Apply
                    </button>
                    {(startDate || endDate) && (
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => {
                          setStartDate('');
                          setEndDate('');
                          loadCategoryReport('', '');
                        }}
                      >
                        Reset
                      </button>
                    )}
                  </div>
                </div>
                <div className="card-body" data-testid="category-breakdown-section">
                  {categoryError && (
                    <div className="alert alert-danger py-2 small" role="alert" data-testid="category-report-error">
                      {categoryError}
                    </div>
                  )}
                  {categoryLoading ? (
                    <div className="text-center py-4 text-muted">Loading category report...</div>
                  ) : categoryError ? null : categoryReport ? (
                    categoryReport.categories.length > 0 ? (
                      <div className="d-flex flex-column gap-3">
                        {categoryReport.categories.map((cat) => {
                          const pctNum = Number(cat.percentage);
                          const amtNum = Number(cat.total_amount);
                          return (
                            <div key={cat.category_id} data-testid={`category-row-${cat.category_name}`}>
                              <div className="d-flex justify-content-between align-items-center mb-1">
                                <span className="fw-semibold">
                                  {cat.category_name}{' '}
                                  <small className="text-muted">({cat.transaction_count} txns)</small>
                                </span>
                                <span className="fw-bold text-dark wf-tabular small">
                                  {formatCurrency(amtNum)} ({cat.percentage}%)
                                </span>
                              </div>
                              <div className="progress" style={{ height: '8px' }}>
                                <div
                                  className="progress-bar bg-primary"
                                  role="progressbar"
                                  style={{ width: `${pctNum}%` }}
                                  aria-valuenow={pctNum}
                                  aria-valuemin={0}
                                  aria-valuemax={100}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="text-center py-4 text-muted">
                        <p className="mb-0">No expense allocations recorded for this period.</p>
                      </div>
                    )
                  ) : summary.categories && summary.categories.length > 0 ? (
                    <div className="d-flex flex-column gap-3">
                      {summary.categories.map((cat) => {
                        const percentage = summary.total_expense > 0
                          ? Math.round((cat.amount / summary.total_expense) * 100)
                          : 0;

                        return (
                          <div key={cat.name} data-testid={`category-row-${cat.name}`}>
                            <div className="d-flex justify-content-between align-items-center mb-1">
                              <span className="fw-semibold">{cat.name}</span>
                              <span className="fw-bold text-dark wf-tabular small">
                                {formatCurrency(cat.amount)} ({percentage}%)
                              </span>
                            </div>
                            <div className="progress" style={{ height: '8px' }}>
                              <div
                                className="progress-bar bg-primary"
                                role="progressbar"
                                style={{ width: `${percentage}%` }}
                                aria-valuenow={percentage}
                                aria-valuemin={0}
                                aria-valuemax={100}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-4 text-muted">
                      <p className="mb-0">No expense allocations recorded yet.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Recent Transaction Activity */}
            <div className="col-12 col-lg-7">
              <div className="card h-100">
                <div className="card-header py-3 d-flex justify-content-between align-items-center">
                  <h5 className="fw-bold mb-0" style={{ color: 'var(--wf-navy)' }}>
                    Recent Transactions
                  </h5>
                  <Link to="/transactions" className="btn btn-sm btn-outline-primary">
                    View Full History &rarr;
                  </Link>
                </div>
                <div className="card-body p-0" data-testid="recent-transactions-section">
                  {historyLoading ? (
                    <div className="text-center py-5 text-muted" data-testid="history-loading">
                      <div className="spinner-border spinner-border-sm text-secondary me-2" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                      <span>Loading recent transactions...</span>
                    </div>
                  ) : historyError ? (
                    <div className="p-4" data-testid="history-error-container">
                      <div className="alert alert-warning d-flex justify-content-between align-items-center mb-0" role="alert">
                        <span>{historyError}</span>
                        <button className="btn btn-outline-dark btn-sm" onClick={loadRecentTransactions}>
                          Retry
                        </button>
                      </div>
                    </div>
                  ) : recentTransactions.length > 0 ? (
                    <div className="table-responsive">
                      <table className="table table-hover align-middle mb-0">
                        <thead>
                          <tr>
                            <th className="ps-3">Date</th>
                            <th>Type</th>
                            <th>Description</th>
                            <th className="text-end pe-3">Amount</th>
                          </tr>
                        </thead>
                        <tbody>
                          {recentTransactions.map((tx) => (
                            <tr key={tx.id}>
                              <td className="small text-muted ps-3 wf-tabular">{tx.transaction_date}</td>
                              <td>
                                <span
                                  className={`badge ${
                                    tx.form === 'RECEIVE_MONEY'
                                      ? 'bg-success'
                                      : tx.primary_account?.type === 'CASH'
                                      ? 'bg-primary'
                                      : 'bg-warning text-dark'
                                  }`}
                                >
                                  {tx.form === 'RECEIVE_MONEY'
                                    ? 'Income'
                                    : tx.primary_account?.type === 'CASH'
                                    ? 'Repayment'
                                    : 'Expense'}
                                </span>
                              </td>
                              <td className="small">{tx.description || 'Transaction'}</td>
                              <td
                                className={`text-end fw-bold small pe-3 wf-tabular ${
                                  tx.form === 'RECEIVE_MONEY' ? 'text-success' : 'text-danger'
                                }`}
                              >
                                {tx.form === 'RECEIVE_MONEY' ? '+' : '-'} {formatCurrency(tx.total_amount)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center py-5 text-muted" data-testid="history-empty">
                      <p className="mb-0">No transactions recorded yet.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
};
