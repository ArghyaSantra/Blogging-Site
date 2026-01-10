// import { drizzle } from "drizzle-orm/node-postgres";
// import pg from "pg";

// const { Pool } = pg;

// const pool = new Pool({
//   connectionString: process.env.DATABASE_URL,
// });

// export const db = drizzle(pool);

import pg from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "./schema/index.js";

const pool = new pg.Pool({
  connectionString: "postgres://postgres:postgres@localhost:5432/medium_clone",
  max: 1, // 👈 prevents stale plans
  idleTimeoutMillis: 0,
  connectionTimeoutMillis: 0,
});

export const db = drizzle(pool, { schema, logger: true });
