export type ScreenId =
  | 'overview'
  | 'live-queue'
  | 'call-to-move'
  | 'on-the-way'
  | 'delay-alert'
  | 'quick-reschedule'
  | 'other-day-reschedule'
  | 'reschedule-confirmed';

export interface AppointmentDetails {
  doctorName: string;
  department: string;
  location: string;
  doorNumber: string;
  scheduledTime: string;
  estimatedEntry: string;
  dayLabel: string;
}

export interface TimeSlotOption {
  id: string;
  label: string;
  sublabel?: string;
  confirmedLabel: string;
  dayLabel: string;
  time: string;
}

export const INITIAL_APPOINTMENT: AppointmentDetails = {
  doctorName: 'MUDr. Ján Kováč',
  department: 'Zubná ambulancia',
  location: 'Poliklinika Sever, dvere č. 204',
  doorNumber: '204',
  scheduledTime: '10:00',
  estimatedEntry: '10:05',
  dayLabel: 'Dnes',
};

export const QUICK_SLOTS: TimeSlotOption[] = [
  {
    id: 'fri-0830',
    label: 'Zajtra (Piatok) — 08:30',
    sublabel: 'Najbližší voľný termín',
    confirmedLabel: 'Piatok, 08:30',
    dayLabel: 'Piatok',
    time: '08:30',
  },
  {
    id: 'fri-1300',
    label: 'Zajtra (Piatok) — 13:00',
    confirmedLabel: 'Piatok, 13:00',
    dayLabel: 'Piatok',
    time: '13:00',
  },
  {
    id: 'mon-0915',
    label: 'Pondelok — 09:15',
    confirmedLabel: 'Pondelok, 09:15',
    dayLabel: 'Pondelok',
    time: '09:15',
  },
];

export const OTHER_DAY_SLOTS: TimeSlotOption[] = [
  {
    id: 'tue-1000',
    label: 'Utorok — 10:00',
    confirmedLabel: 'Utorok, 10:00',
    dayLabel: 'Utorok',
    time: '10:00',
  },
  {
    id: 'wed-1430',
    label: 'Streda — 14:30',
    confirmedLabel: 'Streda, 14:30',
    dayLabel: 'Streda',
    time: '14:30',
  },
  {
    id: 'thu-0845',
    label: 'Štvrtok — 08:45',
    confirmedLabel: 'Štvrtok, 08:45',
    dayLabel: 'Štvrtok',
    time: '08:45',
  },
];
