import { drizzle } from "drizzle-orm/node-postgres";
import { Pool, PoolClient } from "pg"; // <-- ADD PoolClient here

import * as schema from "./schema";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.connect((err: Error, client: PoolClient, done: (release?: any) => void) => { // <-- ADD types here
  if (err) {
    console.error("Database connection error:", err.message);
  } else {
    console.log("Successfully connected to PostgreSQL!");
    client.release();
  }
  done();
});

const db = drizzle(pool, { schema });

export default db;