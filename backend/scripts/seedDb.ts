import { Store, Product } from '../src/database';
import { StoreStatus, ProductStatus } from '../src/enums';

seedDb();

/* WARNING THIS WILL DROP THE CURRENT DATABASE */
async function seedDb(): Promise<void> {
  await Store.sync({ force: true });
  await Product.sync({ force: true });

  const storeNames = [
    'Central Market',
    'Fresh Mart',
    'Tech Hub',
    'Daily Needs',
    'Home Store',
    'Green Shop',
    'Urban Market',
    'City Foods',
    'Smart Buy',
    'Mega Store',
  ];

  const locations = [
    'Kyiv',
    'Lviv',
    'Odesa',
    'Dnipro',
    'Kharkiv',
    'Vinnytsia',
    'Poltava',
    'Chernihiv',
  ];

  const categories = [
    'Electronics',
    'Food',
    'Clothing',
    'Home',
    'Sports',
    'Books',
    'Toys',
    'Health',
  ];

  const productsByCategory: Record<string, string[]> = {
    Electronics: ['Laptop', 'Smartphone', 'Tablet', 'Headphones', 'Camera'],
    Food: ['Bread', 'Milk', 'Cheese', 'Apples', 'Pasta'],
    Clothing: ['T-Shirt', 'Jeans', 'Jacket', 'Shoes', 'Cap'],
    Home: ['Lamp', 'Chair', 'Table', 'Vacuum Cleaner', 'Fan'],
    Sports: ['Ball', 'Dumbbells', 'Yoga Mat', 'Bicycle Helmet'],
    Books: ['Novel', 'Textbook', 'Comics', 'Notebook'],
    Toys: ['Puzzle', 'Toy Car', 'Doll', 'Board Game'],
    Health: ['Vitamins', 'Protein Bar', 'Bandage', 'Thermometer'],
  };

  const stores: Store[] = [];

  for (let i = 1; i <= 15; i++) {
    const createdAt = randomPastDate(900);
    const isActive = Math.random() > 0.2;
    const deletedAt = !isActive && Math.random() > 0.5 ? randomPastDate(300) : null;

    let status: typeof StoreStatus[keyof typeof StoreStatus];
    if (isActive) {
      const activeStatuses = [
        StoreStatus.OPEN,
        StoreStatus.OPEN,
        StoreStatus.OPEN, // Most active stores should be OPEN
        StoreStatus.MAINTENANCE,
        StoreStatus.TEMPORARILY_CLOSED,
      ];
      status = activeStatuses[Math.floor(Math.random() * activeStatuses.length)];
    } else {
      const inactiveStatuses = [
        StoreStatus.CLOSED,
        StoreStatus.CLOSED_TEMPORARILY,
        StoreStatus.TEMPORARILY_CLOSED,
        StoreStatus.CLOSED_PERMANENTLY,
      ];
      status = inactiveStatuses[Math.floor(Math.random() * inactiveStatuses.length)];
    }

    const store = await Store.create({
      name: `${storeNames[i % storeNames.length]} #${i}`,
      location: locations[i % locations.length],
      isActive,
      status,
      createdAt,
      updatedAt: createdAt,
      deletedAt: deletedAt ?? undefined,
    });

    stores.push(store);
  }

  const productCreates: Promise<Product>[] = [];

  for (const store of stores) {
    for (let i = 1; i <= 40; i++) {
      const category = categories[i % categories.length];
      const baseNames = productsByCategory[category];
      const productName = `${baseNames[i % baseNames.length]} ${i}`;

      const createdAt = randomPastDate(800);
      const isActive = Math.random() > 0.15;
      const deletedAt = !isActive && Math.random() > 0.6 ? randomPastDate(200) : null;
      const quantity = randomInt(0, 500);

      let status: typeof ProductStatus[keyof typeof ProductStatus];
      if (!isActive) {
        status = ProductStatus.DISCONTINUED;
      } else if (quantity === 0) {
        const outOfStockStatuses = [
          ProductStatus.OUT_OF_STOCK,
          ProductStatus.RESTOCKING,
          ProductStatus.BACKORDER,
          ProductStatus.PREORDER,
        ];
        status = outOfStockStatuses[Math.floor(Math.random() * outOfStockStatuses.length)];
      } else {
        const availableStatuses = [
          ProductStatus.NEW,
          ProductStatus.FEATURED,
          ProductStatus.SPECIAL,
          ProductStatus.LIMITED_TIME,
          ProductStatus.NEW,
          ProductStatus.FEATURED,
        ];
        status = availableStatuses[Math.floor(Math.random() * availableStatuses.length)];
      }

      productCreates.push(
        Product.create({
          storeId: store.id,
          name: productName,
          category,
          price: randomFloat(1, 5000, 2),
          quantity,
          isActive,
          status,
          createdAt,
          updatedAt: createdAt,
          deletedAt: deletedAt ?? undefined,
        })
      );
    }
  }

  await Promise.all(productCreates);
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFloat(min: number, max: number, decimals = 2): number {
  return parseFloat((Math.random() * (max - min) + min).toFixed(decimals));
}

function randomPastDate(daysBack: number): Date {
  const now = Date.now();
  const past = now - randomInt(0, daysBack) * 24 * 60 * 60 * 1000;
  return new Date(past);
}
