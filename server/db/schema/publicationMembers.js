import { pgTable, serial, integer, text, timestamp } from "drizzle-orm/pg-core";
import { publications } from "./publications.js";
import { users } from "./users.js";

export const publicationMembers = pgTable("publication_members", {
  id: serial("id").primaryKey(),

  publicationId: integer("publication_id")
    .references(() => publications.id)
    .notNull(),

  userId: integer("user_id")
    .references(() => users.id)
    .notNull(),

  role: text("role").default("writer"),
  // owner | editor | writer

  joinedAt: timestamp("joined_at").defaultNow(),
});
