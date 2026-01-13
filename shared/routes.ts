import { z } from 'zod';
import { insertWishSchema, wishes } from './schema';

export const api = {
  wishes: {
    get: {
      method: 'GET' as const,
      path: '/api/wishes/:id',
      responses: {
        200: z.custom<typeof wishes.$inferSelect>(),
        404: z.object({ message: z.string() }),
      },
    },
    markOpened: {
      method: 'POST' as const,
      path: '/api/wishes/:id/open',
      responses: {
        200: z.custom<typeof wishes.$inferSelect>(),
        404: z.object({ message: z.string() }),
      },
    },
  },
  ai: {
    generatePoem: {
      method: 'POST' as const,
      path: '/api/ai/generate-poem',
      input: z.object({
        topic: z.string(),
        tone: z.enum(["romantic", "funny", "sentimental"]).optional().default("romantic"),
      }),
      responses: {
        200: z.object({ poem: z.string() }),
        500: z.object({ message: z.string() }),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
