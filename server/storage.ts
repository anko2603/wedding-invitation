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
    if (!db) return undefined;
    const [wish] = await db.select().from(wishes).where(eq(wishes.id, id));
    return wish;
  }

  async createWish(insertWish: InsertWish): Promise<Wish> {
    if (!db) throw new Error("Database not connected");
    const [wish] = await db.insert(wishes).values(insertWish).returning();
    return wish;
  }

  async markWishAsOpened(id: number): Promise<Wish | undefined> {
    if (!db) return undefined;
    const [wish] = await db
      .update(wishes)
      .set({ isOpened: true })
      .where(eq(wishes.id, id))
      .returning();
    return wish;
  }
}

export class MemStorage implements IStorage {
  private wishes: Map<number, Wish>;
  private currentId: number;

  constructor() {
    this.wishes = new Map();
    this.currentId = 1;
  }

  async getWish(id: number): Promise<Wish | undefined> {
    return this.wishes.get(id);
  }

  async createWish(insertWish: InsertWish): Promise<Wish> {
    const id = this.currentId++;
    const wish: Wish = {
      ...insertWish,
      id,
      isOpened: false,
      createdAt: new Date(),
    };
    this.wishes.set(id, wish);
    return wish;
  }

  async markWishAsOpened(id: number): Promise<Wish | undefined> {
    const wish = this.wishes.get(id);
    if (!wish) return undefined;
    const updated: Wish = { ...wish, isOpened: true };
    this.wishes.set(id, updated);
    return updated;
  }
}

export const storage: IStorage = db ? new DatabaseStorage() : new MemStorage();

