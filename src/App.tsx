import { useState } from 'react';
import {
  INITIAL_APPOINTMENT,
  OTHER_DAY_SLOTS,
  QUICK_SLOTS,
  type ScreenId,
  type TimeSlotOption,
} from './data/appointment';
import { AppShell } from './components/AppShell';
import { RouteMapModal } from './components/RouteMapModal';
import { OverviewScreen } from './screens/OverviewScreen';
import { LiveQueueScreen } from './screens/LiveQueueScreen';
import { CallToMoveScreen } from './screens/CallToMoveScreen';
import { OnTheWayScreen } from './screens/OnTheWayScreen';
import { DelayAlertScreen } from './screens/DelayAlertScreen';
import { RescheduleScreen } from './screens/RescheduleScreen';
import { ConfirmationScreen } from './screens/ConfirmationScreen';

export function App() {
  const [screen, setScreen] = useState<ScreenId>('overview');
  const [appointment, setAppointment] = useState(INITIAL_APPOINTMENT);
  const [silentMode, setSilentMode] = useState(true);
  const [mapOpen, setMapOpen] = useState(false);

  const [quickSlotId, setQuickSlotId] = useState(QUICK_SLOTS[0].id);
  const [otherDaySlotId, setOtherDaySlotId] = useState(OTHER_DAY_SLOTS[0].id);
  const [confirmedSlot, setConfirmedSlot] = useState<TimeSlotOption>(
    QUICK_SLOTS[0]
  );

  const handleConfirmSlot = (slot: TimeSlotOption) => {
    setConfirmedSlot(slot);
    setAppointment((prev) => ({
      ...prev,
      scheduledTime: slot.time,
      estimatedEntry: slot.time,
      dayLabel: slot.dayLabel,
    }));
    setScreen('reschedule-confirmed');
  };

  const handleWaitForDelayedTime = () => {
    setAppointment((prev) => ({
      ...prev,
      estimatedEntry: '11:10',
    }));
    setScreen('live-queue');
  };

  return (
    <AppShell>
      {screen === 'overview' && (
        <OverviewScreen
          appointment={appointment}
          silentMode={silentMode}
          onToggleSilentMode={setSilentMode}
          onStartRemoteWaiting={() => setScreen('live-queue')}
        />
      )}

      {screen === 'live-queue' && (
        <LiveQueueScreen
          silentMode={silentMode}
          onToggleSilentMode={setSilentMode}
          estimatedEntry={appointment.estimatedEntry}
          onOpenMap={() => setMapOpen(true)}
          onSimulateTurn={() => setScreen('call-to-move')}
          onSimulateDelay={() => setScreen('delay-alert')}
        />
      )}

      {screen === 'call-to-move' && (
        <CallToMoveScreen
          doorNumber={appointment.doorNumber}
          silentMode={silentMode}
          onDismissSilentMode={() => setSilentMode(false)}
          onOpenMap={() => setMapOpen(true)}
          onConfirmMoving={() => setScreen('on-the-way')}
        />
      )}

      {screen === 'on-the-way' && (
        <OnTheWayScreen
          doorNumber={appointment.doorNumber}
          onReturnToOverview={() => setScreen('overview')}
        />
      )}

      {screen === 'delay-alert' && (
        <DelayAlertScreen
          originalTime={appointment.estimatedEntry}
          delayedTime="11:10"
          onChooseReschedule={() => setScreen('quick-reschedule')}
          onWaitForNewTime={handleWaitForDelayedTime}
        />
      )}

      {screen === 'quick-reschedule' && (
        <RescheduleScreen
          title="Rýchly výber termínu"
          subtitle="Vyberte si jeden z 3 najbližších voľných termínov (bez telefonovania):"
          backLabel="Späť"
          radioGroupName="quick-slots"
          options={QUICK_SLOTS}
          selectedSlotId={quickSlotId}
          confirmLabel="Potvrdiť zmenu termínu"
          secondaryLinkLabel="Nevyhovuje žiadny? Vybrať iný deň"
          onBack={() => setScreen('delay-alert')}
          onSelectSlot={setQuickSlotId}
          onSecondaryLink={() => setScreen('other-day-reschedule')}
          onConfirm={() => {
            const slot =
              QUICK_SLOTS.find((item) => item.id === quickSlotId) ??
              QUICK_SLOTS[0];
            handleConfirmSlot(slot);
          }}
        />
      )}

      {screen === 'other-day-reschedule' && (
        <RescheduleScreen
          title="Výber iného dňa"
          subtitle="Vyberte si neskorší voľný termín:"
          backLabel="Späť na rýchly výber"
          radioGroupName="other-day-slots"
          options={OTHER_DAY_SLOTS}
          selectedSlotId={otherDaySlotId}
          confirmLabel="Potvrdiť vybraný deň"
          onBack={() => setScreen('quick-reschedule')}
          onSelectSlot={setOtherDaySlotId}
          onConfirm={() => {
            const slot =
              OTHER_DAY_SLOTS.find((item) => item.id === otherDaySlotId) ??
              OTHER_DAY_SLOTS[0];
            handleConfirmSlot(slot);
          }}
        />
      )}

      {screen === 'reschedule-confirmed' && (
        <ConfirmationScreen
          appointment={appointment}
          selectedSlot={confirmedSlot}
          onReturnToOverview={() => setScreen('overview')}
        />
      )}

      <RouteMapModal open={mapOpen} onClose={() => setMapOpen(false)} />
    </AppShell>
  );
}

export default App;
