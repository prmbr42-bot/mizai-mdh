import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../config/navigation';

export function HomePage() {
  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Master Data Hub</h1>
        <p className="page-subtitle">Manage and govern master data across Mizkan America.</p>
      </div>

      {/* Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        <Link to={ROUTES.ITEMS_NEW} style={{ textDecoration: 'none' }}>
          <div className="card" style={{ padding: '20px', cursor: 'pointer', transition: 'border-color 120ms ease' }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--border-accent)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
          >
            <div style={{ fontSize: '22px', marginBottom: '10px' }}>+</div>
            <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
              New Item Request
            </div>
            <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
              Start a guided 3-step wizard to request a new master data item.
            </div>
          </div>
        </Link>

        <Link to={ROUTES.APPROVALS} style={{ textDecoration: 'none' }}>
          <div className="card" style={{ padding: '20px', cursor: 'pointer', transition: 'border-color 120ms ease' }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--border-accent)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
          >
            <div style={{ fontSize: '22px', marginBottom: '10px' }}>✓</div>
            <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
              Pending Approvals
            </div>
            <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
              Review and approve item creation requests assigned to you.
            </div>
          </div>
        </Link>

        <Link to={ROUTES.MY_REQUESTS} style={{ textDecoration: 'none' }}>
          <div className="card" style={{ padding: '20px', cursor: 'pointer', transition: 'border-color 120ms ease' }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--border-accent)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
          >
            <div style={{ fontSize: '22px', marginBottom: '10px' }}>≡</div>
            <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
              My Requests
            </div>
            <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
              Track the status of item requests you've submitted.
            </div>
          </div>
        </Link>
      </div>

      {/* Status Banner */}
      <div className="card">
        <div className="card-header">
          <span style={{ color: 'var(--accent)', fontSize: '14px' }}>◈</span>
          <span className="card-title">System Status</span>
          <span className="tag tag--accent" style={{ marginLeft: 'auto' }}>Active</span>
        </div>
        <div className="card-body">
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            MizAI Master Data Hub is live and connected to your D365 environment.
            Item types, reference data, and vendor lookups are available.
          </p>
        </div>
      </div>
    </div>
  );
}
