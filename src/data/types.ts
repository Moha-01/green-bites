/** Eine Angabe, die noch fehlt. Erscheint auf der Website als markierter Platzhalter. */
export interface Todo {
  todo: string;
}
export type Field = string | Todo;

export const isTodo = (value: unknown): value is Todo =>
  typeof value === 'object' && value !== null && 'todo' in value;

export type Weekday =
  | 'Montag'
  | 'Dienstag'
  | 'Mittwoch'
  | 'Donnerstag'
  | 'Freitag'
  | 'Samstag'
  | 'Sonntag';

export interface Business {
  status: 'coming-soon' | 'open';
  searchable: boolean;
  name: string;
  slogan: string;
  owner: Field;
  street: Field;
  city: Field;
  phone: Field;
  /** null = Bestellung per WhatsApp nicht anbieten */
  whatsapp: Field | null;
  email: Field;
  vatId: Field;
  /** Pfand je Flasche in Cent, null = noch offen */
  depositCents: number | null;
  hours: Record<Weekday, Field>;
}

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  priceCents: number;
  /** null = noch nicht angegeben, [] = geprüft, keine enthalten */
  allergens: string[] | null;
  /** null = noch nicht angegeben, [] = geprüft, keine enthalten */
  additives: string[] | null;
  deposit?: boolean;
}

export interface MenuGroup {
  title?: string;
  items: MenuItem[];
}

export interface MenuSection {
  id: string;
  title: string;
  note?: string;
  groups: MenuGroup[];
}
