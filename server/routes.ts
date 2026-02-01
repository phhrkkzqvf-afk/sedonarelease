import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.releases.list.path, async (req, res) => {
    const releases = await storage.getReleases();
    res.json(releases);
  });

  app.post(api.releases.create.path, async (req, res) => {
    try {
      const input = api.releases.create.input.parse(req.body);
      const release = await storage.createRelease(input);
      res.status(201).json(release);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.patch(api.releases.update.path, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const input = api.releases.update.input.parse(req.body);
      const release = await storage.updateRelease(id, input);
      res.json(release);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  return httpServer;
}
