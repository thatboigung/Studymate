import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // API Routes (Optional/Minimal since frontend mocks data)
  // We'll leave these empty or basic for now as the user requested a frontend-only prototype
  // driven by client-side mock data.
  
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  return httpServer;
}
