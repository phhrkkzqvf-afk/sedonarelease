import { db } from "./db";
import { releases, type InsertRelease, type Release } from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getReleases(): Promise<Release[]>;
  createRelease(release: InsertRelease): Promise<Release>;
  updateRelease(id: number, release: Partial<InsertRelease>): Promise<Release>;
}

export class DatabaseStorage implements IStorage {
  async getReleases(): Promise<Release[]> {
    return await db.select().from(releases).orderBy(desc(releases.createdAt));
  }

  async createRelease(insertRelease: InsertRelease): Promise<Release> {
    const [release] = await db
      .insert(releases)
      .values(insertRelease)
      .returning();
    return release;
  }

  async updateRelease(id: number, updates: Partial<InsertRelease>): Promise<Release> {
    const [updated] = await db
      .update(releases)
      .set(updates)
      .where(eq(releases.id, id))
      .returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();
