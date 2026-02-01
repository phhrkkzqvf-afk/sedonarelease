import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { z } from "zod";

// Types inferred from the schema via routes
type InsertRelease = z.infer<typeof api.releases.create.input>;
type UpdateRelease = z.infer<typeof api.releases.update.input>;
type Release = z.infer<typeof api.releases.create.responses[201]>;

export function useReleases() {
  return useQuery({
    queryKey: [api.releases.list.path],
    queryFn: async () => {
      const res = await fetch(api.releases.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch releases");
      return api.releases.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateRelease() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertRelease) => {
      const res = await fetch(api.releases.create.path, {
        method: api.releases.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.releases.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to start release session");
      }
      return api.releases.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.releases.list.path] });
    },
  });
}

export function useUpdateRelease() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number } & UpdateRelease) => {
      const url = buildUrl(api.releases.update.path, { id });
      const res = await fetch(url, {
        method: api.releases.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 404) throw new Error("Release session not found");
        throw new Error("Failed to update release session");
      }
      return api.releases.update.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.releases.list.path] });
    },
  });
}
