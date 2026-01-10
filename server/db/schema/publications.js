import { pgTable, serial, text, timestamp, integer } from "drizzle-orm/pg-core";
import { users } from "./users.js";

export const publications = pgTable("publications", {
  id: serial("id").primaryKey(),

  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),

  description: text("description"),
  logoUrl: text("logo_url"),

  ownerId: integer("owner_id")
    .references(() => users.id)
    .notNull(),

  createdAt: timestamp("created_at").defaultNow(),
});
