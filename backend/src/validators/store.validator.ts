import { z } from "zod";
import { StoreStatus } from "../enums";

export const createStoreSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name must not exceed 100 characters")
    .trim(),
  location: z
    .string()
    .min(1, "Location is required")
    .max(255, "Location must not exceed 255 characters")
    .trim(),
  status: z
    .enum([
      StoreStatus.OPEN,
      StoreStatus.CLOSED,
      StoreStatus.MAINTENANCE,
      StoreStatus.TEMPORARILY_CLOSED,
      StoreStatus.CLOSED_PERMANENTLY,
      StoreStatus.CLOSED_TEMPORARILY,
    ])
    .optional(),
  isActive: z.boolean().optional(),
});

export const updateStoreSchema = z
  .object({
    name: z
      .string()
      .min(1, "Name cannot be empty")
      .max(100, "Name must not exceed 100 characters")
      .trim()
      .optional(),
    location: z
      .string()
      .min(1, "Location cannot be empty")
      .max(255, "Location must not exceed 255 characters")
      .trim()
      .optional(),
    status: z
      .enum([
        StoreStatus.OPEN,
        StoreStatus.CLOSED,
        StoreStatus.MAINTENANCE,
        StoreStatus.TEMPORARILY_CLOSED,
        StoreStatus.CLOSED_PERMANENTLY,
        StoreStatus.CLOSED_TEMPORARILY,
      ])
      .optional(),
    isActive: z.boolean().optional(),
  })
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field must be provided for update"
  );

export type CreateStoreInput = z.infer<typeof createStoreSchema>;
export type UpdateStoreInput = z.infer<typeof updateStoreSchema>;
