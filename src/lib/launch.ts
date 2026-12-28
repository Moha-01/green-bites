import { isTodo, type Business, type MenuSection } from '../data/types';
import { parseHours } from './hours';
import { allItems } from './menu';

/** Alles, was vor der Eröffnung noch fehlt oder nicht stimmt. */
export function findLaunchProblems(business: Business, menu: MenuSection[]): string[] {
  const problems: string[] = [];

  for (const key of ['owner', 'street', 'city', 'phone', 'email', 'vatId'] as const) {
    const value = business[key];
    if (isTodo(value)) problems.push(`${key}: ${value.todo} fehlt`);
    else if (!value.trim()) problems.push(`${key}: ist leer`);
  }
  if (isTodo(business.whatsapp)) problems.push(`whatsapp: ${business.whatsapp.todo} fehlt`);
  for (const key of ['phone', 'whatsapp'] as const) {
    const value = business[key];
    if (typeof value === 'string' && !/^\+[1-9][\d\s/()-]{6,}$/.test(value)) {
      problems.push(`${key}: bitte mit Ländervorwahl angeben, z. B. +49 170 1234567`);
    }
  }
  if (typeof business.email === 'string' && !/^[^\s@?&]+@[^\s@?&]+\.[^\s@?&]+$/.test(business.email)) {
    problems.push('email: ist keine gültige Adresse');
  }
  if (business.depositCents === null) problems.push('depositCents: Pfandbetrag fehlt');

  for (const [day, value] of Object.entries(business.hours)) {
    if (isTodo(value)) problems.push(`hours: ${day} fehlt`);
    else if (!parseHours(value)) {
      problems.push(`hours: ${day} hat ein ungültiges Format, z. B. 11:30–20:00`);
    }
  }
  for (const item of allItems(menu)) {
    if (!item.allergens) problems.push(`${item.name}: Allergene fehlen`);
    if (!item.additives) problems.push(`${item.name}: Zusatzstoffe fehlen`);
  }
  return problems;
}

/** Bricht den Build ab, wenn die Seite auf "open" steht, aber Angaben fehlen. */
export function assertLaunchReady(business: Business, menu: MenuSection[]): void {
  if (business.status !== 'open') return;
  const problems = findLaunchProblems(business, menu);
  if (problems.length) {
    throw new Error(
      `Die Website steht auf "open", aber es fehlen noch Angaben:\n- ${problems.join('\n- ')}`,
    );
  }
}
