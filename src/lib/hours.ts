import type { Weekday } from '../data/types';

// Reihenfolge wie Date.getDay()
export const WEEKDAYS: Weekday[] = [
  'Sonntag',
  'Montag',
  'Dienstag',
  'Mittwoch',
  'Donnerstag',
  'Freitag',
  'Samstag',
];

export type Range = [startMinutes: number, endMinutes: number];

/** '11:30–14:30, 17:00–21:00' → Zeitfenster, 'geschlossen' → [], ungültig → null */
export function parseHours(text: string): Range[] | null {
  if (text.trim().toLowerCase() === 'geschlossen') return [];
  const ranges: Range[] = [];
  for (const part of text.split(',')) {
    const m = part.trim().match(/^(\d{1,2}):(\d{2})\s*[–-]\s*(\d{1,2}):(\d{2})$/);
    if (!m) return null;
    const [h1, m1, h2, m2] = m.slice(1).map(Number) as [number, number, number, number];
    const start = h1 * 60 + m1;
    const end = h2 * 60 + m2;
    if (m1 > 59 || m2 > 59 || end > 24 * 60 || start >= end) return null;
    ranges.push([start, end]);
  }
  return ranges;
}
