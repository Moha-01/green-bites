/** 1290 → "12,90 €" (mit geschütztem Leerzeichen) */
export const formatPrice = (cents: number): string =>
  `${Math.floor(cents / 100)},${String(cents % 100).padStart(2, '0')}\u00a0€`;

/** Internen Pfad mit dem Unterpfad der Website verbinden: "/speisekarte" → "/green-bites/speisekarte" */
export const href = (path: string): string =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;
