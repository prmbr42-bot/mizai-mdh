import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface Crumb {
  label: string;
  path?: string;
}

function getCrumbs(pathname: string): Crumb[] {
  const map: Record<string, Crumb[]> = {
    '/': [{ label: 'Home' }],
    '/items/new': [
      { label: 'Item Module' },
      { label: 'New Item Creation' },
    ],
    '/items/new/step-1': [
      { label: 'Item Module' },
      { label: 'New Item Creation', path: '/items/new' },
      { label: 'Step 1 of 3 — Basic Info' },
    ],
    '/items/new/step-2': [
      { label: 'Item Module' },
      { label: 'New Item Creation', path: '/items/new' },
      { label: 'Step 2 of 3 — Reference Item' },
    ],
    '/items/new/step-3': [
      { label: 'Item Module' },
      { label: 'New Item Creation', path: '/items/new' },
      { label: 'Step 3 of 3 — Review & Submit' },
    ],
    '/items/audit': [
      { label: 'Item Module' },
      { label: 'Item Audit' },
    ],
    '/items/modify': [
      { label: 'Item Module' },
      { label: 'Modify Item' },
    ],
    '/items/discontinue': [
      { label: 'Item Module' },
      { label: 'Discontinue Item' },
    ],
    '/approvals': [{ label: 'Approvals' }],
    '/my-requests': [{ label: 'My Requests' }],
    '/vendors': [{ label: 'Vendors' }],
    '/customers': [{ label: 'Customers' }],
    '/mdm-workbench': [{ label: 'MDM Workbench' }],
    '/admin': [{ label: 'Admin / Configuration' }],
  };

  return map[pathname] ?? [{ label: 'Master Data Hub' }];
}

export function Breadcrumb() {
  const { pathname } = useLocation();
  const crumbs = getCrumbs(pathname);

  if (crumbs.length <= 1 && !crumbs[0].path) return null;

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      {crumbs.map((crumb, i) => {
        const isLast = i === crumbs.length - 1;
        return (
          <React.Fragment key={i}>
            {i > 0 && <span className="breadcrumb-sep" aria-hidden="true">›</span>}
            <span className={`breadcrumb-item${isLast ? ' active' : ''}`}>
              {crumb.path && !isLast ? (
                <Link to={crumb.path}>{crumb.label}</Link>
              ) : (
                crumb.label
              )}
            </span>
          </React.Fragment>
        );
      })}
    </nav>
  );
}
