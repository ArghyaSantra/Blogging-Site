import { pgTable, serial, text, timestamp, boolean } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),

  name: text("name").notNull(),
  email: text("email").notNull().unique(),

  username: text("username").unique(),
  bio: text("bio"),

  avatarUrl: text("avatar_url"),

  hashedPassword: text("hashed_password"),
  // null → OAuth user
  // non-null → email/password user

  isVerified: boolean("is_verified").default(false),

  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});
