import type { MenuItem, MenuSection } from '../data/types';

export const allItems = (menu: MenuSection[]): MenuItem[] =>
  menu.flatMap((section) => section.groups.flatMap((group) => group.items));

export const itemMap = (menu: MenuSection[]): Map<string, MenuItem> =>
  new Map(allItems(menu).map((item) => [item.id, item]));
