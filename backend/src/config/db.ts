import "dotenv/config";
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "../db/schema.js";

const dbUrl = process.env.DATABASE_URL || "";
const pool = new Pool({
  connectionString: dbUrl,
});

export const db = drizzle({ client: pool, schema: schema });

export const checkConnection = async () => {
  try {
    await db.execute(sql`SELECT 1`);
    console.log("DB connection successfully");
  } catch (error) {
    console.log("DB connection failed", error);
    process.exit(1);
  }
};
