import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.js';

export const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    setMobileOpen(false);
    await logout();
    navigate('/login');
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  const closeMobile = () => setMobileOpen(false);
  const avatarLetter = (user.username || 'U').charAt(0).toUpperCase();

  return (
    <>
      {/* Mobile / Tablet Sticky Header */}
      <header className="wf-mobile-topbar" data-testid="mobile-topbar">
        <Link className="d-flex align-items-center gap-2 text-white text-decoration-none" to="/">
          <span className="wf-brand-mark" style={{ width: 30, height: 30, fontSize: 14 }}>
            W
          </span>
          <span className="fw-bold">Whatsss</span>
        </Link>
        <button
          type="button"
          className="wf-menu-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        className={`wf-sidebar-backdrop ${mobileOpen ? 'is-open' : ''}`}
        onClick={closeMobile}
        aria-hidden="true"
      />

      {/* Persistent Desktop Sidebar / Collapsible Mobile Drawer */}
      <aside className={`wf-sidebar ${mobileOpen ? 'is-open' : ''}`} aria-label="Primary Navigation">
        <Link className="wf-sidebar-brand" to="/" onClick={closeMobile}>
          <span className="wf-brand-mark" aria-hidden="true">
            W
          </span>
          <div>
            <div className="wf-brand-title">Whatsss</div>
            <div className="wf-brand-subtitle">Personal Finance</div>
          </div>
        </Link>

        <nav className="wf-sidebar-nav">
          <div className="wf-nav-section-label">
            {user.role === 'ADMIN' ? 'Administration' : 'Workspace'}
          </div>

          {user.role === 'ADMIN' ? (
            <NavLink
              to="/admin/users"
              onClick={closeMobile}
              className={({ isActive }) => `wf-nav-link ${isActive ? 'active' : ''}`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              <span>User Directory</span>
            </NavLink>
          ) : (
            <>
              <NavLink
                to="/dashboard"
                onClick={closeMobile}
                className={({ isActive }) => `wf-nav-link ${isActive ? 'active' : ''}`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                </svg>
                <span>Dashboard</span>
              </NavLink>

              <NavLink
                to="/accounts"
                onClick={closeMobile}
                className={({ isActive }) => `wf-nav-link ${isActive ? 'active' : ''}`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <line x1="2" y1="10" x2="22" y2="10" />
                </svg>
                <span>Accounts</span>
              </NavLink>

              <NavLink
                to="/transactions"
                onClick={closeMobile}
                className={({ isActive }) => `wf-nav-link ${isActive ? 'active' : ''}`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="8" y1="6" x2="21" y2="6" />
                  <line x1="8" y1="12" x2="21" y2="12" />
                  <line x1="8" y1="18" x2="21" y2="18" />
                  <line x1="3" y1="6" x2="3.01" y2="6" />
                  <line x1="3" y1="12" x2="3.01" y2="12" />
                  <line x1="3" y1="18" x2="3.01" y2="18" />
                </svg>
                <span>Transactions</span>
              </NavLink>
            </>
          )}
        </nav>

        <div className="wf-sidebar-footer">
          <div className="wf-user-card">
            <div className="wf-user-avatar" aria-hidden="true">
              {avatarLetter}
            </div>
            <div className="wf-user-meta">
              <div className="wf-user-name" title={user.username}>
                {user.username}
              </div>
              <span className={`wf-role-pill ${user.role === 'ADMIN' ? 'role-admin' : 'role-user'}`}>
                {user.role}
              </span>
            </div>
          </div>
          <button type="button" className="wf-logout-btn" onClick={handleLogout}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};
