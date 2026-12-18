import React from 'react';
import { Battery, Wifi } from 'lucide-react';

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
      <div className="app-shell">
        <div className="status-bar" aria-hidden="true">
          <span className="status-bar__time">9:41</span>
          <div className="status-bar__icons">
            <Wifi size={16} strokeWidth={2.2} />
            <Battery size={18} strokeWidth={2.2} />
          </div>
        </div>
        {children}
      </div>
    </div>
  );
};
