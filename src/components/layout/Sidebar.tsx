import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { NAV_SECTIONS } from '../../config/navigation';
import type { NavItem } from '../../types';

export function Sidebar() {
  const location = useLocation();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ items: true });

  const isPathActive = (path?: string) => {
    if (!path) return false;
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const toggleGroup = (id: string) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const renderItem = (item: NavItem, isChild = false) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expanded[item.id];
    const isActive = isPathActive(item.path);
    const childActive = item.children?.some(c => isPathActive(c.path));

    if (hasChildren) {
      return (
        <div key={item.id} className="nav-group">
          <button
            className={`nav-group-toggle${isExpanded || childActive ? ' expanded' : ''}`}
            onClick={() => toggleGroup(item.id)}
            aria-expanded={isExpanded}
          >
            <span className="nav-item-icon" aria-hidden="true">{item.icon}</span>
            {item.label}
            <span className={`nav-chevron${isExpanded ? ' open' : ''}`} aria-hidden="true">›</span>
          </button>
          {isExpanded && (
            <div className="nav-children animate-slide-in">
              {item.children!.map(child => renderItem(child, true))}
            </div>
          )}
        </div>
      );
    }

    if (item.future) {
      return (
        <div
          key={item.id}
          className={`nav-item nav-item--disabled${isChild ? ' nav-item--child' : ''}`}
          role="menuitem"
          aria-disabled="true"
        >
          <span className="nav-item-icon" aria-hidden="true">{item.icon}</span>
          {item.label}
          <span className="nav-future-badge">Future</span>
        </div>
      );
    }

    return (
      <NavLink
        key={item.id}
        to={item.path!}
        className={({ isActive }) =>
          `nav-item${isChild ? ' nav-item--child' : ''}${isActive ? ' active' : ''}`
        }
      >
        <span className="nav-item-icon" aria-hidden="true">{item.icon}</span>
        {item.label}
      </NavLink>
    );
  };

  return (
    <nav className="sidebar" aria-label="Main navigation">
      {/* Brand */}
      <div className="sidebar-brand">
        <div className="sidebar-brand-logo" aria-hidden="true">M</div>
        <div className="sidebar-brand-text">
          <span className="sidebar-brand-name">MizAI</span>
          <span className="sidebar-brand-sub">IT Foundations</span>
        </div>
      </div>

      {/* Nav Sections */}
      <div className="sidebar-nav" role="menu">
        {NAV_SECTIONS.map(section => (
          <div key={section.id} className="nav-section">
            <p className="nav-section-label">{section.label}</p>
            {section.items.map(item => renderItem(item))}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="sidebar-footer">
        <span className="dev-badge">
          <span className="dev-badge-dot" aria-hidden="true" />
          In Development
        </span>
        <span className="version-label">v1.0</span>
      </div>
    </nav>
  );
}
