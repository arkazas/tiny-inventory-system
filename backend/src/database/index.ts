import { Store } from './model/store.model';
import { Product } from './model/product.model';

Store.hasMany(Product, {
  foreignKey: "storeId",
  as: "products",
  onDelete: "CASCADE",
});

Product.belongsTo(Store, {
  foreignKey: "storeId",
  as: "store",
});

export { Store, Product };
