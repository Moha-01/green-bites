import type { MenuItem, MenuSection } from './types';

/**
 * SPEISEKARTE
 *
 * Preise stehen in Cent: 1290 = 12,90 €.
 * allergens / additives: null = "Angabe folgt". Trage die geprüften Angaben ein,
 * z. B. ['Milch', 'Sesam']. Eine leere Liste [] heißt: geprüft, nichts enthalten.
 */
const offen = { allergens: null, additives: null };

const drink = (id: string, name: string, priceCents: number): MenuItem => ({
  id,
  name,
  priceCents,
  deposit: true,
  ...offen,
});

export const menu: MenuSection[] = [
  {
    id: 'warme-gerichte',
    title: 'Warme Gerichte',
    groups: [
      {
        items: [
          {
            id: 'saubohnen',
            name: 'Saubohnen',
            description:
              'Zarte Saubohnen mit Olivenöl, Knoblauch, Gewürzen und frischem Koriander, dazu eine Schale Joghurt.',
            priceCents: 1290,
            ...offen,
          },
          {
            id: 'ofengemuese',
            name: 'Ofengemüse',
            description:
              'Ofenfrische Kartoffeln, Brokkoli, Zucchini, Blumenkohl und Paprika, serviert mit Reis.',
            priceCents: 1390,
            ...offen,
          },
          {
            id: 'orient-burger',
            name: 'Orient-Burger',
            description:
              'Mit Ei, Petersilie, Zwiebeln und orientalischen Gewürzen, dazu frischer Salat, Pommes, Ketchup und Mayonnaise.',
            priceCents: 1450,
            ...offen,
          },
          {
            id: 'blattspinat',
            name: 'Blattspinat',
            description:
              'Mit Knoblauch, Olivenöl, aromatischen Gewürzen und einem Spritzer Zitrone, dazu Reis.',
            priceCents: 1290,
            ...offen,
          },
          {
            id: 'knuspriger-blumenkohl',
            name: 'Knuspriger Blumenkohl',
            description:
              'Knusprig frittierter Blumenkohl mit cremiger Joghurt-Tahini-Sauce, frischem Knoblauch, Granatapfelkernen und Minze.',
            priceCents: 1290,
            ...offen,
          },
        ],
      },
    ],
  },
  {
    id: 'bowls-wraps',
    title: 'Bowls & Wraps',
    groups: [
      {
        title: 'Bowls',
        items: [
          {
            id: 'falafel-bowl',
            name: 'Falafel Bowl',
            description:
              'Mit knusprigen Falafeln, frischem Salat, Tomaten, Gurken, Minze, Granatapfelkernen, Hummus, Sumach und Tahini.',
            priceCents: 1450,
            ...offen,
          },
          {
            id: 'vegetarische-bowl',
            name: 'Vegetarische Bowl',
            description:
              'Mit Falafeln, Halloumi, frischem Salat, Tomaten, Gurken, Minze, Granatapfelkernen, Hummus und Tahini.',
            priceCents: 1650,
            ...offen,
          },
        ],
      },
      {
        title: 'Wraps',
        items: [
          {
            id: 'falafel-wrap',
            name: 'Falafel Wrap',
            description:
              'Mit Falafeln, Tomaten, Gurken, Salat, Minze, Granatapfelkernen, Sumach und Tahini.',
            priceCents: 790,
            ...offen,
          },
          {
            id: 'halloumi-wrap',
            name: 'Halloumi Wrap',
            description:
              'Mit Halloumi, Tomaten, Gurken, Salat, Minze, Granatapfelkernen und Kewpie-Mayo.',
            priceCents: 950,
            ...offen,
          },
        ],
      },
    ],
  },
  {
    id: 'salate',
    title: 'Salate',
    groups: [
      {
        items: [
          {
            id: 'freekeh-salat',
            name: 'Freekeh-Salat',
            description:
              'Grüner Weizen (Freekeh) mit Kirschtomaten, Gurken, Radieschen, Minze, Petersilie, Frühlingszwiebeln, Granatapfelkernen, Walnüssen und Dressing.',
            priceCents: 1350,
            ...offen,
          },
          {
            id: 'halloumi-salat',
            name: 'Halloumi-Salat',
            description:
              'Mit gegrilltem Halloumi, Blattsalat, Gurken, Karotten, Kirschtomaten, Radieschen, Pfirsich, Basilikum, Thymian, Schnittlauch, Walnüssen und Dressing.',
            priceCents: 1550,
            ...offen,
          },
          {
            id: 'cranberry-salat',
            name: 'Cranberry-Salat',
            description:
              'Blattsalat mit Äpfeln, Kirschtomaten, Quinoa, Beeren, Granatapfelkernen, Pistazien und Dressing.',
            priceCents: 1500,
            ...offen,
          },
        ],
      },
    ],
  },
  {
    id: 'suppen',
    title: 'Suppen',
    groups: [
      {
        items: [
          {
            id: 'tomatensuppe',
            name: 'Tomatensuppe',
            description: 'Fruchtig-aromatische Tomatensuppe.',
            priceCents: 690,
            ...offen,
          },
          {
            id: 'knoblauchsuppe',
            name: 'Knoblauchsuppe',
            description: 'Cremige Suppe mit feinem Knoblaucharoma.',
            priceCents: 750,
            ...offen,
          },
          {
            id: 'linsensuppe',
            name: 'Linsensuppe',
            description: 'Herzhafte Linsensuppe mit orientalischen Gewürzen.',
            priceCents: 750,
            ...offen,
          },
        ],
      },
    ],
  },
  {
    id: 'dessert',
    title: 'Dessert',
    groups: [
      {
        items: [
          {
            id: 'halva',
            name: 'Halva',
            description: 'Süße Spezialität aus Tahini (Sesampaste), Zucker und Pistazien.',
            priceCents: 550,
            ...offen,
          },
          {
            id: 'fisto',
            name: 'Fisto',
            description:
              'Kleine Süßigkeit aus gemahlenen Erdnüssen, Datteln, Sesam, Schokolade und Tahini.',
            priceCents: 690,
            ...offen,
          },
        ],
      },
    ],
  },
  {
    id: 'getraenke',
    title: 'Getränke',
    note: 'Alle Flaschen 0,33 l',
    groups: [
      {
        items: [
          drink('fritz-spritz-apfel', 'fritz-spritz Bio-Apfelschorle', 380),
          drink('fritz-spritz-rhabarber', 'fritz-spritz Bio-Rhabarberschorle', 380),
          drink('fritz-spritz-traube', 'fritz-spritz Bio-Traubenschorle', 380),
          drink('fritz-limo-zitrone', 'fritz-limo Zitrone', 380),
          drink('fritz-limo-orange', 'fritz-limo Orange', 380),
          drink('fritz-limo-honigmelone', 'fritz-limo Honigmelone', 380),
          drink('fritz-kola', 'fritz-kola', 380),
          drink('fritz-kola-zuckerfrei', 'fritz-kola zuckerfrei', 380),
          drink('fritz-kola-mischmasch', 'fritz-kola mischmasch', 380),
          drink('fritz-mate', 'fritz-mate', 400),
          drink('fritz-kola-kaffee', 'fritz-kola kaffee', 400),
        ],
      },
    ],
  },
];
