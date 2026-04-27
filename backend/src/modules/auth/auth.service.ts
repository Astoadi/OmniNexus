import { count, eq, exists } from "drizzle-orm";
import { db } from "../../config/db.js";
import { users } from "../../db/schema.js";
import { newUserType, userType } from "../../types/user.interface.js";
import { userSchema } from "./auth.validation.js";

//checking if email already exists or not
export const isEmailExists = async (
  email: userSchema["email"],
): Promise<boolean> => {
  const isRegistered = await db
    .select({ value: count() })
    .from(users)
    .where(eq(users.email, email));
  return isRegistered[0].value > 0;
};

export const getUserByEmail = async (
  email: userType["email"],
): Promise<userType> => {
  //here inp can be email or id
  const dbUser = await db.select().from(users).where(eq(users.email, email!));
  if (!dbUser) {
    throw new Error("email not found");
  }
  return dbUser[0];
};
//registering user
export const registerUser = async (newUser: newUserType): Promise<userType> => {
  const [result] = await db.insert(users).values(newUser).onConflictDoNothing().returning();
  if (!result) {
    throw new Error("error registering new user");
  }
  return result;
};


//get user by id
export const getUserById=async(userId:userSchema["id"])=>{
  const res=await db.select().from(users).where(eq(users.id,userId)).limit(1);
  return res;
}