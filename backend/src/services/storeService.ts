import { Store } from "../database";
import { Product } from "../database";
import { NotFoundError, MainError } from "../errors";
import { StoreStatus } from "../enums";
import { Op } from "sequelize";
import sequelize from "../database/config";

export const createStore = async (storeData: {
  name: string;
  location: string;
  status?: typeof StoreStatus[keyof typeof StoreStatus];
  isActive?: boolean;
}) => {
  try {
    const store = await Store.create({
      name: storeData.name,
      location: storeData.location,
      status: storeData.status || StoreStatus.OPEN,
      isActive: storeData.isActive !== undefined ? storeData.isActive : true,
    });

    return store;
  } catch (error: any) {
    throw new MainError(error.message || "Failed to create store");
  }
};

export const getAllStores = async () => {
  try {
    const stores = await Store.findAll({
      attributes: {
        include: [
          [
            sequelize.literal(
              `(SELECT COUNT(*) FROM products AS p WHERE p.store_id = "Store"."id" AND p.deleted_at IS NULL)`
            ),
            "productCount",
          ],
        ],
      },
      where: {
        deletedAt: { [Op.is]: null } as any,
      },
      order: [["createdAt", "DESC"]],
    });

    return stores.map((s) => {
      const plain = s.get({ plain: true }) as Record<string, unknown>;
      plain.productCount = Number(plain.productCount ?? 0);
      return plain;
    });
  } catch (error: any) {
    throw new MainError(error.message || "Failed to retrieve stores");
  }
};

export const getStoreById = async (id: string) => {
  try {
    const store = await Store.findOne({
      where: {
        id,
        deletedAt: { [Op.is]: null } as any,
      },
    });

    if (!store) {
      throw new NotFoundError(`Store with ID ${id} not found`);
    }

    return store;
  } catch (error: any) {
    if (error instanceof NotFoundError) {
      throw error;
    }
    throw new MainError(error.message || "Failed to retrieve store");
  }
};

export const updateStore = async (
  id: string,
  storeData: {
    name?: string;
    location?: string;
    status?: typeof StoreStatus[keyof typeof StoreStatus];
    isActive?: boolean;
  }
) => {
  try {
    const store = await Store.findOne({
      where: {
        id,
        deletedAt: { [Op.is]: null } as any,
      },
    });

    if (!store) {
      throw new NotFoundError(`Store with ID ${id} not found`);
    }

    await store.update(storeData);

    return store;
  } catch (error: any) {
    if (error instanceof NotFoundError) {
      throw error;
    }
    throw new MainError(error.message || "Failed to update store");
  }
};

export const deleteStore = async (id: string) => {
  try {
    const store = await Store.findOne({
      where: {
        id,
        deletedAt: { [Op.is]: null },
      } as any,
    });

    if (!store) {
      throw new NotFoundError(`Store with ID ${id} not found`);
    }

    await store.update({
      deletedAt: new Date(),
    });

    return { message: "Store deleted successfully" };
  } catch (error: any) {
    if (error instanceof NotFoundError) {
      throw error;
    }
    throw new MainError(error.message || "Failed to delete store");
  }
};

export const getStoreAnalytics = async (
  id: string,
  lowStockThreshold: number = 10
) => {
  try {
    const store = await Store.findOne({
      where: {
        id,
        deletedAt: { [Op.is]: null } as any,
      },
    });

    if (!store) {
      throw new NotFoundError(`Store with ID ${id} not found`);
    }

    const whereClause = {
      storeId: id,
      deletedAt: { [Op.is]: null } as any,
    };

    const totalProducts = await Product.count({
      where: whereClause,
    });

    const inventoryValueResult = (await Product.findAll({
      where: whereClause,
      attributes: [
        [
          sequelize.fn(
            "SUM",
            sequelize.literal("CAST(price AS REAL) * quantity")
          ),
          "totalValue",
        ],
      ],
      raw: true,
    }) as unknown) as Array<{ totalValue: string | number | null }>;

    const totalValue = inventoryValueResult[0]?.totalValue;
    const inventoryValue =
      totalValue !== null && totalValue !== undefined
        ? parseFloat(String(totalValue))
        : 0;

    const lowStockProducts = await Product.findAll({
      where: {
        ...whereClause,
        quantity: { [Op.lt]: lowStockThreshold },
      },
      attributes: ["id", "name", "quantity"],
      order: [["quantity", "ASC"]],
    });

    return {
      storeId: id,
      totalProducts,
      inventoryValue: parseFloat(inventoryValue.toFixed(2)),
      lowStock: lowStockProducts.map((product) => ({
        productId: product.id,
        name: product.name,
        quantity: product.quantity,
      })),
    };
  } catch (error: any) {
    if (error instanceof NotFoundError) {
      throw error;
    }
    throw new MainError(error.message || "Failed to retrieve store analytics");
  }
};
