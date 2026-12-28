import type { Business } from './types';

/**
 * ALLE GESCHÄFTSDATEN STEHEN NUR HIER.
 *
 * Einen Platzhalter ersetzt du durch Text, zum Beispiel:
 *   street: { todo: 'Straße und Hausnummer' },   →   street: 'Musterstraße 1',
 */
export const business: Business = {
  // Zur Eröffnung auf 'open' stellen. Der Build bricht ab, solange noch Angaben fehlen.
  status: 'coming-soon',

  // Erst auf true stellen, wenn die Seite unter der endgültigen Adresse läuft.
  // Bei false bitten wir Suchmaschinen, die Seite nicht aufzunehmen.
  searchable: false,

  name: 'Green Bites',
  slogan: 'Eat Clean · Live Green',

  owner: { todo: 'Vor- und Nachname, ggf. Rechtsform' },
  street: { todo: 'Straße und Hausnummer' },
  city: { todo: 'PLZ und Ort' },

  // Telefonnummern immer mit Ländervorwahl, z. B. '+49 170 1234567'
  phone: { todo: 'Telefonnummer' },
  whatsapp: { todo: 'WhatsApp-Nummer' },
  email: { todo: 'E-Mail-Adresse' },
  vatId: { todo: 'USt-IdNr. oder Hinweis, dass keine vorhanden ist' },

  // Pfand je Flasche in Cent, z. B. 15
  depositCents: null,

  // Format: '11:30–20:00', mit Pause '11:30–14:30, 17:00–21:00', oder 'geschlossen'
  hours: {
    Montag: { todo: 'Uhrzeit' },
    Dienstag: { todo: 'Uhrzeit' },
    Mittwoch: { todo: 'Uhrzeit' },
    Donnerstag: { todo: 'Uhrzeit' },
    Freitag: { todo: 'Uhrzeit' },
    Samstag: { todo: 'Uhrzeit' },
    Sonntag: { todo: 'Uhrzeit' },
  },
};
