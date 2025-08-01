import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLeadSchema, insertDemoScenarioSchema, insertConsultationSchema } from "@shared/schema";
import { z } from "zod";
import sgMail from "@sendgrid/mail";
import { zoomService } from "./zoom";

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
      
      // Create Zoom meeting
      let zoomMeeting = null;
      try {
        const meetingDateTime = zoomService.formatMeetingDateTime(
          validatedData.preferredDate,
          validatedData.preferredTime
        );
        
        zoomMeeting = await zoomService.createMeeting({
          topic: `Consultation with ${validatedData.name} - ${validatedData.practiceName}`,
          start_time: meetingDateTime,
          duration: 30, // 30 minutes
          timezone: 'America/New_York'
        });
      } catch (zoomError) {
        console.error('Failed to create Zoom meeting:', zoomError);
        // Continue without Zoom meeting
      }
      
      // Save consultation with Zoom details
      const consultationData = {
        ...validatedData,
        zoomMeetingId: zoomMeeting?.id?.toString(),
        zoomJoinUrl: zoomMeeting?.join_url,
        zoomStartUrl: zoomMeeting?.start_url,
        zoomPassword: zoomMeeting?.password,
      };
      
      const consultation = await storage.createConsultation(consultationData);
      
      // Send email notification
      if (process.env.SENDGRID_API_KEY) {
        try {
          const zoomSection = consultation.zoomJoinUrl ? `
            <h3 style="color: #0066cc; margin-top: 30px;">🎥 Zoom Meeting Details</h3>
            <div style="background-color: #f8f9fa; border-left: 4px solid #0066cc; padding: 15px; margin: 10px 0;">
              <p><strong>Join Zoom Meeting:</strong><br>
              <a href="${consultation.zoomJoinUrl}" style="color: #0066cc;">${consultation.zoomJoinUrl}</a></p>
              <p><strong>Meeting ID:</strong> ${consultation.zoomMeetingId}</p>
              ${consultation.zoomPassword ? `<p><strong>Password:</strong> ${consultation.zoomPassword}</p>` : ''}
            </div>
          ` : '<p style="color: #dc3545;"><em>Note: Zoom meeting could not be created automatically. Please schedule manually.</em></p>';

          const msg = {
            to: 'nick@getgrunt.co',
            from: 'notifications@getgrunt.co', // This should be verified in SendGrid
            subject: 'New Consultation Booking - Dental AI Agent Demo',
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #333;">📅 New Consultation Booking</h2>
                
                <h3 style="color: #28a745;">👤 Client Information</h3>
                <p><strong>Name:</strong> ${consultation.name}</p>
                <p><strong>Email:</strong> ${consultation.email}</p>
                <p><strong>Phone:</strong> ${consultation.phone}</p>
                <p><strong>Practice Name:</strong> ${consultation.practiceName}</p>
                <p><strong>Interest:</strong> ${consultation.interest}</p>
                
                <h3 style="color: #28a745;">📅 Meeting Details</h3>
                <p><strong>Preferred Date:</strong> ${consultation.preferredDate}</p>
                <p><strong>Preferred Time:</strong> ${consultation.preferredTime}</p>
                
                ${zoomSection}
                
                <hr style="margin: 30px 0;">
                <p style="color: #666; font-size: 12px;">Submitted: ${consultation.createdAt}</p>
              </div>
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
