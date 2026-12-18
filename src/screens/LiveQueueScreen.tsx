import React from 'react';
import { Check, Clock, MapPin } from 'lucide-react';
import { Button } from '../components/Button';
import { SilentModeToggle } from '../components/SilentModeToggle';

interface LiveQueueScreenProps {
  silentMode: boolean;
  onToggleSilentMode: (nextValue: boolean) => void;
  estimatedEntry: string;
  onOpenMap: () => void;
  onSimulateTurn: () => void;
  onSimulateDelay: () => void;
}

/**
 * Screen 02 - Live stav radu (PP01)
 */
export const LiveQueueScreen: React.FC<LiveQueueScreenProps> = ({
  silentMode,
  onToggleSilentMode,
  estimatedEntry,
  onOpenMap,
  onSimulateTurn,
  onSimulateDelay,
}) => {
  return (
    <>
      <header className="screen-header">
        <h1 className="screen-title">Poradie na diaľku</h1>
      </header>

      <main id="main-content" className="screen-content" style={{ gap: '16px' }}>
        <SilentModeToggle checked={silentMode} onChange={onToggleSilentMode} />

        <section
          className="card"
          aria-label="Živé poradie"
          aria-live="polite"
          style={{ padding: '18px 20px', gap: '14px' }}
        >
          <div
            className="progress-track"
            role="progressbar"
            aria-valuenow={65}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Priebeh poradia: 65 percent"
          >
            <div className="progress-fill" style={{ width: '65%' }} />
          </div>

          <div style={{ textAlign: 'center', paddingTop: '4px' }}>
            <div
              style={{
                fontSize: 'var(--text-kpi-size)',
                fontWeight: 700,
                lineHeight: 1.05,
                color: 'var(--color-brand)',
              }}
            >
              2
            </div>
            <p className="text-body" style={{ marginTop: '4px' }}>
              pacienti pred vami
            </p>
          </div>

          <p
            className="text-body text-strong"
            style={{ textAlign: 'center' }}
          >
            Odhadovaný vstup: {estimatedEntry}
          </p>

          <div className="info-row">
            <Clock size={22} className="info-row__icon" aria-hidden="true" />
            <p className="text-small" style={{ color: 'var(--color-text-default)' }}>
              Odporúčaný čas na presun: cca 5 minút
            </p>
          </div>

          <Button
            variant="subtle"
            iconStart={<MapPin size={18} aria-hidden="true" />}
            onClick={onOpenMap}
          >
            Zobraziť trasu k poliklinike na mape
          </Button>
        </section>

        <section className="card card--sage" aria-label="Pokojné čakanie">
          <div className="info-row">
            <Check size={22} className="info-row__icon" aria-hidden="true" />
            <p className="text-body">
              Môžete oddychovať v tichom okolí mimo čakárne. Poradie sledujeme za
              vás.
            </p>
          </div>
        </section>
      </main>

      <footer className="screen-actions">
        <Button variant="subtle" onClick={onSimulateTurn}>
          Simulovať: Som na rade (PP01)
        </Button>
        <Button variant="subtle" onClick={onSimulateDelay}>
          Simulovať: Meškanie lekára (PP02)
        </Button>
      </footer>
    </>
  );
};
