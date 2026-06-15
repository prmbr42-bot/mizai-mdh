import React from 'react';
import { Sidebar } from './Sidebar';
import { Breadcrumb } from './Breadcrumb';

interface AppShellProps {
  children: React.ReactNode;
  showBreadcrumb?: boolean;
}

export function AppShell({ children, showBreadcrumb = true }: AppShellProps) {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-area">
        <header className="topbar">
          <span className="topbar-app-name">Master Data Hub</span>
        </header>
        <main className="content-area animate-fade-in">
          {showBreadcrumb && <Breadcrumb />}
          {children}
        </main>
      </div>
    </div>
  );
}
