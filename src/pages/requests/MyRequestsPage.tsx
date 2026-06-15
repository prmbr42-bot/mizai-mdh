import React from 'react';
import { Link } from 'react-router-dom';
import { KpiCard, EmptyState } from '../../components/ui';
import { ROUTES } from '../../config/navigation';

export function MyRequestsPage() {
  // TODO: Replace with Dataverse query on mizkanMA_NewItemRequest
  // filter: requestedBy eq currentUser
  const total    = 0;
  const pending  = 0;
  const approved = 0;
  const rejected = 0;

  return (
    <div className="animate-fade-in">
      <div className="page-header" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
        <div>
          <h1 className="page-title">My Requests</h1>
          <p className="page-subtitle">Track and manage your item creation requests.</p>
        </div>
        <Link to={ROUTES.ITEMS_NEW} className="btn btn--primary">
          + New Request
        </Link>
      </div>

      <div className="kpi-grid">
        <KpiCard value={total}    label="Total"    icon="≡" variant="total"    />
        <KpiCard value={pending}  label="Pending"  icon="◎" variant="pending"  />
        <KpiCard value={approved} label="Approved" icon="✓" variant="approved" />
        <KpiCard value={rejected} label="Rejected" icon="✕" variant="rejected" />
      </div>

      <div className="card">
        <div className="card-header">
          <span className="card-title">Recent Requests</span>
        </div>
        {total === 0 ? (
          <EmptyState
            icon="≡"
            title="No requests yet"
            description="Start by creating a new item request using the wizard."
            action={
              <Link to={ROUTES.ITEMS_NEW} className="btn btn--primary btn--sm">
                Start a request
              </Link>
            }
          />
        ) : (
          <div className="card-body">
            {/* TODO: Requests table — Phase 5 */}
          </div>
        )}
      </div>
    </div>
  );
}
