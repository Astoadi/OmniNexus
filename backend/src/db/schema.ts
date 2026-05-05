import {
  doublePrecision,
  integer,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

//roles for user
export const roleEnum = pgEnum("user_role", [
  "admin",
  "mall_owner",
  "shop_owner",
  "customer",
]);

//user table
export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  email: varchar("email", { length: 255 }).unique().notNull(),
  password: text("password").notNull(),
  role: roleEnum("role").notNull(), // admin, mall_owner, shop_owner, customer
  createdAt: timestamp("created_at", {
    precision: 3,
    withTimezone: true,
    mode: "date",
  })
    .defaultNow()
    .notNull(),
});
//zod validation on users
//export const userSelectedSchema=createSelectSchema(users);
//export const userInsertSchema=createInsertSchema(users);

//mall table
export const malls = pgTable("malls", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 100 }).unique().notNull(),
  location: varchar("location").notNull(),
  about: varchar("about", { length: 500 }).notNull(),
  imageUrl: varchar("image_url", { length: 1000 }),
  imagePublicId: varchar("image_public_id", { length: 200 }),
  ownerId: uuid("owner_id")
    .references(() => users.id)
    .notNull(),
  createdAt: timestamp("created_at", {
    precision: 3,
    withTimezone: true,
    mode: "date",
  })
    .defaultNow()
    .notNull(),
});

//shops table
//status of shops
export const shopStatusEnum = pgEnum("shop_status", [
  "pending",
  "approved",
  "rejected",
]);
export const shops = pgTable("shops", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 100 }).unique().notNull(),
  about: varchar("about", { length: 500 }).notNull(),
  image_url: varchar("image_url", { length: 1000 }),
  imagePublicId: varchar("image_public_id", { length: 200 }),
  mallId: uuid("mall_id").references(() => malls.id),
  ownerId: uuid("owner_id")
    .references(() => users.id)
    .notNull(),
  status: shopStatusEnum("status").notNull(),
  createdAt: timestamp("created_at", {
    precision: 3,
    withTimezone: true,
    mode: "date",
  })
    .defaultNow()
    .notNull(),
});

export const productCategoryEnum = pgEnum("product_category", [
  "electronics",
  "fashion",
  "home_living",
  "beauty",
  "grocery",
  "toys",
  "other",
]);
//products table
export const products = pgTable("products", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  imageUrl: varchar("image_url", { length: 1000 }).notNull(),
  imagePublicId: varchar("image_public_id", { length: 200 }).notNull(),
  description: varchar("description", { length: 200 }).notNull(),
  price: doublePrecision("price").notNull(),
  qty: integer("qty").notNull(),
  category: productCategoryEnum("category").notNull().default("other"),
  shopId: uuid("shop_id")
    .references(() => shops.id)
    .notNull(),
  createdAt: timestamp("created_at", {
    precision: 3,
    withTimezone: true,
    mode: "date",
  })
    .defaultNow()
    .notNull(),
});

//cart table
export const carts = pgTable("carts", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id)
    .notNull(),
  createdAt: timestamp("created_at", {
    precision: 3,
    withTimezone: true,
    mode: "date",
  })
    .defaultNow()
    .notNull(),
});

//cart_items table
export const cartItems = pgTable(
  "cart_items",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    cartId: uuid("cart_id")
      .references(() => carts.id)
      .notNull(),
    productId: uuid("product_id")
      .references(() => products.id)
      .notNull(),
    quantity: integer("qty").notNull(),
    createdAt: timestamp("created_at", {
      precision: 3,
      withTimezone: true,
      mode: "date",
    })
      .defaultNow()
      .notNull(),
  },
  (table) => ({
    // CRITICAL: This index tells the DB that a cart cannot have the same product twice
    cartProductUnique: uniqueIndex("cart_product_unique").on(
      table.cartId,
      table.productId,
    ),
  }),
);

//orders table
export const orderStatusEnum = pgEnum("order_status", [
  "pending",
  "confirmed",
  "cancelled",
]);
export const orderTypeEnum = pgEnum("order_type", ["normal", "prebook"]);
export const orders = pgTable("orders", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id),
  totalAmount: numeric({ precision: 50, scale: 2 }).notNull(),
  type: orderTypeEnum("type").default("normal"),
  status: orderStatusEnum("status").notNull(),
  createdAt: timestamp("created_at", {
    precision: 3,
    withTimezone: true,
    mode: "date",
  })
    .defaultNow()
    .notNull(),
  expiresAt: timestamp("expires_at", { precision: 3, withTimezone: true }),
});

//order items table
export const orderItems = pgTable("order_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  orderId: uuid("order_id").references(() => orders.id),
  productId: uuid("product_id").references(() => products.id),
  shopId: uuid("shop_id").references(() => shops.id),
  quantity: numeric("quantity", { precision: 50 }).notNull(),
  price: numeric("price", { precision: 50, scale: 2 }),
});
