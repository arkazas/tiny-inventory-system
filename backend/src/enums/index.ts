export const StoreStatus = {
  OPEN: 'open',
  CLOSED: 'closed',
  MAINTENANCE: 'maintenance',
  TEMPORARILY_CLOSED: 'temporarily_closed',
  CLOSED_PERMANENTLY: 'closed_permanently',
  CLOSED_TEMPORARILY: 'closed_temporarily',
} as const;

export const ProductStatus = {
  OUT_OF_STOCK: 'out_of_stock',
  DISCONTINUED: 'discontinued',
  RESTOCKING: 'restocking',
  PREORDER: 'preorder',
  BACKORDER: 'backorder',
  SPECIAL: 'special',
  LIMITED_TIME: 'limited_time',
  NEW: 'new',
  FEATURED: 'featured',
} as const;
