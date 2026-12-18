import React from 'react';
import { Check, Clock } from 'lucide-react';
import type { AppointmentDetails, TimeSlotOption } from '../data/appointment';
import { Button } from '../components/Button';

interface ConfirmationScreenProps {
  appointment: AppointmentDetails;
  selectedSlot: TimeSlotOption;
  onReturnToOverview: () => void;
}

/**
 * Screen 06 - Potvrdenie preplánovania (PP02)
 */
export const ConfirmationScreen: React.FC<ConfirmationScreenProps> = ({
  appointment,
  selectedSlot,
  onReturnToOverview,
}) => {
  return (
    <>
      <header className="screen-header">
        <h1 className="screen-title">Potvrdenie zmeny</h1>
      </header>

      <main
        id="main-content"
        className="screen-content screen-content--centered"
        aria-live="polite"
      >
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: 'var(--radius-full)',
            backgroundColor: 'var(--color-surface-sage)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-brand)',
            flexShrink: 0,
          }}
          aria-hidden="true"
        >
          <Check size={36} strokeWidth={2.2} />
        </div>

        <h2 className="screen-title">Termín bol úspešne zmenený</h2>

        <section
          className="card"
          aria-label="Nový termín"
          style={{ textAlign: 'left' }}
        >
          <div className="info-row">
            <Clock size={22} className="info-row__icon" aria-hidden="true" />
            <p className="text-body text-strong">
              Nový termín: {selectedSlot.confirmedLabel}
            </p>
          </div>
          <p className="text-body">
            {appointment.doctorName} — dvere č. {appointment.doorNumber}
          </p>
        </section>

        <p className="text-body">
          Vaše pôvodné miesto v rade bolo automaticky uvoľnené. Do ambulancie
          nemusíte volať.
        </p>
      </main>

      <footer className="screen-actions">
        <Button variant="primary" onClick={onReturnToOverview}>
          Návrat na prehľad
        </Button>
      </footer>
    </>
  );
};
