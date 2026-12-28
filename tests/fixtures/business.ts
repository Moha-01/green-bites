import type { Business } from '../../src/data/types';

// Erfundene Testdaten, werden nie veröffentlicht.
export const business: Business = {
  status: 'open',
  searchable: false,
  name: 'Green Bites',
  slogan: 'Eat Clean · Live Green',
  owner: 'Test Person',
  street: 'Teststraße 1',
  city: '12345 Teststadt',
  phone: '+49 30 0000000',
  whatsapp: '+49 170 0000000',
  email: 'test@example.com',
  vatId: 'DE000000000',
  depositCents: 15,
  hours: {
    Montag: 'geschlossen',
    Dienstag: '11:30–20:00',
    Mittwoch: '11:30–20:00',
    Donnerstag: '11:30–20:00',
    Freitag: '11:30–14:30, 17:00–21:00',
    Samstag: '11:30–20:00',
    Sonntag: '11:30–20:00',
  },
};
