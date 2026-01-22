import { Request, Response } from "express";
import {
  createProduct,
  getStoreProducts,
  getStoreProductById,
  getStoreProductCategories,
  updateStoreProduct,
  deleteStoreProduct,
} from "../services/productService";
import { StatusCodes } from "http-status-codes";
import {
  createProductSchema,
  updateProductSchema,
  getProductsQuerySchema,
} from "../validators/product.validator";

export const createProductHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const storeId = String(req.params.storeId);
    const validationResult = createProductSchema.safeParse(req.body);

    if (!validationResult.success) {
      const errors = validationResult.error.issues.map((err) => ({
        field: err.path.join("."),
        message: err.message,
      }));

      res.status(StatusCodes.BAD_REQUEST).json({
        message: "Validation failed",
        errors,
      });
      return;
    }

    const product = await createProduct(storeId, validationResult.data);

    res.status(StatusCodes.CREATED).json({ result: product });
  } catch (e: any) {
    res
      .status(e.status || StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: e.message });
  }
};

export const getStoreProductCategoriesHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const storeId = String(req.params.storeId);
    const categories = await getStoreProductCategories(storeId);
    res.status(StatusCodes.OK).json({ result: categories });
  } catch (e: any) {
    res
      .status(e.status || StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: e.message });
  }
};

export const getStoreProductsHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const storeId = String(req.params.storeId);
    const validationResult = getProductsQuerySchema.safeParse(req.query);

    if (!validationResult.success) {
      const errors = validationResult.error.issues.map((err) => ({
        field: err.path.join("."),
        message: err.message,
      }));

      res.status(StatusCodes.BAD_REQUEST).json({
        message: "Invalid query parameters",
        errors,
      });
      return;
    }

    const result = await getStoreProducts(storeId, validationResult.data);

    res.status(StatusCodes.OK).json({ result });
  } catch (e: any) {
    res
      .status(e.status || StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: e.message });
  }
};

export const getStoreProductByIdHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const product = await getStoreProductById(String(req.params.storeId), String(req.params.id));

    res.status(StatusCodes.OK).json({ result: product });
  } catch (e: any) {
    res
      .status(e.status || StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: e.message });
  }
};

export const updateStoreProductHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const validationResult = updateProductSchema.safeParse(req.body);

    if (!validationResult.success) {
      const errors = validationResult.error.issues.map((err) => ({
        field: err.path.join("."),
        message: err.message,
      }));

      res.status(StatusCodes.BAD_REQUEST).json({
        message: "Validation failed",
        errors,
      });
      return;
    }

    const product = await updateStoreProduct(String(req.params.storeId), String(req.params.id), validationResult.data);

    res.status(StatusCodes.OK).json({ result: product });
  } catch (e: any) {
    res
      .status(e.status || StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: e.message });
  }
};

export const deleteStoreProductHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const result = await deleteStoreProduct(String(req.params.storeId), String(req.params.id));

    res.status(StatusCodes.OK).json(result);
  } catch (e: any) {
    res
      .status(e.status || StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: e.message });
  }
};
