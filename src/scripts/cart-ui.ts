import { business } from '../data/business';
import { menu } from '../data/menu';
import { isTodo } from '../data/types';
import { addItem, parseCart, setQuantity, summarize, MAX_QUANTITY, type Cart } from '../lib/cart';
import { formatPrice } from '../lib/format';
import { itemMap } from '../lib/menu';
import { buildMessage, mailUrl, validateOrder, whatsappUrl, type OrderDetails } from '../lib/order';

const KEY = 'green-bites-warenkorb';
const items = itemMap(menu);

const $ = <T extends HTMLElement>(selector: string, root: ParentNode = document): T => {
  const element = root.querySelector<T>(selector);
  if (!element) throw new Error(`Element fehlt: ${selector}`);
  return element;
};

const dialog = $<HTMLDialogElement>('#cart');
const form = $<HTMLFormElement>('[data-order]', dialog);
const lines = $('[data-cart-lines]', dialog);
const sent = $('[data-sent]', dialog);
const badge = $('[data-cart-count]');
const live = $('[data-cart-live]');

// Ist der Speicher gesperrt (z. B. privates Fenster), gilt der Warenkorb nur für diese Seite.
function load(): Cart {
  try {
    return parseCart(localStorage.getItem(KEY), items);
  } catch {
    return {};
  }
}
function save(): void {
  try {
    if (Object.keys(cart).length) localStorage.setItem(KEY, JSON.stringify(cart));
    else localStorage.removeItem(KEY);
  } catch {
    /* siehe load() */
  }
}

let cart: Cart = load();

function stepButton(id: string, name: string, step: 1 | -1): HTMLButtonElement {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset['step'] = String(step);
  button.textContent = step > 0 ? '+' : '−';
  button.setAttribute('aria-label', `${name}: eins ${step > 0 ? 'mehr' : 'weniger'}`);
  button.disabled = step > 0 && (cart[id] ?? 0) >= MAX_QUANTITY;
  return button;
}

function render(): void {
  const summary = summarize(cart, items, business.depositCents);

  badge.textContent = String(summary.count);
  badge.hidden = summary.count === 0;

  for (const stepper of document.querySelectorAll<HTMLElement>('main [data-stepper]')) {
    const quantity = cart[stepper.dataset['stepper']!] ?? 0;
    const count = $('[data-count]', stepper);
    count.textContent = String(quantity);
    count.hidden = quantity === 0;
    $('[data-step="-1"]', stepper).hidden = quantity === 0;
    $<HTMLButtonElement>('[data-step="1"]', stepper).disabled = quantity >= MAX_QUANTITY;
    stepper.classList.toggle('active', quantity > 0);
  }

  $('[data-cart-empty]', dialog).hidden = summary.count > 0;
  $('[data-cart-filled]', dialog).hidden = summary.count === 0;

  lines.replaceChildren(
    ...summary.lines.map(({ item, quantity, totalCents }) => {
      const row = document.createElement('li');
      const name = document.createElement('span');
      name.className = 'line-name';
      name.textContent = item.name;
      const price = document.createElement('span');
      price.className = 'line-price';
      price.textContent = formatPrice(totalCents);
      const stepper = document.createElement('div');
      stepper.className = 'stepper active';
      stepper.dataset['stepper'] = item.id;
      const count = document.createElement('span');
      count.textContent = String(quantity);
      stepper.append(stepButton(item.id, item.name, -1), count, stepButton(item.id, item.name, 1));
      row.append(name, price, stepper);
      return row;
    }),
  );

  const openDeposit = summary.depositCount > 0 && summary.depositCents === null;
  $('[data-deposit-row]', dialog).hidden = !summary.depositCount || openDeposit;
  $('[data-deposit]', dialog).textContent = formatPrice(summary.depositCents ?? 0);
  $('[data-total]', dialog).textContent =
    formatPrice(summary.totalCents) + (openDeposit ? ' zzgl. Pfand' : '');
}

function update(next: Cart): void {
  cart = next;
  sent.hidden = true;
  save();
  render();
}

document.addEventListener('click', (event) => {
  const target = event.target as HTMLElement;

  const button = target.closest<HTMLButtonElement>('[data-step]');
  if (button) {
    const stepper = button.closest<HTMLElement>('[data-stepper]')!;
    const id = stepper.dataset['stepper']!;
    const step = Number(button.dataset['step']);
    const inDialog = dialog.contains(button);
    update(step > 0 ? addItem(cart, id) : setQuantity(cart, id, (cart[id] ?? 0) - 1));

    const quantity = cart[id] ?? 0;
    live.textContent = `${items.get(id)!.name}: ${quantity} im Warenkorb`;

    // Fokus halten, auch wenn der Knopf neu gezeichnet oder ausgeblendet wurde
    const root = inDialog ? dialog : stepper.parentElement!;
    const find = (s: number) =>
      root.querySelector<HTMLButtonElement>(`[data-stepper="${id}"] [data-step="${s}"]:not([hidden], :disabled)`);
    (find(step) ?? find(-step) ?? $('[data-cart-close]', dialog)).focus();
    return;
  }

  if (target.closest('[data-cart-open]')) {
    prepareDate();
    dialog.showModal();
  } else if (target.closest('[data-cart-close]') || target === dialog) {
    dialog.close();
  } else if (target.closest('[data-cart-clear]')) {
    update({});
    form.reset();
    prepareDate();
    $('[data-cart-close]', dialog).focus();
  }
});

function prepareDate(): void {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const input = $<HTMLInputElement>('#order-date', form);
  input.min = today;
  if (!input.value || input.value < today) input.value = today;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (business.status !== 'open') return;

  const data = new FormData(form);
  const text = (key: string) => String(data.get(key) ?? '');
  const details: OrderDetails = {
    name: text('name'),
    date: text('date'),
    time: text('time'),
    note: text('note'),
  };

  const errors = validateOrder(details, business.hours, new Date());
  for (const key of ['name', 'date', 'time'] as const) {
    $(`[data-error="${key}"]`, form).textContent = errors[key] ?? '';
    $(`[name="${key}"]`, form).setAttribute('aria-invalid', String(key in errors));
  }
  const firstError = Object.keys(errors)[0];
  if (firstError) {
    sent.hidden = true;
    $(`[name="${firstError}"]`, form).focus();
    return;
  }

  const summary = summarize(cart, items, business.depositCents);
  if (!summary.count) return;
  const message = buildMessage(summary, details);
  const viaMail = (event.submitter as HTMLButtonElement | null)?.value === 'email';
  const contact = viaMail ? business.email : business.whatsapp;
  if (contact === null || isTodo(contact)) return;

  const url = viaMail ? mailUrl(contact, message, details.name) : whatsappUrl(contact, message);
  $<HTMLAnchorElement>('[data-sent-link]', sent).href = url;
  sent.hidden = false;
  sent.scrollIntoView({ block: 'nearest' });
  if (viaMail) location.href = url;
  else window.open(url, '_blank', 'noopener');
});

// Änderungen aus anderen Tabs und nach "Zurück" übernehmen
window.addEventListener('storage', (event) => {
  if (event.key === KEY || event.key === null) {
    cart = load();
    render();
  }
});
window.addEventListener('pageshow', (event) => {
  if (event.persisted) {
    cart = load();
    render();
  }
});

render();
