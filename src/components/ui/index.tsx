import React from 'react';
import type { RequestStatus } from '../../types';

// ─── KPI Card ─────────────────────────────────────────────────────────────── //
interface KpiCardProps {
  value: number;
  label: string;
  icon: string;
  variant: 'total' | 'pending' | 'approved' | 'rejected';
}

export function KpiCard({ value, label, icon, variant }: KpiCardProps) {
  return (
    <div className={`kpi-card kpi-card--${variant}`}>
      <div className="kpi-icon" aria-hidden="true">{icon}</div>
      <div>
        <div className="kpi-value">{value}</div>
        <div className="kpi-label">{label}</div>
      </div>
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────── //
interface EmptyStateProps {
  icon?: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon = '○', title, description, action }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon" aria-hidden="true">{icon}</div>
      <p className="empty-state-title">{title}</p>
      <p className="empty-state-desc">{description}</p>
      {action && <div style={{ marginTop: '8px' }}>{action}</div>}
    </div>
  );
}

// ─── Status Tag ───────────────────────────────────────────────────────────── //
interface StatusTagProps {
  status: RequestStatus;
}

const STATUS_CONFIG: Record<RequestStatus, { label: string; variant: string }> = {
  Pending:  { label: 'Pending',  variant: 'pending'  },
  Approved: { label: 'Approved', variant: 'approved' },
  Rejected: { label: 'Rejected', variant: 'rejected' },
};

export function StatusTag({ status }: StatusTagProps) {
  const { label, variant } = STATUS_CONFIG[status];
  return <span className={`tag tag--${variant}`}>{label}</span>;
}

// ─── Future Badge ─────────────────────────────────────────────────────────── //
export function FutureBadge() {
  return <span className="tag tag--muted">Future</span>;
}

// ─── Warning Banner ───────────────────────────────────────────────────────── //
interface WarningBannerProps {
  message: string;
}

export function WarningBanner({ message }: WarningBannerProps) {
  return (
    <div className="warning-banner" role="alert">
      <span className="warning-banner-icon" aria-hidden="true">⚠</span>
      <span>{message}</span>
    </div>
  );
}
