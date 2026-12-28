import { describe, expect, it } from 'vitest';
import { menu } from '../../src/data/menu';
import { addItem, MAX_QUANTITY, parseCart, setQuantity, summarize } from '../../src/lib/cart';
import { formatPrice } from '../../src/lib/format';
import { itemMap } from '../../src/lib/menu';

const items = itemMap(menu);

describe('Warenkorb', () => {
  it('erhöht, begrenzt und entfernt Mengen', () => {
    let cart = addItem(addItem({}, 'halva'), 'halva');
    expect(cart).toEqual({ halva: 2 });
    cart = setQuantity(cart, 'halva', 999);
    expect(cart['halva']).toBe(MAX_QUANTITY);
    expect(setQuantity(cart, 'halva', 0)).toEqual({});
    expect(setQuantity(cart, 'halva', -3)).toEqual({});
  });

  it('behält die Reihenfolge beim Ändern', () => {
    const cart = setQuantity({ halva: 1, fisto: 1 }, 'halva', 2);
    expect(Object.keys(cart)).toEqual(['halva', 'fisto']);
  });

  it('rechnet Summen ohne und mit Pfandbetrag', () => {
    const cart = { 'falafel-bowl': 2, 'fritz-mate': 3 };
    const open = summarize(cart, items, null);
    expect(open).toMatchObject({ count: 5, itemsCents: 4100, depositCount: 3, depositCents: null, totalCents: 4100 });
    expect(summarize(cart, items, 15)).toMatchObject({ depositCents: 45, totalCents: 4145 });
  });

  it('übersteht beschädigte und veraltete Speicherstände', () => {
    for (const raw of [null, '', '{kaputt', '[]', '"x"', 'null', '3']) {
      expect(parseCart(raw, items)).toEqual({});
    }
    expect(parseCart('{"halva":2,"gibtsnicht":4,"fisto":"3","saubohnen":-1}', items)).toEqual({ halva: 2 });
  });

  it('schreibt Preise deutsch', () => {
    expect([690, 1290, 1500, 5].map(formatPrice)).toEqual(['6,90\u00a0€', '12,90\u00a0€', '15,00\u00a0€', '0,05\u00a0€']);
  });
});
