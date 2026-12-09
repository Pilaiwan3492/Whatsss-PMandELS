import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar.js';
import { LoginPage } from './pages/LoginPage.js';
import { DashboardPage } from './pages/DashboardPage.js';
import { AccountListPage } from './pages/AccountListPage.js';
import { TransactionHistoryPage } from './pages/TransactionHistoryPage.js';
import { AdminUserDirectoryPage } from './pages/AdminUserDirectoryPage.js';
import { AccessDeniedPage } from './pages/AccessDeniedPage.js';
import { ProtectedRoute } from './components/ProtectedRoute.js';
import { useAuth } from './context/AuthContext.js';

export const App: React.FC = () => {
  const { isAuthenticated, role, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="wf-standalone-shell">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading application...</span>
        </div>
      </div>
    );
  }

  const defaultAuthenticatedRoute = role === 'ADMIN' ? '/admin/users' : '/dashboard';
  const isStandaloneLayout =
    !isAuthenticated ||
    location.pathname === '/login' ||
    location.pathname === '/access-denied';

  const routes = (
    <Routes>
      <Route
        path="/"
        element={isAuthenticated ? <Navigate to={defaultAuthenticatedRoute} replace /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to={defaultAuthenticatedRoute} replace /> : <LoginPage />}
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute disallowAdmin={true}>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/accounts"
        element={
          <ProtectedRoute disallowAdmin={true}>
            <AccountListPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/transactions"
        element={
          <ProtectedRoute disallowAdmin={true}>
            <TransactionHistoryPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute requireAdmin={true}>
            <AdminUserDirectoryPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/access-denied"
        element={
          <ProtectedRoute>
            <AccessDeniedPage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );

  if (isStandaloneLayout) {
    return <main className="wf-standalone-shell">{routes}</main>;
  }

  return (
    <div className="wf-shell">
      <Navbar />
      <div className="wf-main-wrap">
        <main className="wf-main-content">{routes}</main>
      </div>
    </div>
  );
};
