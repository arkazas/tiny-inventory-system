import {Product} from "../database";
import {Store} from "../database";
import {MainError, NotFoundError} from "../errors";
import {ProductStatus} from "../enums";
import {Op} from "sequelize";

export const createProduct = async (
  storeId: string,
  productData: {
    name: string;
    category: string;
    price: number;
    quantity: number;
    status?: typeof ProductStatus[keyof typeof ProductStatus];
    isActive?: boolean;
  }
) => {
  try {
    const store = await Store.findOne({
      where: {
        id: storeId,
        deletedAt: { [Op.is]: null } as any,
      },
    });

    if (!store) {
      throw new NotFoundError(`Store with ID ${storeId} not found`);
    }

    return await Product.create({
        storeId,
        name: productData.name,
        category: productData.category,
        price: productData.price,
        quantity: productData.quantity,
        status: productData.status || ProductStatus.NEW,
        isActive: productData.isActive !== undefined ? productData.isActive : true,
    });
  } catch (error: any) {
    if (error instanceof NotFoundError) {
      throw error;
    }
    throw new MainError(error.message || "Failed to create product");
  }
};

export const getStoreProducts = async (
  storeId: string,
  queryParams: {
    page?: number;
    limit?: number;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    sortBy?: string;
    sortOrder?: "ASC" | "DESC";
  } = {}
) => {
  try {
    const store = await Store.findOne({
      where: {
        id: storeId,
        deletedAt: { [Op.is]: null } as any,
      },
    });

    if (!store) {
      throw new NotFoundError(`Store with ID ${storeId} not found`);
    }

    const page = queryParams.page || 1;
    const limit = queryParams.limit || 10;
    const offset = (page - 1) * limit;
    const sortBy = queryParams.sortBy || "createdAt";
    const sortOrder = queryParams.sortOrder || "DESC";
    const whereClause: any = {
      storeId,
      deletedAt: { [Op.is]: null } as any,
    };

    if (queryParams.category) {
      whereClause.category = queryParams.category;
    }

    if (queryParams.minPrice !== undefined || queryParams.maxPrice !== undefined) {
      whereClause.price = {};
      if (queryParams.minPrice !== undefined) {
        whereClause.price[Op.gte] = queryParams.minPrice;
      }
      if (queryParams.maxPrice !== undefined) {
        whereClause.price[Op.lte] = queryParams.maxPrice;
      }
    }

    const orderClause: [string, "ASC" | "DESC"][] = [[sortBy, sortOrder]];
    const totalCount = await Product.count({
      where: whereClause,
    });

    const products = await Product.findAll({
      where: whereClause,
      order: orderClause,
      limit,
      offset,
    });

    return {
      products,
      pagination: {
        page,
        limit,
        total: totalCount,
        totalPages: Math.ceil(totalCount / limit),
        hasNextPage: page < Math.ceil(totalCount / limit),
        hasPreviousPage: page > 1,
      },
    };
  } catch (error: any) {
    if (error instanceof NotFoundError) {
      throw error;
    }
    throw new MainError(error.message || "Failed to retrieve products");
  }
};

export const getStoreProductCategories = async (storeId: string): Promise<string[]> => {
  try {
    const store = await Store.findOne({
      where: {
        id: storeId,
        deletedAt: { [Op.is]: null } as any,
      },
    });

    if (!store) {
      throw new NotFoundError(`Store with ID ${storeId} not found`);
    }

    const rows = await Product.findAll({
      attributes: ["category"],
      where: {
        storeId,
        deletedAt: { [Op.is]: null } as any,
      },
      group: ["category"],
      raw: true,
    });

    return (rows as { category: string }[])
      .map((r) => r.category)
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b));
  } catch (error: any) {
    if (error instanceof NotFoundError) {
      throw error;
    }
    throw new MainError(error.message || "Failed to retrieve categories");
  }
};

export const getStoreProductById = async (storeId: string, productId: string) => {
  try {
    const store = await Store.findOne({
      where: {
        id: storeId,
        deletedAt: { [Op.is]: null } as any,
      },
    });

    if (!store) {
      throw new NotFoundError(`Store with ID ${storeId} not found`);
    }

    const product = await Product.findOne({
      where: {
        id: productId,
        storeId,
        deletedAt: { [Op.is]: null } as any,
      },
    });

    if (!product) {
      throw new NotFoundError(
        `Product with ID ${productId} not found in store ${storeId}`
      );
    }

    return product;
  } catch (error: any) {
    if (error instanceof NotFoundError) {
      throw error;
    }
    throw new MainError(error.message || "Failed to retrieve product");
  }
};

export const updateStoreProduct = async (
  storeId: string,
  productId: string,
  productData: {
    name?: string;
    category?: string;
    price?: number;
    quantity?: number;
    status?: typeof ProductStatus[keyof typeof ProductStatus];
    isActive?: boolean;
  }
) => {
  try {
    const store = await Store.findOne({
      where: {
        id: storeId,
        deletedAt: { [Op.is]: null } as any,
      },
    });

    if (!store) {
      throw new NotFoundError(`Store with ID ${storeId} not found`);
    }

    const product = await Product.findOne({
      where: {
        id: productId,
        storeId,
        deletedAt: { [Op.is]: null } as any,
      },
    });

    if (!product) {
      throw new NotFoundError(
        `Product with ID ${productId} not found in store ${storeId}`
      );
    }

    await product.update(productData);

    return product;
  } catch (error: any) {
    if (error instanceof NotFoundError) {
      throw error;
    }
    throw new MainError(error.message || "Failed to update product");
  }
};

export const deleteStoreProduct = async (storeId: string, productId: string) => {
  try {
    const store = await Store.findOne({
      where: {
        id: storeId,
        deletedAt: { [Op.is]: null } as any,
      },
    });

    if (!store) {
      throw new NotFoundError(`Store with ID ${storeId} not found`);
    }

    const product = await Product.findOne({
      where: {
        id: productId,
        storeId,
        deletedAt: { [Op.is]: null } as any,
      },
    });

    if (!product) {
      throw new NotFoundError(
        `Product with ID ${productId} not found in store ${storeId}`
      );
    }

    await product.update({
      deletedAt: new Date(),
    });

    return { message: "Product deleted successfully" };
  } catch (error: any) {
    if (error instanceof NotFoundError) {
      throw error;
    }
    throw new MainError(error.message || "Failed to delete product");
  }
};
