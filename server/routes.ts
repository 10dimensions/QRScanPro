import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertScanSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all scans
  app.get("/api/scans", async (req, res) => {
    try {
      const scans = await storage.getScans();
      res.json(scans);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch scans" });
    }
  });

  // Create a new scan
  app.post("/api/scans", async (req, res) => {
    try {
      const validatedScan = insertScanSchema.parse(req.body);
      const scan = await storage.createScan(validatedScan);
      res.json(scan);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid scan data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create scan" });
      }
    }
  });

  // Delete a scan
  app.delete("/api/scans/:id", async (req, res) => {
    try {
      await storage.deleteScan(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete scan" });
    }
  });

  // Clear all scans
  app.delete("/api/scans", async (req, res) => {
    try {
      await storage.clearScans();
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to clear scans" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
