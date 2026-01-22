import { Request, Response } from "express";
import {
  createStore,
  getAllStores,
  getStoreById,
  updateStore,
  deleteStore,
  getStoreAnalytics,
} from "../services/storeService";
import { StatusCodes } from "http-status-codes";
import { createStoreSchema, updateStoreSchema } from "../validators/store.validator";

export const createStoreHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const validationResult = createStoreSchema.safeParse(req.body);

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

    const store = await createStore(validationResult.data);

    res.status(StatusCodes.CREATED).json({ result: store });
  } catch (e: any) {
    res
      .status(e.status || StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: e.message });
  }
};

export const getAllStoresHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const stores = await getAllStores();

    res.status(StatusCodes.OK).json({ result: stores });
  } catch (e: any) {
    res
      .status(e.status || StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: e.message });
  }
};

export const getStoreByIdHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = String(req.params.id);
    const store = await getStoreById(id);

    res.status(StatusCodes.OK).json({ result: store });
  } catch (e: any) {
    res
      .status(e.status || StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: e.message });
  }
};

export const updateStoreHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = String(req.params.id);
    const validationResult = updateStoreSchema.safeParse(req.body);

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

    const store = await updateStore(id, validationResult.data);

    res.status(StatusCodes.OK).json({ result: store });
  } catch (e: any) {
    res
      .status(e.status || StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: e.message });
  }
};

export const deleteStoreHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = String(req.params.id);
    const result = await deleteStore(id);

    res.status(StatusCodes.OK).json(result);
  } catch (e: any) {
    res
      .status(e.status || StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: e.message });
  }
};

export const getStoreAnalyticsHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = String(req.params.id);
    const lowStockThreshold = req.query.lowStockThreshold
      ? parseInt(req.query.lowStockThreshold as string, 10)
      : 10;

    if (isNaN(lowStockThreshold) || lowStockThreshold < 0) {
      res.status(StatusCodes.BAD_REQUEST).json({
        message: "lowStockThreshold must be a valid non-negative number",
      });
      return;
    }

    const analytics = await getStoreAnalytics(id, lowStockThreshold);

    res.status(StatusCodes.OK).json(analytics);
  } catch (e: any) {
    res
      .status(e.status || StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: e.message });
  }
};
