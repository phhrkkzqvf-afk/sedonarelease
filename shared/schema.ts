import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const releases = pgTable("releases", {
  id: serial("id").primaryKey(),
  feeling: text("feeling").notNull(),
  intensityBefore: integer("intensity_before").notNull(),
  intensityAfter: integer("intensity_after"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertReleaseSchema = createInsertSchema(releases).omit({ 
  id: true, 
  createdAt: true 
});

export type Release = typeof releases.$inferSelect;
export type InsertRelease = z.infer<typeof insertReleaseSchema>;
