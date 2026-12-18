import { drizzle } from "drizzle-orm/node-postgres";
import { relations } from "./schema";
import { Pool } from "pg";

export function getDb() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL as string,
    max: 1,
    connectionTimeoutMillis: 5000,
    idleTimeoutMillis: 1000,
  });

  const db = drizzle({
    client: pool,
    relations
  });
  return db;
}