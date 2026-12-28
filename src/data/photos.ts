import type { ImageMetadata } from 'astro';

/**
 * FOTOS DER GERICHTE
 *
 * Der Name links ist die id aus menu.ts, das Foto liegt unter
 * src/assets/gerichte/<id>.jpg. Ohne Eintrag erscheint "Foto folgt".
 *
 * example: Beispielfoto, zeigt nicht euer Gericht und wird so gekennzeichnet.
 *          Zeile entfernen, sobald ein eigenes Foto eingesetzt ist.
 * source:  Herkunft des Beispielfotos. Alle stammen von Pexels und dürfen auch
 *          gewerblich ohne Namensnennung genutzt werden: https://www.pexels.com/license/
 */
interface PhotoEntry {
  alt: string;
  example?: true;
  source?: string;
}

const entries: Record<string, PhotoEntry> = {
  'saubohnen': {
    alt: 'Gegarte Saubohnen in einer Keramikschale',
    example: true,
    source: 'https://www.pexels.com/photo/fava-beans-green-ceramic-bowl-4963929/',
  },
  'ofengemuese': {
    alt: 'Buntes Ofengemüse mit Blumenkohl auf einem Blech',
    example: true,
    source: 'https://www.pexels.com/photo/colorful-roasted-vegetables-tray-with-cauliflower-36367576/',
  },
  'orient-burger': {
    alt: 'Burger mit Sesambrötchen und Pommes auf einem Teller',
    example: true,
    source: 'https://www.pexels.com/photo/delicious-cheeseburger-and-fries-on-plate-28893501/',
  },
  'blattspinat': {
    alt: 'Gegartes grünes Blattgemüse auf einem Teller',
    example: true,
    source: 'https://www.pexels.com/photo/cooked-vegetables-in-a-plate-7361029/',
  },
  'knuspriger-blumenkohl': {
    alt: 'Knuspriger Blumenkohl mit Kräutern auf heller Sauce',
    example: true,
    source: 'https://www.pexels.com/photo/gourmet-cauliflower-dish-with-herbs-on-plate-40708516/',
  },
  'falafel-bowl': {
    alt: 'Bowl mit Falafeln, Salat und Zitrone',
    example: true,
    source: 'https://www.pexels.com/photo/close-up-shot-of-delicious-food-in-white-ceramic-bowl-9213971/',
  },
  'vegetarische-bowl': {
    alt: 'Bowl mit gegrilltem Gemüse, Käsewürfeln und Kräutern',
    example: true,
    source: 'https://www.pexels.com/photo/cooked-food-in-the-bowl-8286759/',
  },
  'falafel-wrap': {
    alt: 'Fladen mit Falafeln, Gurken und Tomaten',
    example: true,
    source: 'https://www.pexels.com/photo/cooked-food-on-blue-ceramic-plate-13778610/',
  },
  'halloumi-wrap': {
    alt: 'Wraps mit frischem Salat auf einem Holzbrett',
    example: true,
    source: 'https://www.pexels.com/photo/wraps-on-wooden-board-5112578/',
  },
  'freekeh-salat': {
    alt: 'Kräutersalat mit Granatapfelkernen und Minze',
    example: true,
    source: 'https://www.pexels.com/photo/tabbouleh-salad-with-pomegranate-seeds-5191816/',
  },
  'halloumi-salat': {
    alt: 'Gegrillter Halloumi auf buntem Salat',
    example: true,
    source: 'https://www.pexels.com/photo/grilled-halloumi-with-fresh-vegetables-8751405/',
  },
  'cranberry-salat': {
    alt: 'Salat mit Apfelscheiben und Cranberrys',
    example: true,
    source: 'https://www.pexels.com/photo/salad-in-a-plate-with-fork-6836096/',
  },
  'tomatensuppe': {
    alt: 'Tomatensuppe mit Basilikum',
    example: true,
    source: 'https://www.pexels.com/photo/delicious-tomato-soup-with-basil-garnish-33455851/',
  },
  'knoblauchsuppe': {
    alt: 'Cremige helle Suppe mit Kräutern, daneben Brot und Croûtons',
    example: true,
    source: 'https://www.pexels.com/photo/close-up-of-soup-bowls-on-table-5950449/',
  },
  'linsensuppe': {
    alt: 'Linsensuppe mit Zitrone, Croûtons und roten Linsen',
    example: true,
    source: 'https://www.pexels.com/photo/delicious-red-lentil-soup-with-croutons-and-lemon-40135526/',
  },
  'halva': {
    alt: 'Süßes Gebäck mit Sesam und Pistazien',
    example: true,
    source: 'https://www.pexels.com/photo/cookies-with-pistachio-17255894/',
  },
  'fisto': {
    alt: 'Kleine braune Konfektkugeln',
    example: true,
    source: 'https://www.pexels.com/photo/brown-energy-balls-on-plate-for-dessert-4637456/',
  },
};

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/gerichte/*.{jpg,jpeg,png,webp}', {
  eager: true,
});

export const photos: Record<string, PhotoEntry & { image: ImageMetadata }> = Object.fromEntries(
  Object.entries(entries).map(([id, entry]) => {
    const file = Object.entries(files).find(([path]) => path.split('/').pop()!.split('.')[0] === id);
    if (!file) throw new Error(`Foto fehlt: src/assets/gerichte/${id}.jpg`);
    return [id, { ...entry, image: file[1].default }];
  }),
);
