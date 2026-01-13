import { wishes, type Wish, type InsertWish } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getWish(id: number): Promise<Wish | undefined>;
  createWish(wish: InsertWish): Promise<Wish>;
  markWishAsOpened(id: number): Promise<Wish | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getWish(id: number): Promise<Wish | undefined> {
    const [wish] = await db.select().from(wishes).where(eq(wishes.id, id));
    return wish;
  }

  async createWish(insertWish: InsertWish): Promise<Wish> {
    const [wish] = await db.insert(wishes).values(insertWish).returning();
    return wish;
  }

  async markWishAsOpened(id: number): Promise<Wish | undefined> {
    const [wish] = await db
      .update(wishes)
      .set({ isOpened: true })
      .where(eq(wishes.id, id))
      .returning();
    return wish;
  }
}

export const storage = new DatabaseStorage();
