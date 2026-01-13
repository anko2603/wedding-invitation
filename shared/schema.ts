import { pgTable, text, serial, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const wishes = pgTable("wishes", {
  id: serial("id").primaryKey(),
  recipientName: text("recipient_name").notNull(),
  message: text("message").notNull(),
  isOpened: boolean("is_opened").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertWishSchema = createInsertSchema(wishes).omit({ id: true, createdAt: true, isOpened: true });

export type Wish = typeof wishes.$inferSelect;
export type InsertWish = z.infer<typeof insertWishSchema>;

export type GeneratePoemRequest = {
  topic: string;
  tone?: "romantic" | "funny" | "sentimental";
};

export type GeneratePoemResponse = {
  poem: string;
};
