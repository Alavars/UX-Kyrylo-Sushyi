import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { Button } from '../components/Button';

interface OnTheWayScreenProps {
  doorNumber: string;
  onReturnToOverview: () => void;
}

/**
 * Screen 03b - Presun a potvrdenie príchodu (PP01)
 * Supports both "Na ceste" and "Na mieste" states.
 */
export const OnTheWayScreen: React.FC<OnTheWayScreenProps> = ({
  doorNumber,
  onReturnToOverview,
}) => {
  const [arrived, setArrived] = useState(false);

  return (
    <>
      <header className="screen-header">
        <h1 className="screen-title">Ste na ceste do ambulancie</h1>
      </header>

      <main id="main-content" className="screen-content" aria-live="polite">
        <section className="card" aria-label="Informácia o presune">
          <p className="text-body">
            Ambulancia vie, že sa presúvate k dverám č. {doorNumber}. Keď dorazíte
            pred dvere, potvrďte príchod.
          </p>
        </section>

        {!arrived ? (
          <Button variant="primary" onClick={() => setArrived(true)}>
            Som pred dverami ambulancie
          </Button>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <section
              className="card card--sage"
              aria-label="Potvrdenie príchodu na miesto"
            >
              <Check size={28} className="info-row__icon" aria-hidden="true" />
              <p className="text-body">
                Ste na mieste — sestrička o vás vie. Čoskoro vás zavolajú dnu.
              </p>
            </section>

            <Button variant="secondary" onClick={onReturnToOverview}>
              Návrat na prehľad
            </Button>
          </div>
        )}
      </main>
    </>
  );
};
