// drizzle.config.js
import "dotenv/config";

export default {
  schema: "./db/schema/index.js",
  out: "./drizzle",
  dialect: "postgresql",

  dbCredentials: {
    url: process.env.DATABASE_URL, // ✅ MUST be `url`
  },
};
