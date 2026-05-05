import { count, eq } from "drizzle-orm";
import { db } from "../../config/db.js";
import { users } from "../../db/schema.js";
import { userRoles } from "../../types/user.interface.js";
import { userSchema } from "../auth/auth.validation.js";

export const doesUserExists = async (
  id: userSchema["id"],
): Promise<boolean> => {
  const isRegistered = await db
    .select({ value: count() })
    .from(users)
    .where(eq(users.id, id));
  return isRegistered[0].value > 0;
};

export const getUserProfileService = async (userId: string) => {
  return db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      role: users.role,
      createdAt: users.createdAt,
    })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);
};

export const userRoleUpdateService = async (
  newRole: userRoles,
  userId: string,
) => {
  const res = await db
    .update(users)
    .set({ role: newRole })
    .where(eq(users.id, userId))
    .returning({ email: users.email, newRole: users.role });
  return res;
};
