import { Router } from "express";
import {
  createProductHandler,
  getStoreProductsHandler,
  getStoreProductByIdHandler,
  getStoreProductCategoriesHandler,
  updateStoreProductHandler,
  deleteStoreProductHandler,
} from "../controllers/productController";

const router = Router({ mergeParams: true });

router.post("/", createProductHandler);
router.get("/", getStoreProductsHandler);
router.get("/categories", getStoreProductCategoriesHandler);
router.get("/:id", getStoreProductByIdHandler);
router.put("/:id", updateStoreProductHandler);
router.delete("/:id", deleteStoreProductHandler);

export default router;
