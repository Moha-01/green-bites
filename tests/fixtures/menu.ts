import { menu as realMenu } from '../../src/data/menu.ts';
import type { MenuSection } from '../../src/data/types';

// Echte Karte mit erfundenen Allergenangaben, wird nie veröffentlicht.
export const menu: MenuSection[] = realMenu.map((section) => ({
  ...section,
  groups: section.groups.map((group) => ({
    ...group,
    items: group.items.map((item) => ({ ...item, allergens: ['Testallergen'], additives: [] })),
  })),
}));
