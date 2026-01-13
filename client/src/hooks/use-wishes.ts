import { useQuery, useMutation } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

// ============================================
// WISHES HOOKS
// ============================================

export function useWish(id: number) {
  return useQuery({
    queryKey: [api.wishes.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.wishes.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) throw new Error("Wish not found");
      if (!res.ok) throw new Error("Failed to fetch wish");
      return api.wishes.get.responses[200].parse(await res.json());
    },
    // Don't retry if not found
    retry: (failureCount, error) => {
      if (error.message === "Wish not found") return false;
      return failureCount < 2;
    }
  });
}

export function useMarkWishOpened() {
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.wishes.markOpened.path, { id });
      const res = await fetch(url, {
        method: api.wishes.markOpened.method,
        credentials: "include"
      });
      
      if (!res.ok) {
        if (res.status === 404) throw new Error("Wish not found");
        throw new Error("Failed to mark as opened");
      }
      return api.wishes.markOpened.responses[200].parse(await res.json());
    },
  });
}
