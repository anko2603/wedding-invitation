import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { z } from "zod";

type GeneratePoemInput = z.infer<typeof api.ai.generatePoem.input>;

export function useGeneratePoem() {
  return useMutation({
    mutationFn: async (data: GeneratePoemInput) => {
      const res = await fetch(api.ai.generatePoem.path, {
        method: api.ai.generatePoem.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });

      if (!res.ok) {
        const error = await res.json().catch(() => ({}));
        throw new Error(error.message || "Failed to generate poem");
      }
      
      return api.ai.generatePoem.responses[200].parse(await res.json());
    },
  });
}
