import { isTodo, type Business } from '../data/types';
import type { CartSummary } from './cart';
import { formatPrice } from './format';
import { parseHours, WEEKDAYS } from './hours';

export interface OrderDetails {
  name: string;
  /** JJJJ-MM-TT */
  date: string;
  /** HH:MM */
  time: string;
  note: string;
}

export type OrderErrors = Partial<Record<'name' | 'date' | 'time', string>>;

/** Prüft die Eingaben. Ein leeres Ergebnis heißt: alles in Ordnung. */
export function validateOrder(
  details: OrderDetails,
  hours: Business['hours'],
  now: Date,
): OrderErrors {
  const errors: OrderErrors = {};
  if (!details.name.trim()) errors.name = 'Bitte gib deinen Namen an.';
  if (!details.date) errors.date = 'Bitte wähle einen Tag.';
  if (!details.time) errors.time = 'Bitte wähle eine Uhrzeit.';
  if (errors.date || errors.time) return errors;

  const pickup = new Date(`${details.date}T${details.time}`);
  if (Number.isNaN(pickup.getTime())) {
    errors.time = 'Bitte prüfe Tag und Uhrzeit.';
    return errors;
  }
  if (pickup <= now) {
    errors.time = 'Diese Zeit ist schon vorbei. Bitte wähle eine spätere.';
    return errors;
  }

  const day = WEEKDAYS[pickup.getDay()]!;
  const entry = hours[day];
  const ranges = isTodo(entry) ? null : parseHours(entry);
  if (ranges && !isTodo(entry)) {
    const minutes = pickup.getHours() * 60 + pickup.getMinutes();
    if (ranges.length === 0) {
      errors.date = `Am ${day} haben wir geschlossen.`;
    } else if (!ranges.some(([start, end]) => minutes >= start && minutes <= end)) {
      errors.time = `Am ${day} haben wir ${entry} Uhr geöffnet.`;
    }
  }
  return errors;
}

export function buildMessage(summary: CartSummary, details: OrderDetails): string {
  const [year, month, day] = details.date.split('-');
  const lines = [
    'Hallo Green Bites, ich möchte gerne zur Abholung vorbestellen:',
    '',
    ...summary.lines.map(
      ({ item, quantity, totalCents }) => `${quantity} × ${item.name} (${formatPrice(totalCents)})`,
    ),
    '',
  ];
  if (summary.depositCount > 0 && summary.depositCents !== null) {
    lines.push(`Pfand: ${formatPrice(summary.depositCents)}`);
  }
  const openDeposit = summary.depositCount > 0 && summary.depositCents === null;
  lines.push(
    `Summe: ${formatPrice(summary.totalCents)}${openDeposit ? ' zzgl. Pfand' : ''}`,
    '',
    `Name: ${details.name.trim()}`,
    `Abholung: ${day}.${month}.${year}, ${details.time} Uhr`,
  );
  if (details.note.trim()) lines.push(`Anmerkung: ${details.note.trim()}`);
  lines.push('', 'Bitte bestätigt mir kurz die Bestellung. Danke!');
  return lines.join('\n').replaceAll('\u00a0', ' ');
}

export const whatsappUrl = (phone: string, message: string): string =>
  `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;

export const mailUrl = (email: string, message: string, name: string): string =>
  `mailto:${email}?subject=${encodeURIComponent(`Vorbestellung von ${name.trim()}`)}` +
  `&body=${encodeURIComponent(message.replaceAll('\n', '\r\n'))}`;
