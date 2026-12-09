import React, { useEffect, useState } from 'react';
import { getAdminUsers, updateAdminUserStatus, PlatformUser } from '../api/adminApi.js';
import { useAuth } from '../context/AuthContext.js';

export const AdminUserDirectoryPage: React.FC = () => {
  const { user: currentAdmin } = useAuth();
  const [users, setUsers] = useState<PlatformUser[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const loadUsers = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const list = await getAdminUsers();
      setUsers(list);
    } catch (err: any) {
      setErrorMessage(
        err?.response?.data?.error?.message || err?.message || 'Failed to load platform user directory.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleToggleStatus = async (target: PlatformUser) => {
    setUpdatingId(target.id);
    setErrorMessage(null);
    setActionFeedback(null);
    const nextStatus = !target.is_active;
    try {
      const updated = await updateAdminUserStatus(target.id, nextStatus);
      setUsers((prev) =>
        prev.map((u) => (u.id === target.id ? { ...u, is_active: updated.is_active } : u))
      );
      setActionFeedback(
        `User "${target.username}" is now ${updated.is_active ? 'Active' : 'Disabled'}.`
      );
    } catch (err: any) {
      setErrorMessage(
        err?.response?.data?.error?.message || err?.message || 'Failed to update user access status.'
      );
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div>
      <div className="wf-page-header">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <h2 className="wf-page-title">Platform User Directory &amp; Governance</h2>
            <p className="wf-page-subtitle">
              Manage platform account access status (FR-03, FR-04). User financial ledgers remain strictly private per Security Policy (BR-10).
            </p>
          </div>
          <button
            className="btn btn-outline-primary btn-sm"
            onClick={loadUsers}
            data-testid="btn-refresh-users"
          >
            ↻ Refresh
          </button>
        </div>
      </div>

      {actionFeedback && (
        <div className="alert alert-success py-2 small mb-3" role="status" data-testid="admin-feedback">
          {actionFeedback}
        </div>
      )}

      {errorMessage && (
        <div className="alert alert-danger py-2 small mb-3" role="alert" data-testid="admin-error">
          {errorMessage}
        </div>
      )}

      {isLoading ? (
        <div className="d-flex justify-content-center py-5" data-testid="admin-loading">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading users...</span>
          </div>
        </div>
      ) : (
        <div className="card">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0" data-testid="admin-users-table">
              <thead>
                <tr>
                  <th scope="col" className="ps-3">Username</th>
                  <th scope="col">Email</th>
                  <th scope="col">Role</th>
                  <th scope="col">Status</th>
                  <th scope="col">Created At</th>
                  <th scope="col" className="text-end pe-3">Access Governance</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => {
                  const isSelf = currentAdmin?.id === u.id;
                  return (
                    <tr key={u.id} data-testid={`admin-user-row-${u.id}`}>
                      <td className="fw-semibold small ps-3">{u.username}</td>
                      <td className="small text-muted">{u.email}</td>
                      <td>
                        <span className={`badge ${u.role === 'ADMIN' ? 'bg-danger' : 'bg-primary'}`}>
                          {u.role}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`badge ${u.is_active ? 'bg-success' : 'bg-secondary'}`}
                          data-testid={`status-badge-${u.id}`}
                        >
                          {u.is_active ? 'Active' : 'Disabled'}
                        </span>
                      </td>
                      <td className="small text-muted wf-tabular">{u.created_at.split('T')[0]}</td>
                      <td className="text-end pe-3">
                        <button
                          type="button"
                          className={`btn btn-sm ${
                            u.is_active ? 'btn-outline-danger' : 'btn-outline-success'
                          }`}
                          disabled={updatingId === u.id || (isSelf && u.is_active)}
                          title={isSelf ? 'Cannot deactivate your own active admin account' : undefined}
                          onClick={() => handleToggleStatus(u)}
                          data-testid={`btn-toggle-status-${u.id}`}
                        >
                          {updatingId === u.id
                            ? 'Updating...'
                            : u.is_active
                            ? 'Disable'
                            : 'Enable'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
