import React, { useEffect, useRef } from 'react';
import { MapPin } from 'lucide-react';
import { Button } from './Button';

interface RouteMapModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Accessible modal dialog showing walking distance and landmark directions
 * to Poliklinika Sever (Screen 03m - Mapa trasy).
 */
export const RouteMapModal: React.FC<RouteMapModalProps> = ({ open, onClose }) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="route-map-title"
      >
        <h2 id="route-map-title" className="screen-title">
          Mapa trasy
        </h2>

        <div className="card card--sage" style={{ padding: '16px', gap: '12px' }}>
          <MapPin size={30} className="info-row__icon" aria-hidden="true" />
          <p className="text-body text-strong">
            Poliklinika Sever — 300 m, cca 5 min pešo
          </p>
          <p className="text-small" style={{ color: 'var(--color-text-default)' }}>
            Orientačný bod: hlavný vstup
          </p>
        </div>

        <Button
          ref={closeButtonRef}
          variant="secondary"
          onClick={onClose}
        >
          Zavrieť
        </Button>
      </div>
    </div>
  );
};
