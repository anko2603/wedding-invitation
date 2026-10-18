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
  const apiKey =
    process.env.AI_INTEGRATIONS_OPENAI_API_KEY || process.env.OPENAI_API_KEY;
  const openai = apiKey
    ? new OpenAI({
        apiKey,
        baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
      })
    : null;

  // Wishes Routes
  app.get(api.wishes.get.path, async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(404).json({ message: "Invalid ID" });

    const wish = await storage.getWish(id);
    if (!wish) {
      // Seed a default wish if none exists (for demo purposes)
      if (id === 1) {
        const shayari = `Hamari pehli baat LinkedIn pe hui thi start,  
Professional journey se dil ne liya personal wala part.  
Thode gusse wale ho, par ho bilkul pure heart,  
Bacche jaise ho, par ho meri life ka sabse pyara part.  

Career ke raaste pe ab saath zindagi bhar chalna hai,  
Har janamdin pe tumhe aur zor se apna kehna hai.  
Main bohot grateful hoon, jo mila mujhe tera pyar,  
I love you my love, tu hi mera duniya bhar ka yaar.`;
        const newWish = await storage.createWish({
          recipientName: "My Love",
          message: shayari,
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

      if (openai) {
        const prompt = `Write a short, ${tone} birthday poem for my fiancé about: ${topic}. 
        Keep it sweet, rhyming, and under 10 lines.`;

        const response = await openai.chat.completions.create({
          model: "gpt-5.1", // Using the model recommended in the blueprint
          messages: [{ role: "user", content: prompt }],
          max_completion_tokens: 200, // Using max_completion_tokens as per blueprint guidelines
        });

        const poem =
          response.choices[0].message.content ||
          "Roses are red, violets are blue, happy birthday to you!";

        return res.json({ poem });
      }

      const poem = `On this special day so bright and true,
Sending warmest birthday wishes straight to you!
With every smile and laugh you share,
May joy and sweetness fill the air.
Happy Birthday! 🎉✨`;

      res.json({ poem });
    } catch (error) {
      console.error("AI Generation Error:", error);
      res.status(500).json({ message: "Failed to generate poem" });
    }
  });

  return httpServer;
}
