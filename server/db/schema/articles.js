import {
  pgTable,
  serial,
  text,
  timestamp,
  integer,
  jsonb,
} from "drizzle-orm/pg-core";
import { users } from "./users.js";
import { publications } from "./publications.js";

export const articles = pgTable("articles", {
  id: serial("id").primaryKey(),

  title: text("title").notNull(),
  subtitle: text("subtitle"),

  content: jsonb("content").notNull(),
  // blocks: paragraphs, images, embeds, etc.

  thumbnailUrl: text("thumbnail_url"),

  authorId: integer("author_id")
    .references(() => users.id)
    .notNull(),

  publicationId: integer("publication_id").references(() => publications.id),

  status: text("status").default("draft"),
  // draft | published | archived

  publishedAt: timestamp("published_at"),

  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});
