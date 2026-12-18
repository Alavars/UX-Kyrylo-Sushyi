import React from 'react';
import { Clock, MapPin, User } from 'lucide-react';
import type { AppointmentDetails } from '../data/appointment';
import { Button } from '../components/Button';
import { SilentModeToggle } from '../components/SilentModeToggle';

interface OverviewScreenProps {
  appointment: AppointmentDetails;
  silentMode: boolean;
  onToggleSilentMode: (nextValue: boolean) => void;
  onStartRemoteWaiting: () => void;
}

/**
 * Screen 01 - Prehľad vyšetrenia (PP01)
 */
export const OverviewScreen: React.FC<OverviewScreenProps> = ({
  appointment,
  silentMode,
  onToggleSilentMode,
  onStartRemoteWaiting,
}) => {
  const headingText =
    appointment.dayLabel === 'Dnes'
      ? 'Dnešné vyšetrenie'
      : `Vyšetrenie (${appointment.dayLabel})`;

  return (
    <>
      <header className="screen-header">
        <h1 className="screen-title">{headingText}</h1>
      </header>

      <main id="main-content" className="screen-content">
        <section className="card" aria-label="Podrobnosti vyšetrenia">
          <div className="info-row">
            <User size={28} className="info-row__icon" aria-hidden="true" />
            <div>
              <h2
                style={{
                  margin: 0,
                  fontSize: '20px',
                  fontWeight: 600,
                  lineHeight: 1.25,
                }}
              >
                {appointment.doctorName}
              </h2>
              <p className="text-body" style={{ marginTop: '4px' }}>
                {appointment.department}
              </p>
            </div>
          </div>

          <div className="info-row">
            <MapPin size={22} className="info-row__icon" aria-hidden="true" />
            <p className="text-body">{appointment.location}</p>
          </div>

          <div className="info-row">
            <Clock size={22} className="info-row__icon" aria-hidden="true" />
            <p className="text-body text-strong">
              Termín: {appointment.scheduledTime}
            </p>
          </div>
        </section>

        <SilentModeToggle checked={silentMode} onChange={onToggleSilentMode} />

        <p className="text-body">
          Nemusíte sedieť v čakárni. Aktivujte vzdialené čakanie a upozorníme vás
          včas.
        </p>
      </main>

      <footer className="screen-actions">
        <Button variant="primary" onClick={onStartRemoteWaiting}>
          Čakám v okolí
        </Button>
      </footer>
    </>
  );
};
