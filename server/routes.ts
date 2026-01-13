import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Initialize OpenAI client
  // Note: Env vars are automatically set by the Replit AI Integration
  const openai = new OpenAI({
    apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
    baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
  });

  // Wishes Routes
  app.get(api.wishes.get.path, async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(404).json({ message: "Invalid ID" });

    const wish = await storage.getWish(id);
    if (!wish) {
      // Seed a default wish if none exists (for demo purposes)
      if (id === 1) {
        const newWish = await storage.createWish({
          recipientName: "My Love",
          message: "Happy Birthday to the most amazing person in my life! You make every day brighter.",
        });
        return res.json(newWish);
      }
      return res.status(404).json({ message: "Wish not found" });
    }
    res.json(wish);
  });

  app.post(api.wishes.markOpened.path, async (req, res) => {
    const id = parseInt(req.params.id);
    const wish = await storage.markWishAsOpened(id);
    if (!wish) return res.status(404).json({ message: "Wish not found" });
    res.json(wish);
  });

  // AI Poem Generation
  app.post(api.ai.generatePoem.path, async (req, res) => {
    try {
      const { topic, tone } = api.ai.generatePoem.input.parse(req.body);

      const prompt = `Write a short, ${tone} birthday poem for my fiancé about: ${topic}. 
      Keep it sweet, rhyming, and under 10 lines.`;

      const response = await openai.chat.completions.create({
        model: "gpt-5.1", // Using the model recommended in the blueprint
        messages: [{ role: "user", content: prompt }],
        max_completion_tokens: 200, // Using max_completion_tokens as per blueprint guidelines
      });

      const poem = response.choices[0].message.content || "Roses are red, violets are blue, happy birthday to you!";
      
      res.json({ poem });
    } catch (error) {
      console.error("AI Generation Error:", error);
      res.status(500).json({ message: "Failed to generate poem" });
    }
  });

  return httpServer;
}
