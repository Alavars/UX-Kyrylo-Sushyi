import React from 'react';

interface AppShellProps {
  children: React.ReactNode;
}

/**
 * Responsive application shell that renders full-bleed on mobile devices
 * and as a centered mobile-first frame on larger viewports.
 */
export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  return (
    <div className="app-viewport">
      <a className="skip-link" href="#main-content">
        Preskočiť na hlavný obsah
      </a>
      <div className="app-shell">{children}</div>
    </div>
  );
};
