import { z } from "zod";
import { ProductStatus } from "../enums";

export const createProductSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(150, "Name must not exceed 150 characters")
    .trim(),
  category: z
    .string()
    .min(1, "Category is required")
    .max(100, "Category must not exceed 100 characters")
    .trim(),
  price: z
    .number()
    .min(0, "Price must be greater than or equal to 0")
    .positive("Price must be a positive number"),
  quantity: z
    .number()
    .int("Quantity must be an integer")
    .min(0, "Quantity must be greater than or equal to 0"),
  status: z
    .enum([
      ProductStatus.OUT_OF_STOCK,
      ProductStatus.DISCONTINUED,
      ProductStatus.RESTOCKING,
      ProductStatus.PREORDER,
      ProductStatus.BACKORDER,
      ProductStatus.SPECIAL,
      ProductStatus.LIMITED_TIME,
      ProductStatus.NEW,
      ProductStatus.FEATURED,
    ])
    .optional(),
  isActive: z.boolean().optional(),
});

export const updateProductSchema = z
  .object({
    name: z
      .string()
      .min(1, "Name cannot be empty")
      .max(150, "Name must not exceed 150 characters")
      .trim()
      .optional(),
    category: z
      .string()
      .min(1, "Category cannot be empty")
      .max(100, "Category must not exceed 100 characters")
      .trim()
      .optional(),
    price: z
      .number()
      .min(0, "Price must be greater than or equal to 0")
      .positive("Price must be a positive number")
      .optional(),
    quantity: z
      .number()
      .int("Quantity must be an integer")
      .min(0, "Quantity must be greater than or equal to 0")
      .optional(),
    status: z
      .enum([
        ProductStatus.OUT_OF_STOCK,
        ProductStatus.DISCONTINUED,
        ProductStatus.RESTOCKING,
        ProductStatus.PREORDER,
        ProductStatus.BACKORDER,
        ProductStatus.SPECIAL,
        ProductStatus.LIMITED_TIME,
        ProductStatus.NEW,
        ProductStatus.FEATURED,
      ])
      .optional(),
    isActive: z.boolean().optional(),
  })
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field must be provided for update"
  );

export const getProductsQuerySchema = z.object({
  page: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 1))
    .pipe(z.number().int().min(1, "Page must be at least 1")),
  limit: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 10))
    .pipe(z.number().int().min(1, "Limit must be at least 1").max(100, "Limit cannot exceed 100")),
  category: z.string().trim().optional(),
  minPrice: z
    .string()
    .optional()
    .transform((val) => (val ? parseFloat(val) : undefined))
    .pipe(z.number().min(0, "Min price must be at least 0").optional()),
  maxPrice: z
    .string()
    .optional()
    .transform((val) => (val ? parseFloat(val) : undefined))
    .pipe(z.number().min(0, "Max price must be at least 0").optional()),
  sortBy: z
    .enum(["name", "category", "price", "quantity", "createdAt", "updatedAt"])
    .optional()
    .default("createdAt"),
  sortOrder: z.enum(["ASC", "DESC"]).optional().default("DESC"),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
export type GetProductsQueryInput = z.infer<typeof getProductsQuerySchema>;
