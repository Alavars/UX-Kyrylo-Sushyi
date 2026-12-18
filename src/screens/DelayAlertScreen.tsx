import React from 'react';
import { Clock } from 'lucide-react';
import { Button } from '../components/Button';

interface DelayAlertScreenProps {
  originalTime: string;
  delayedTime: string;
  onChooseReschedule: () => void;
  onWaitForNewTime: () => void;
}

/**
 * Screen 04 - Upozornenie na zdržanie (PP02)
 */
export const DelayAlertScreen: React.FC<DelayAlertScreenProps> = ({
  originalTime,
  delayedTime,
  onChooseReschedule,
  onWaitForNewTime,
}) => {
  return (
    <>
      <header className="screen-header">
        <h1 className="screen-title">Zmena času vyšetrenia</h1>
      </header>

      <main id="main-content" className="screen-content">
        <section
          className="card card--warning"
          aria-label="Nečakané zdržanie v ambulancii"
          aria-live="polite"
        >
          <Clock size={30} className="info-row__icon" aria-hidden="true" />

          <h2
            style={{
              margin: 0,
              fontSize: '22px',
              fontWeight: 600,
              lineHeight: 1.25,
              color: 'var(--color-text-warning)',
            }}
          >
            Nečakané zdržanie v ambulancii
          </h2>

          <p className="text-body" style={{ color: 'var(--color-text-warning)' }}>
            Lekár momentálne rieši neodkladný akútny prípad.
          </p>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              color: 'var(--color-text-warning)',
            }}
          >
            <span
              style={{
                fontSize: '18px',
                textDecoration: 'line-through',
              }}
            >
              {originalTime}
            </span>
            <span aria-hidden="true">→</span>
            <span style={{ fontSize: '22px', fontWeight: 700 }}>
              {delayedTime}
            </span>
          </div>

          <span className="pill pill--warning">Sklz cca +65 min</span>
        </section>

        <p className="text-body">
          Ak vám dlhšie čakanie nevyhovuje, termín si môžete zmeniť bez
          telefonovania.
        </p>
      </main>

      <footer className="screen-actions">
        <Button variant="primary" onClick={onChooseReschedule}>
          Zmeniť termín bez čakania
        </Button>
        <Button variant="secondary" onClick={onWaitForNewTime}>
          Počkám na nový čas
        </Button>
        <p className="text-small">
          Bez poplatku. Pôvodné poradie sa uvoľní až po potvrdení nového
          termínu.
        </p>
      </footer>
    </>
  );
};
