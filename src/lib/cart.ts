import type { MenuItem } from '../data/types';

/** Gericht-ID → Menge */
export type Cart = Record<string, number>;

export const MAX_QUANTITY = 30;

export interface CartLine {
  item: MenuItem;
  quantity: number;
  totalCents: number;
}

export interface CartSummary {
  lines: CartLine[];
  count: number;
  itemsCents: number;
  /** Anzahl Pfandflaschen */
  depositCount: number;
  /** null, wenn der Pfandbetrag noch nicht feststeht */
  depositCents: number | null;
  totalCents: number;
}

export function setQuantity(cart: Cart, id: string, quantity: number): Cart {
  const { [id]: _removed, ...rest } = cart;
  const next = Math.min(MAX_QUANTITY, Math.max(0, Math.trunc(quantity)));
  if (!next) return rest;
  // Vorhandene Positionen behalten ihren Platz in der Liste
  return { ...cart, [id]: next };
}

export const addItem = (cart: Cart, id: string): Cart =>
  setQuantity(cart, id, (cart[id] ?? 0) + 1);

/** Liest den gespeicherten Warenkorb und verwirft Unbekanntes oder Beschädigtes. */
export function parseCart(raw: string | null, items: Map<string, MenuItem>): Cart {
  if (!raw) return {};
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return {};
  }
  if (typeof data !== 'object' || data === null || Array.isArray(data)) return {};
  let cart: Cart = {};
  for (const [id, quantity] of Object.entries(data)) {
    if (items.has(id) && typeof quantity === 'number' && Number.isFinite(quantity)) {
      cart = setQuantity(cart, id, quantity);
    }
  }
  return cart;
}

export function summarize(
  cart: Cart,
  items: Map<string, MenuItem>,
  depositPerBottle: number | null,
): CartSummary {
  const lines: CartLine[] = [];
  for (const [id, quantity] of Object.entries(cart)) {
    const item = items.get(id);
    if (item) lines.push({ item, quantity, totalCents: item.priceCents * quantity });
  }
  const itemsCents = lines.reduce((sum, line) => sum + line.totalCents, 0);
  const depositCount = lines.reduce((sum, l) => sum + (l.item.deposit ? l.quantity : 0), 0);
  const depositCents = depositPerBottle === null ? null : depositPerBottle * depositCount;
  return {
    lines,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    itemsCents,
    depositCount,
    depositCents,
    totalCents: itemsCents + (depositCents ?? 0),
  };
}
