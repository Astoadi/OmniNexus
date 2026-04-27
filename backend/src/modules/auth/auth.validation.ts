import { createInsertSchema, createSelectSchema } from "drizzle-orm/zod";
import { roleEnum, users } from "../../db/schema.js";
import z from "zod";

export const baseUserSchema = createSelectSchema(users);
const userRoleEnum = z.enum(roleEnum.enumValues);
const publicUserRoleEnum = userRoleEnum.options.filter(
  (role) => role !== "admin",
)
export const baseInsertUserSchema = createInsertSchema(users, {
  name: z.string("wrong name format").min(2, "name should be of length > 2"),
  email: z.email("wrong email format"),
  password: z.string().min(4, "password must be atleast of length 4"),
  role: z.enum(publicUserRoleEnum, "wrong role input"),
});

export const registerSchema = z.object({
  body: baseInsertUserSchema.pick({
    name: true,
    email: true,
    password: true,
    role: true,
  }),
});
// .extend({
//     name:z.string().min(2),
//     email:z.email(),
//     password:z.string().min(4,'password must be atleast of length 4'),
//     role:z.enum(roleEnum.enumValues)
// });

export const loginSchema = z.object({
  body: baseInsertUserSchema.pick({
    email: true,
    password: true,
  }),
});
// .extend({
//     email:z.email(),
//     password:z.string()
// });

//update user role Schema
export const updateRoleSchema = z.object({
  params: baseInsertUserSchema.pick({
    id: true,
  }),
  body: baseInsertUserSchema.pick({
    role: true,
  }),
  //we cann write params here
});

export type registerBody = z.infer<typeof registerSchema>;
export type loginBody = z.infer<typeof loginSchema>;
export type updateRoleBody = z.infer<typeof updateRoleSchema>;
//export type userId=z.infer<typeof baseUserSchema>["id"];
export type userSchema = z.infer<typeof baseUserSchema>;
