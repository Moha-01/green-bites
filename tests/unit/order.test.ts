import { describe, expect, it } from 'vitest';
import { business as real } from '../../src/data/business';
import { menu } from '../../src/data/menu';
import { summarize } from '../../src/lib/cart';
import { parseHours } from '../../src/lib/hours';
import { assertLaunchReady, findLaunchProblems } from '../../src/lib/launch';
import { itemMap } from '../../src/lib/menu';
import { buildMessage, mailUrl, validateOrder, whatsappUrl } from '../../src/lib/order';
import { business } from '../fixtures/business';
import { menu as completeMenu } from '../fixtures/menu';

const items = itemMap(menu);
const details = { name: ' Jörg & Söhne ', date: '2027-01-05', time: '12:30', note: '50 % weniger scharf? #1 + Grüße 🌿' };
// Freitag, 1. Januar 2027
const now = new Date('2027-01-01T10:00');
const check = (date: string, time: string) => validateOrder({ ...details, date, time }, business.hours, now);

describe('Bestellnachricht', () => {
  const summary = summarize({ ofengemuese: 2, 'fritz-kola': 1 }, items, 15);
  const message = buildMessage(summary, details);

  it('enthält Positionen, Pfand, Summe und Abholzeit', () => {
    expect(message).toContain('2 × Ofengemüse (27,80 €)');
    expect(message).toContain('Pfand: 0,15 €');
    expect(message).toContain('Summe: 31,75 €');
    expect(message).toContain('Name: Jörg & Söhne\nAbholung: 05.01.2027, 12:30 Uhr');
  });

  it('nennt offenes Pfand', () => {
    expect(buildMessage(summarize({ 'fritz-kola': 1 }, items, null), details)).toContain('Summe: 3,80 € zzgl. Pfand');
  });

  it('übersteht Umlaute und Sonderzeichen in beiden Links', () => {
    const wa = new URL(whatsappUrl('+49 170 0000000', message));
    expect(wa.origin + wa.pathname).toBe('https://wa.me/491700000000');
    expect(wa.searchParams.get('text')).toBe(message);
    const query = mailUrl('test@example.com', message, details.name).split('?')[1]!;
    const [subject, body] = query.split('&').map((p) => decodeURIComponent(p.split('=')[1]!));
    expect(subject).toBe('Vorbestellung von Jörg & Söhne');
    expect(body!.replaceAll('\r\n', '\n')).toBe(message);
  });
});

describe('Abholzeit', () => {
  it('akzeptiert Zeiten innerhalb der Öffnungszeiten', () => {
    expect(check('2027-01-05', '12:30')).toEqual({});
    expect(check('2027-01-01', '17:00')).toEqual({});
  });
  it('lehnt Vergangenheit, Pause und Ruhetag ab', () => {
    expect(check('2027-01-01', '09:00').time).toMatch('vorbei');
    expect(check('2027-01-01', '15:30').time).toMatch('Am Freitag haben wir');
    expect(check('2027-01-04', '12:00').date).toMatch('Montag');
  });
  it('meldet fehlende Angaben', () => {
    expect(Object.keys(validateOrder({ name: ' ', date: '', time: '', note: '' }, business.hours, now))).toEqual(['name', 'date', 'time']);
  });
  it('liest Öffnungszeiten', () => {
    expect(parseHours('11:30–14:30, 17:00-21:00')).toEqual([[690, 870], [1020, 1260]]);
    expect(parseHours('geschlossen')).toEqual([]);
    for (const bad of ['', 'ab 11', '20:00–11:00', '11:75–12:00']) expect(parseHours(bad)).toBeNull();
  });
});

describe('Eröffnung', () => {
  it('lässt den Vorschau-Modus mit Platzhaltern zu', () => {
    expect(() => assertLaunchReady({ ...real, status: 'coming-soon' }, menu)).not.toThrow();
  });
  it('bricht bei fehlenden Angaben ab', () => {
    expect(() => assertLaunchReady({ ...business, street: { todo: 'Straße' } }, completeMenu)).toThrow('Straße fehlt');
    expect(() => assertLaunchReady(business, menu)).toThrow('Saubohnen: Allergene fehlen');
  });
  it('erkennt falsche Formate', () => {
    const wrong = { ...business, whatsapp: '0170 123456', email: 'test', hours: { ...business.hours, Montag: 'zu' } };
    expect(findLaunchProblems(wrong, completeMenu)).toHaveLength(3);
  });
  it('ist mit vollständigen Daten bereit', () => {
    expect(findLaunchProblems(business, completeMenu)).toEqual([]);
  });
});
