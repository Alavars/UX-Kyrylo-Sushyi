import React from 'react';
import { BellOff, Check, Clock, MapPin } from 'lucide-react';
import { Button } from '../components/Button';

interface CallToMoveScreenProps {
  doorNumber: string;
  silentMode: boolean;
  onDismissSilentMode: () => void;
  onOpenMap: () => void;
  onConfirmMoving: () => void;
}

/**
 * Screen 03 - Výzva na presun (PP01)
 */
export const CallToMoveScreen: React.FC<CallToMoveScreenProps> = ({
  doorNumber,
  silentMode,
  onDismissSilentMode,
  onOpenMap,
  onConfirmMoving,
}) => {
  return (
    <>
      <header className="screen-header">
        <h1 className="screen-title">Presun do ambulancie</h1>
      </header>

      <main id="main-content" className="screen-content">
        {silentMode && (
          <button
            type="button"
            className="pill pill--button"
            onClick={onDismissSilentMode}
            aria-label="Tichý režim aktívny — kliknutím vypnete"
          >
            <span>Tichý režim</span>
            <BellOff size={16} aria-hidden="true" />
          </button>
        )}

        <section
          className="card card--brand-outline"
          aria-label="Pokojná výzva na presun"
          aria-live="polite"
        >
          <Check size={28} className="info-row__icon" aria-hidden="true" />

          <h2
            style={{
              margin: 0,
              fontSize: '22px',
              fontWeight: 600,
              lineHeight: 1.25,
            }}
          >
            Ste na rade ako ďalší
          </h2>

          <p className="text-body">Pred vami je už iba 1 pacient.</p>

          <div className="info-row">
            <MapPin size={22} className="info-row__icon" aria-hidden="true" />
            <p className="text-body text-strong">
              Presuňte sa, prosím, pred dvere ambulancie č. {doorNumber}
            </p>
          </div>

          <div className="info-row">
            <Clock size={22} className="info-row__icon" aria-hidden="true" />
            <p className="text-body">Na príchod máte cca 5–7 minút.</p>
          </div>

          <Button
            variant="subtle"
            iconStart={<MapPin size={18} aria-hidden="true" />}
            onClick={onOpenMap}
          >
            Zobraziť trasu k poliklinike na mape
          </Button>
        </section>
      </main>

      <footer className="screen-actions">
        <Button variant="primary" onClick={onConfirmMoving}>
          Rozumiem, presúvam sa
        </Button>
      </footer>
    </>
  );
};
