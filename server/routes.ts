import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLeadSchema, insertDemoScenarioSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get demo scenarios
  app.get("/api/demo-scenarios", async (req, res) => {
    try {
      const type = req.query.type as string | undefined;
      const scenarios = await storage.getDemoScenarios(type);
      res.json(scenarios);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch demo scenarios" });
    }
  });

  // Create demo scenario
  app.post("/api/demo-scenarios", async (req, res) => {
    try {
      const validatedData = insertDemoScenarioSchema.parse(req.body);
      const scenario = await storage.createDemoScenario(validatedData);
      res.status(201).json(scenario);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create demo scenario" });
      }
    }
  });

  // Create lead
  app.post("/api/leads", async (req, res) => {
    try {
      const validatedData = insertLeadSchema.parse(req.body);
      const lead = await storage.createLead(validatedData);
      res.status(201).json(lead);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create lead" });
      }
    }
  });

  // Get leads
  app.get("/api/leads", async (req, res) => {
    try {
      const leads = await storage.getLeads();
      res.json(leads);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch leads" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
