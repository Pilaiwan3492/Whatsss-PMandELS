import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.js';

export const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!username.trim() || !password) {
      setErrorMessage('Please enter both username/email and password.');
      return;
    }

    try {
      setIsSubmitting(true);
      await login(username, password);
      navigate('/dashboard');
    } catch (err: any) {
      if (err.response?.data?.error?.message) {
        setErrorMessage(err.response.data.error.message);
      } else {
        setErrorMessage('Failed to sign in. Please verify your credentials.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="wf-auth-card">
      <div className="wf-auth-header">
        <div className="d-inline-flex align-items-center justify-content-center mb-3">
          <span className="wf-brand-mark" style={{ width: 44, height: 44, fontSize: 20 }}>
            W
          </span>
        </div>
        <h3 className="fw-bold mb-1 text-white" style={{ fontSize: '1.35rem' }}>
          Sign In to Whatsss
        </h3>
        <p className="mb-0 small" style={{ color: 'rgba(255, 255, 255, 0.72)' }}>
          Personal Money &amp; Expense Logging System
        </p>
      </div>

      <div className="wf-auth-body">
        {errorMessage && (
          <div className="alert alert-danger py-2 small mb-3" role="alert">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="login-username" className="form-label small fw-semibold text-secondary">
              Username or Email
            </label>
            <input
              id="login-username"
              type="text"
              className="form-control py-2"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. user_demo"
              disabled={isSubmitting}
              autoFocus
            />
          </div>

          <div className="mb-4">
            <label htmlFor="login-password" className="form-label small fw-semibold text-secondary">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              className="form-control py-2"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              disabled={isSubmitting}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 py-2 fw-semibold"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {import.meta.env.DEV && (
          <div
            className="mt-4 pt-3 border-top text-muted small text-center rounded-2 p-2"
            style={{ backgroundColor: 'var(--wf-light-blue)' }}
            data-testid="demo-credentials-box"
          >
            <p className="mb-1 fw-semibold text-secondary">Demo Credentials (Development Only):</p>
            <code>user_demo / Password123!</code> (USER)
            <br />
            <code>admin_demo / Password123!</code> (ADMIN)
          </div>
        )}
      </div>
    </div>
  );
};
