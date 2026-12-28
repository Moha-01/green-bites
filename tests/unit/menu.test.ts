import { expect, it } from 'vitest';
import { menu } from '../../src/data/menu';
import { allItems } from '../../src/lib/menu';

// Von Hand aus den SICHTBAREN Preisen der PDF übernommen (nicht aus deren verstecktem Text).
const pdf: Record<string, number> = {
  Saubohnen: 12.9, Ofengemüse: 13.9, 'Orient-Burger': 14.5, Blattspinat: 12.9, 'Knuspriger Blumenkohl': 12.9,
  'Falafel Bowl': 14.5, 'Vegetarische Bowl': 16.5, 'Falafel Wrap': 7.9, 'Halloumi Wrap': 9.5,
  'Freekeh-Salat': 13.5, 'Halloumi-Salat': 15.5, 'Cranberry-Salat': 15,
  Tomatensuppe: 6.9, Knoblauchsuppe: 7.5, Linsensuppe: 7.5, Halva: 5.5, Fisto: 6.9,
  'fritz-spritz Bio-Apfelschorle': 3.8, 'fritz-spritz Bio-Rhabarberschorle': 3.8, 'fritz-spritz Bio-Traubenschorle': 3.8,
  'fritz-limo Zitrone': 3.8, 'fritz-limo Orange': 3.8, 'fritz-limo Honigmelone': 3.8,
  'fritz-kola': 3.8, 'fritz-kola zuckerfrei': 3.8, 'fritz-kola mischmasch': 3.8, 'fritz-mate': 4, 'fritz-kola kaffee': 4,
};

it('stimmt mit den sichtbaren Preisen der Speisekarte überein', () => {
  const site = Object.fromEntries(allItems(menu).map((i) => [i.name, i.priceCents / 100]));
  expect(site).toEqual(pdf);
});

it('hat eindeutige IDs', () => {
  const ids = allItems(menu).map((i) => i.id);
  expect(new Set(ids).size).toBe(ids.length);
});
