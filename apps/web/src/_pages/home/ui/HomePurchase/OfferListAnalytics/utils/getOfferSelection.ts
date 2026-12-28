import type { ItemListParameters } from '@/shared/lib/analytics';

export const getOfferSelection = (list: ItemListParameters, selected: string | undefined, requested: string) => {
  if (selected === requested) return null;

  const item = list.items.find(option => option.item_variant === requested);
  return item ? { ...list, items: [item] } : null;
};
