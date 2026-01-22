import { Router } from "express";
import {
  createStoreHandler,
  getAllStoresHandler,
  getStoreByIdHandler,
  updateStoreHandler,
  deleteStoreHandler,
  getStoreAnalyticsHandler,
} from "../controllers/storeController";
import ProductRouter from "./productRouter";

const router = Router();

router.post("/", createStoreHandler);
router.get("/", getAllStoresHandler);
router.get("/:id/analytics", getStoreAnalyticsHandler);
router.put("/:id", updateStoreHandler);
router.delete("/:id", deleteStoreHandler);
router.use("/:storeId/products", ProductRouter);

router.get("/:id", getStoreByIdHandler);

export default router;
