import { createInsertSchema, createSelectSchema } from "drizzle-orm/zod";
import { malls } from "../../db/schema.js";
import z from "zod";

export const baseMallSelectSchema = createSelectSchema(malls);
export const baseMallInsertSchema = createInsertSchema(malls, {
  name: z
    .string("wrong name format / missing name field")
    .min(2, "mall name should be of length > 2"),
  location: z
    .string("wrong location format")
    .min(2, "location length should be more than length > 2"),
  about: z.string("problem in about section").min(5).max(499),
});

export const mallCreationSchema = z.object({
  body: baseMallInsertSchema.pick({
    name: true,
    location: true,
    about: true,
  }),
});

export const mallNameUpdateSchema = z.object({
  params: z.object({
    mallId: z.string("wrong mall id format"),
    newMallName: z.string("wrong format for mallName must be a string"),
  }),
});

export const mallSearchSchema = z.object({
  query: baseMallInsertSchema.pick({
    name: true,
  }),
});

export type mallSearchSchemaType = z.infer<typeof mallSearchSchema>;
export type mallNameUpdateType = z.infer<typeof mallNameUpdateSchema>;
export type mallSchemaSelectionType = z.infer<typeof baseMallSelectSchema>;
export type mallSchemaInsertType = z.infer<typeof baseMallInsertSchema>;
export type mallCreationBody = z.infer<typeof mallCreationSchema>;
