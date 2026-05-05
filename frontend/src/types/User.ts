export type UserRoles = "admin" | "mall_owner" | "shop_owner" | "customer";

export interface User {
  readonly id?: string;
  name: string;
  email: string;
  role: UserRoles;
  createdAt: Date;
}
