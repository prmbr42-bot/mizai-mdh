import React from 'react';
import { KpiCard, EmptyState } from '../../components/ui';

export function ApprovalsPage() {
  // TODO: Replace with Dataverse query on mizkanMA_NewItemRequest
  // filter: status eq 'Pending' and approver eq currentUser
  const pending = 0;
  const approved = 0;
  const rejected = 0;

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Approvals</h1>
        <p className="page-subtitle">Review and approve pending item creation requests.</p>
      </div>

      <div className="kpi-grid">
        <KpiCard value={pending}  label="Pending"  icon="◎" variant="pending"  />
        <KpiCard value={approved} label="Approved" icon="✓" variant="approved" />
        <KpiCard value={rejected} label="Rejected" icon="✕" variant="rejected" />
      </div>

      <div className="card">
        <div className="card-header">
          <span className="card-title">Pending Approvals</span>
        </div>
        {pending === 0 ? (
          <EmptyState
            icon="✓"
            title="No pending approvals"
            description="When item requests require your approval, they'll appear here."
          />
        ) : (
          <div className="card-body">
            {/* TODO: Approvals table — Phase 5 */}
          </div>
        )}
      </div>
    </div>
  );
}
