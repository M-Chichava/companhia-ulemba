export interface OpeningHours {
  /** Open days, 0 = Sunday … 6 = Saturday. */
  days: number[];
  /** "HH:MM", 24-hour clock. */
  opens: string;
  closes: string;
  /** IANA timezone the hours refer to. */
  timeZone: string;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

/** Whether the business is open at `now`, evaluated in the business's own timezone. */
export function isOpenAt(hours: OpeningHours, now: Date): boolean {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: hours.timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const day = WEEKDAYS.indexOf(get('weekday'));
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));
  return (
    hours.days.includes(day) &&
    minutes >= toMinutes(hours.opens) &&
    minutes < toMinutes(hours.closes)
  );
}

/** schema.org dayOfWeek names, for structured data. */
export const SCHEMA_DAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];
