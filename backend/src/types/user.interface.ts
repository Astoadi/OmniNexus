import { InferInsertModel, InferSelectModel } from "drizzle-orm";
import { users } from "../db/schema.js";

//id,name,email,password,role,createdAt(optional)
export type userRoles="admin" | "mall_owner" | "shop_owner" | "customer";
export interface userInterface{
    readonly id?:string;
    name:string;
    email:string;
    role:userRoles;
    createdAt?:Date;
}
export type userType=InferSelectModel<typeof users>
export type newUserType=InferInsertModel<typeof users>