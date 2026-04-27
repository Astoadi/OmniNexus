import { createInsertSchema, createSelectSchema } from "drizzle-orm/zod";
import { shops, shopStatusEnum } from "../../db/schema.js";
import z from "zod";

export const baseShopSelectSchema = createSelectSchema(shops);
export const baseShopInsertSchema = createInsertSchema(shops, {
  name: z.string("name must be string").min(2, "name must be of length > 2"),
  mallId: z.uuid("please provide a valid mall id"),
  status: z.enum(
    shopStatusEnum.enumValues,
    "status should be either pending,approved or rejected",
  ),
  about: z
    .string("about")
    .min(5, "about section too short")
    .max(499, "about section cannot exceed 500 letters"),
});

//validation for mall creation
export const shopCreationSchema = z.object({
  body: baseShopInsertSchema.pick({
    name: true,
    mallId: true,
    status: true,
    about: true,
  }),
});

export const getMallShopsByStatusSchema = z.object({
  params: baseShopInsertSchema.pick({
    mallId: true,
  }),
  query: baseShopInsertSchema.pick({
    status: true,
  }),
});

export const shopStatusUpdateSchema = z.object({
  params: z.object({
    mallId: z.string(),
    shopId: z.string(),
    newShopStatus: z.enum(shopStatusEnum.enumValues),
  }),
});

export const shopSearchSchema = z.object({
  query: baseShopInsertSchema.pick({
    name: true,
  }),
});

export type shopSearchSchemaType = z.infer<typeof shopSearchSchema>;
export type shopStatusUpdateType = z.infer<typeof shopStatusUpdateSchema>;

export type getMallShopsByStatusSchemaType = z.infer<
  typeof getMallShopsByStatusSchema
>;
export type shopCreationBody = z.infer<typeof shopCreationSchema>;
export type shopSchemaSelectType = z.infer<typeof baseShopSelectSchema>;
export type shopSchemaInsertType = z.infer<typeof baseShopInsertSchema>;
