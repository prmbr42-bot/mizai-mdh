import React from 'react';

interface FuturePageProps {
  title: string;
  description?: string;
}

export function FuturePage({
  title,
  description = 'This module is planned for a future release. Check back soon.',
}: FuturePageProps) {
  return (
    <div className="future-placeholder animate-fade-in">
      <span className="future-placeholder-badge">
        <span aria-hidden="true">◎</span>
        Coming Soon
      </span>
      <h1 className="future-placeholder-title">{title}</h1>
      <p className="future-placeholder-desc">{description}</p>
    </div>
  );
}
