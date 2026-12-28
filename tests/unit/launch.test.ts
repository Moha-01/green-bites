import { describe, expect, it } from 'vitest';
import { business as real } from '../../src/data/business';
import { menu } from '../../src/data/menu';
import { formatPrice } from '../../src/lib/format';
import { parseHours } from '../../src/lib/hours';
import { assertLaunchReady, findLaunchProblems } from '../../src/lib/launch';
import { business } from '../fixtures/business';
import { menu as completeMenu } from '../fixtures/menu';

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

it('liest Öffnungszeiten', () => {
  expect(parseHours('11:30–14:30, 17:00-21:00')).toEqual([[690, 870], [1020, 1260]]);
  expect(parseHours('geschlossen')).toEqual([]);
  for (const bad of ['', 'ab 11', '20:00–11:00', '11:75–12:00']) expect(parseHours(bad)).toBeNull();
});

it('schreibt Preise deutsch', () => {
  expect([690, 1290, 1500, 5].map(formatPrice)).toEqual(['6,90\u00a0€', '12,90\u00a0€', '15,00\u00a0€', '0,05\u00a0€']);
});
