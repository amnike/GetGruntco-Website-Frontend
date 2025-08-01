import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLeadSchema, insertDemoScenarioSchema, insertConsultationSchema } from "@shared/schema";
import { z } from "zod";
import sgMail from "@sendgrid/mail";

// Initialize SendGrid
if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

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

  // Create consultation
  app.post("/api/consultations", async (req, res) => {
    try {
      const validatedData = insertConsultationSchema.parse(req.body);
      const consultation = await storage.createConsultation(validatedData);
      
      // Send email notification
      if (process.env.SENDGRID_API_KEY) {
        try {
          const msg = {
            to: 'nick@getgrunt.co',
            from: 'notifications@getgrunt.co', // This should be verified in SendGrid
            subject: 'New Consultation Booking - Dental AI Agent Demo',
            html: `
              <h2>New Consultation Booking</h2>
              <p><strong>Name:</strong> ${consultation.name}</p>
              <p><strong>Email:</strong> ${consultation.email}</p>
              <p><strong>Phone:</strong> ${consultation.phone}</p>
              <p><strong>Practice Name:</strong> ${consultation.practiceName}</p>
              <p><strong>Interest:</strong> ${consultation.interest}</p>
              <p><strong>Preferred Date:</strong> ${consultation.preferredDate}</p>
              <p><strong>Preferred Time:</strong> ${consultation.preferredTime}</p>
              <p><strong>Submitted:</strong> ${consultation.createdAt}</p>
            `,
          };
          
          await sgMail.send(msg);
        } catch (emailError) {
          console.error('Failed to send email notification:', emailError);
          // Don't fail the request if email fails
        }
      }
      
      res.status(201).json(consultation);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        console.error('Failed to create consultation:', error);
        res.status(500).json({ message: "Failed to create consultation" });
      }
    }
  });

  // Get consultations
  app.get("/api/consultations", async (req, res) => {
    try {
      const consultations = await storage.getConsultations();
      res.json(consultations);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch consultations" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
