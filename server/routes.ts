import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLeadSchema, insertDemoScenarioSchema, insertConsultationSchema, insertPricingPlanSchema } from "@shared/schema";
import { z } from "zod";
import sgMail from "@sendgrid/mail";
import { zoomService } from "./zoom";
import Stripe from "stripe";

// Use live Stripe secret key directly for deployment
const STRIPE_LIVE_SECRET = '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';
const stripe = new Stripe(STRIPE_LIVE_SECRET, {
  apiVersion: "2025-07-30.basil",
});

// Initialize SendGrid
if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Proxy route for outbound demo API
  app.post("/api/demo/trigger-scenario", async (req, res) => {
    try {
      const { patientName, patientPhone, scenario } = req.body;
      
      const response = await fetch('https://app.getgrunt.co/api/demo/trigger-scenario', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          patientName,
          patientPhone,
          scenario
        })
      });

      const result = await response.json();
      res.json(result);
    } catch (error: any) {
      console.error('Demo API proxy error:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to connect to demo API' 
      });
    }
  });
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

  // Create new reseller consultation
  app.post("/api/reseller-consultations", async (req, res) => {
    try {
      const consultationData = req.body;
      
      // Create Zoom meeting for reseller consultation
      let zoomMeeting = null;
      try {
        const meetingDateTime = zoomService.formatMeetingDateTime(
          consultationData.preferredDate,
          consultationData.preferredTime
        );
        
        zoomMeeting = await zoomService.createMeeting({
          topic: `Partnership Consultation - ${consultationData.name} (${consultationData.businessName})`,
          start_time: meetingDateTime,
          duration: 45, // 45 minutes for partnership discussion
          timezone: 'America/New_York'
        });
      } catch (zoomError) {
        console.error('Failed to create Zoom meeting for reseller:', zoomError);
      }
      
      console.log('Reseller consultation received:', consultationData);
      
      // Send welcome email to potential reseller
      if (process.env.SENDGRID_API_KEY) {
        try {
          const zoomSection = zoomMeeting?.join_url ? `
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 12px; padding: 20px; margin: 20px 0; color: white;">
              <h3 style="color: white; margin: 0 0 15px 0;">🎥 Your Partnership Consultation</h3>
              <p style="margin: 5px 0;"><strong>📅 Date:</strong> ${consultationData.preferredDate}</p>
              <p style="margin: 5px 0;"><strong>⏰ Time:</strong> ${consultationData.preferredTime}</p>
              <p style="margin: 15px 0 10px 0;"><strong>🔗 Join Meeting:</strong></p>
              <a href="${zoomMeeting.join_url}" style="background: rgba(255,255,255,0.2); color: white; padding: 12px 20px; border-radius: 8px; text-decoration: none; display: inline-block; font-weight: bold;">Join Zoom Meeting</a>
              <p style="font-size: 12px; margin: 10px 0 0 0; opacity: 0.9;">Meeting ID: ${zoomMeeting.id}</p>
            </div>
          ` : `
            <div style="background: #fef3cd; border: 1px solid #ffeaa7; border-radius: 8px; padding: 15px; margin: 20px 0;">
              <p style="margin: 0; color: #8b6914;"><strong>📅 Scheduling Note:</strong> We'll contact you within 24 hours to confirm your consultation time and provide meeting details.</p>
            </div>
          `;

          const welcomeMsg = {
            to: consultationData.email,
            from: 'partnerships@getgrunt.co',
            subject: '🚀 Welcome to Our AI Agency Partnership Program!',
            html: `
              <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff;">
                
                <!-- Header -->
                <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); text-align: center; padding: 30px 20px; border-radius: 12px 12px 0 0;">
                  <h1 style="color: white; margin: 0; font-size: 28px; font-weight: bold;">🎉 Partnership Application Received!</h1>
                  <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0; font-size: 16px;">Welcome to the future of AI automation business</p>
                </div>

                <!-- Content -->
                <div style="padding: 30px 20px;">
                  <h2 style="color: #333; margin: 0 0 20px 0;">Hi ${consultationData.name}! 👋</h2>
                  
                  <p style="color: #555; line-height: 1.6; margin: 0 0 20px 0;">
                    Thank you for your interest in starting your own AI agency with our white-label platform! We're excited to explore this partnership opportunity with <strong>${consultationData.businessName}</strong>.
                  </p>

                  ${zoomSection}

                  <!-- What's Next -->
                  <div style="background: #f8f9ff; border-radius: 8px; padding: 20px; margin: 25px 0;">
                    <h3 style="color: #333; margin: 0 0 15px 0;">🗺️ What Happens Next</h3>
                    <div style="margin: 15px 0;">
                      <div style="display: flex; align-items: flex-start; margin: 10px 0;">
                        <span style="background: #667eea; color: white; border-radius: 50%; width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: bold; margin-right: 12px; flex-shrink: 0;">1</span>
                        <div>
                          <strong style="color: #333;">Partnership Review (24 hours)</strong><br>
                          <span style="color: #666; font-size: 14px;">Our team will review your application and business background</span>
                        </div>
                      </div>
                      <div style="display: flex; align-items: flex-start; margin: 10px 0;">
                        <span style="background: #667eea; color: white; border-radius: 50%; width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: bold; margin-right: 12px; flex-shrink: 0;">2</span>
                        <div>
                          <strong style="color: #333;">Strategy Consultation</strong><br>
                          <span style="color: #666; font-size: 14px;">45-minute deep dive into your revenue goals and market strategy</span>
                        </div>
                      </div>
                      <div style="display: flex; align-items: flex-start; margin: 10px 0;">
                        <span style="background: #667eea; color: white; border-radius: 50%; width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: bold; margin-right: 12px; flex-shrink: 0;">3</span>
                        <div>
                          <strong style="color: #333;">Custom Partnership Plan</strong><br>
                          <span style="color: #666; font-size: 14px;">Tailored white-label solution based on your ${consultationData.targetRevenue} revenue target</span>
                        </div>
                      </div>
                      <div style="display: flex; align-items: flex-start; margin: 10px 0;">
                        <span style="background: #28a745; color: white; border-radius: 50%; width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: bold; margin-right: 12px; flex-shrink: 0;">4</span>
                        <div>
                          <strong style="color: #333;">Launch Your Agency</strong><br>
                          <span style="color: #666; font-size: 14px;">Complete training, marketing materials, and technical setup</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Your Application Summary -->
                  <div style="background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 8px; padding: 20px; margin: 25px 0;">
                    <h3 style="color: #0369a1; margin: 0 0 15px 0;">📋 Your Application Summary</h3>
                    <div style="font-size: 14px;">
                      <p style="margin: 5px 0; color: #555;"><strong>Business:</strong> ${consultationData.businessName}</p>
                      <p style="margin: 5px 0; color: #555;"><strong>Type:</strong> ${consultationData.businessType}</p>
                      <p style="margin: 5px 0; color: #555;"><strong>Experience:</strong> ${consultationData.experience}</p>
                      <p style="margin: 5px 0; color: #555;"><strong>Revenue Target:</strong> ${consultationData.targetRevenue}</p>
                    </div>
                  </div>

                  <!-- Revenue Potential -->
                  <div style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); border-radius: 8px; padding: 20px; margin: 25px 0; color: white; text-align: center;">
                    <h3 style="color: white; margin: 0 0 10px 0;">💰 Your Partnership Potential</h3>
                    <p style="font-size: 18px; margin: 5px 0; opacity: 0.9;">Keep <strong>60%</strong> of all revenue you generate</p>
                    <p style="font-size: 24px; font-weight: bold; margin: 10px 0;">Up to $60,000/month potential with 100 clients</p>
                    <p style="font-size: 12px; margin: 5px 0; opacity: 0.8;">Based on $1,000 average monthly client value</p>
                  </div>

                  <!-- Contact Info -->
                  <div style="text-align: center; margin: 30px 0 20px 0;">
                    <p style="color: #666; margin: 10px 0;">Questions before our consultation?</p>
                    <p style="color: #667eea; font-weight: bold;">📧 partnerships@getgrunt.co</p>
                    <p style="color: #667eea; font-weight: bold;">📱 +1 (555) 123-4567</p>
                  </div>

                  <div style="text-align: center; margin: 30px 0;">
                    <p style="color: #999; font-size: 12px; margin: 0;">
                      This email was sent to ${consultationData.email} because you applied for our partnership program.<br>
                      © 2025 DentalSales AI by Grunt. All rights reserved.
                    </p>
                  </div>
                </div>
              </div>
            `,
          };

          // Email to admin
          const adminMsg = {
            to: 'nick@getgrunt.co',
            from: 'partnerships@getgrunt.co',
            subject: '🤝 New Partnership Application - AI Agency Program',
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #333;">🤝 New Partnership Application</h2>
                
                <h3 style="color: #28a745;">👤 Applicant Information</h3>
                <p><strong>Name:</strong> ${consultationData.name}</p>
                <p><strong>Email:</strong> ${consultationData.email}</p>
                <p><strong>Phone:</strong> ${consultationData.phone}</p>
                
                <h3 style="color: #28a745;">🏢 Business Details</h3>
                <p><strong>Business Name:</strong> ${consultationData.businessName}</p>
                <p><strong>Business Type:</strong> ${consultationData.businessType}</p>
                <p><strong>Experience Level:</strong> ${consultationData.experience}</p>
                <p><strong>Target Revenue:</strong> ${consultationData.targetRevenue}</p>
                
                <h3 style="color: #28a745;">📅 Consultation Request</h3>
                <p><strong>Preferred Date:</strong> ${consultationData.preferredDate}</p>
                <p><strong>Preferred Time:</strong> ${consultationData.preferredTime}</p>
                
                ${zoomMeeting?.join_url ? `
                  <h3 style="color: #0066cc;">🎥 Zoom Meeting Created</h3>
                  <p><strong>Join URL:</strong> <a href="${zoomMeeting.join_url}">${zoomMeeting.join_url}</a></p>
                  <p><strong>Meeting ID:</strong> ${zoomMeeting.id}</p>
                  <p><strong>Start URL:</strong> <a href="${zoomMeeting.start_url}">Start Meeting</a></p>
                ` : '<p style="color: #dc3545;"><em>Note: Zoom meeting creation failed - please schedule manually.</em></p>'}
                
                <hr style="margin: 30px 0;">
                <p style="color: #666; font-size: 12px;">Submitted: ${new Date().toLocaleString()}</p>
              </div>
            `,
          };

          await sgMail.send(welcomeMsg);
          await sgMail.send(adminMsg);
          
        } catch (emailError) {
          console.error('Failed to send reseller consultation emails:', emailError);
        }
      }
      
      res.json({ 
        success: true, 
        message: "Partnership application submitted successfully",
        data: {
          ...consultationData,
          zoomMeetingId: zoomMeeting?.id,
          zoomJoinUrl: zoomMeeting?.join_url
        }
      });
    } catch (error) {
      console.error('Error creating reseller consultation:', error);
      res.status(500).json({ 
        success: false, 
        message: "Failed to submit partnership application" 
      });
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
      
      // Send email notifications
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

          // Email to admin (nick@getgrunt.co)
          const adminMsg = {
            to: 'nick@getgrunt.co',
            from: 'notifications@getgrunt.co',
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

          // Email confirmation to client
          const clientMsg = {
            to: consultation.email,
            from: 'notifications@getgrunt.co',
            subject: 'Consultation Confirmed - Dental AI Agent Demo',
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #28a745;">✅ Your Consultation is Confirmed!</h2>
                
                <p>Hi ${consultation.name},</p>
                <p>Thank you for scheduling a consultation with us! We're excited to discuss how our AI agent can help grow your dental practice.</p>
                
                <h3 style="color: #333;">📅 Meeting Details</h3>
                <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
                  <p><strong>Date:</strong> ${consultation.preferredDate}</p>
                  <p><strong>Time:</strong> ${consultation.preferredTime}</p>
                  <p><strong>Duration:</strong> 30 minutes</p>
                  <p><strong>Focus Area:</strong> ${consultation.interest}</p>
                </div>
                
                ${zoomSection}
                
                <h3 style="color: #333;">📋 What to Expect</h3>
                <ul style="line-height: 1.6;">
                  <li>Demo of our WhatsApp AI agent in action</li>
                  <li>Discussion of your practice's specific needs</li>
                  <li>Customized strategy for patient engagement</li>
                  <li>Q&A session about implementation</li>
                </ul>
                
                <h3 style="color: #333;">📞 Questions?</h3>
                <p>If you need to reschedule or have any questions, please reply to this email or call us.</p>
                
                <hr style="margin: 30px 0;">
                <p style="color: #666; font-size: 12px;">
                  This confirmation was sent to ${consultation.email}<br>
                  Booked for: ${consultation.practiceName}
                </p>
              </div>
            `,
          };

          // Send both emails
          await Promise.all([
            sgMail.send(adminMsg),
            sgMail.send(clientMsg)
          ]);
        } catch (emailError) {
          console.error('Failed to send email notifications:', emailError);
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

  // Get pricing plans
  app.get("/api/pricing-plans", async (req, res) => {
    try {
      const plans = await storage.getPricingPlans();
      res.json(plans);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch pricing plans" });
    }
  });

  // Create pricing plan
  app.post("/api/pricing-plans", async (req, res) => {
    try {
      const validatedData = insertPricingPlanSchema.parse(req.body);
      const plan = await storage.createPricingPlan(validatedData);
      res.status(201).json(plan);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create pricing plan" });
      }
    }
  });

  // Stripe subscription setup with setup fee
  app.post("/api/create-payment-intent", async (req, res) => {
    try {
      const { amount, customer_info } = req.body;
      
      if (!amount || amount < 0.50) {
        return res.status(400).json({ 
          error: 'Invalid amount. Minimum amount is $0.50' 
        });
      }

      if (!customer_info?.email || !customer_info?.name) {
        return res.status(400).json({ 
          error: 'Customer name and email are required' 
        });
      }

      // Create or retrieve customer
      let customer;
      const existingCustomers = await stripe.customers.list({
        email: customer_info.email,
        limit: 1
      });

      if (existingCustomers.data.length > 0) {
        customer = existingCustomers.data[0];
      } else {
        customer = await stripe.customers.create({
          email: customer_info.email,
          name: customer_info.name,
          metadata: {
            business_name: customer_info.business_name || '',
            plan: customer_info.plan || '',
          }
        });
      }

      // Get the plan pricing from our stored plans for subscription
      const plans = await storage.getPricingPlans();
      const selectedPlan = plans.find(p => p.id === customer_info.plan || p.titleKey === customer_info.plan);
      
      if (!selectedPlan) {
        return res.status(400).json({ error: 'Invalid plan selected' });
      }

      let subscription = null;

      // Only create subscription for plans with defined pricing (not enterprise contact-for-pricing)
      if (selectedPlan.price && selectedPlan.contactForPricing === false) {
        const monthlyAmount = Math.round(parseFloat(selectedPlan.price) * 100); // Convert to cents

        // Create product and price for the subscription
        const product = await stripe.products.create({
          name: `WhatsApp AI Agent - ${selectedPlan.titleKey}`,
          description: `Monthly subscription for ${selectedPlan.titleKey} plan`,
        });

        const price = await stripe.prices.create({
          product: product.id,
          unit_amount: monthlyAmount,
          currency: 'usd',
          recurring: {
            interval: 'month',
          },
        });

        // Create subscription with 7-day trial (starts immediately)
        const trialEndDate = Math.floor(Date.now() / 1000) + (7 * 24 * 60 * 60); // 7 days from now
        
        subscription = await stripe.subscriptions.create({
          customer: customer.id,
          items: [{
            price: price.id,
          }],
          trial_end: trialEndDate,
          metadata: {
            plan: customer_info.plan,
            setup_fee_amount: amount.toString(),
          },
        });
      }

      // Create setup fee payment intent (charged today) - separate from subscription
      const setupPaymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Setup fee in cents
        currency: 'usd',
        customer: customer.id,
        metadata: {
          type: 'setup_fee',
          customer_name: customer_info.name,
          customer_email: customer_info.email,
          business_name: customer_info.business_name || '',
          plan: customer_info.plan || '',
          subscription_id: subscription?.id || '',
        },
        automatic_payment_methods: {
          enabled: true,
        },
      });

      res.json({ 
        clientSecret: setupPaymentIntent.client_secret,
        paymentIntentId: setupPaymentIntent.id,
        customerId: customer.id,
        subscriptionId: subscription?.id || null
      });
    } catch (error: any) {
      console.error('Stripe setup error:', error);
      res.status(500).json({ 
        error: 'Failed to create payment setup: ' + error.message 
      });
    }
  });

  // Confirm payment and save customer data
  app.post("/api/confirm-payment", async (req, res) => {
    try {
      const { paymentIntentId, customerData } = req.body;
      
      if (!paymentIntentId) {
        return res.status(400).json({ error: 'Payment intent ID is required' });
      }

      // Retrieve payment intent to get metadata
      const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
      
      const subscriptionId = paymentIntent.metadata.subscription_id;
      const planName = paymentIntent.metadata.plan;

      // Get subscription details
      let subscription = null;
      if (subscriptionId) {
        subscription = await stripe.subscriptions.retrieve(subscriptionId);
      }

      // Create lead with customer data and subscription info
      if (customerData) {
        try {
          const leadData = {
            name: customerData.firstName + ' ' + customerData.lastName,
            email: customerData.email,
            phone: customerData.phone,
            businessName: customerData.businessName,
            businessType: customerData.businessType,
            numberOfLocations: customerData.numberOfLocations,
            monthlyPatients: customerData.monthlyPatients,
            country: customerData.country,
            source: 'stripe_checkout',
            notes: subscription 
              ? `Setup fee: $${(paymentIntent.amount / 100).toFixed(2)}. Subscription ID: ${subscription.id}. Next billing: ${new Date((subscription.trial_end || 0) * 1000).toLocaleDateString()}.`
              : `Setup fee payment: $${(paymentIntent.amount / 100).toFixed(2)}. Plan: ${planName}.`
          };
          
          const validatedData = insertLeadSchema.parse(leadData);
          await storage.createLead(validatedData);
        } catch (leadError) {
          console.error('Error saving customer data:', leadError);
          // Don't fail the response if lead creation fails
        }
        
        // Detect if customer is from real estate based on business type or name
        const isRealEstate = customerData.businessType?.includes('real-estate') || 
                             customerData.businessType?.includes('agent') ||
                             customerData.businessType?.includes('brokerage') ||
                             customerData.businessType?.includes('property') ||
                             customerData.businessName?.toLowerCase().includes('real estate') ||
                             customerData.businessName?.toLowerCase().includes('realty') ||
                             customerData.businessName?.toLowerCase().includes('properties');

        // Send confirmation email with next steps
        if (process.env.SENDGRID_API_KEY) {
          try {
            const emailContent = {
              to: customerData.email,
              from: 'Grunt AI <team@getgrunt.co>', // Grunt AI sender
              subject: isRealEstate ? 'Real Estate AI Agent - Getting Started' : 'Sales AI Agent - Getting Started',
              html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8fafc;">
                  <div style="background: white; padding: 30px; border-radius: 15px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                    
                    <div style="text-align: center; margin-bottom: 30px;">
                      <h1 style="color: #2563eb; margin: 0; font-size: 28px;">🎉 Welcome to ${isRealEstate ? 'SalesAgent AI' : 'Grunt AI'}! 🎉</h1>
                      <div style="width: 60px; height: 4px; background: linear-gradient(90deg, #667eea, #764ba2); margin: 15px auto; border-radius: 2px;"></div>
                    </div>
                    
                    <p style="font-size: 16px; color: #374151; margin-bottom: 25px;">Hello ${customerData.firstName}! 👋</p>
                    
                    <div style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 25px; border-radius: 12px; margin: 25px 0; text-align: center;">
                      <h2 style="margin: 0 0 10px 0; color: white;">✅ Payment Confirmed!</h2>
                      <p style="margin: 0; font-size: 16px; opacity: 0.9;">Your ${isRealEstate ? 'Real Estate AI Agent' : 'Sales AI Agent'} setup is now in progress</p>
                    </div>
                    
                    <h3 style="color: #1f2937; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px; margin-top: 35px;">🚀 What Happens Next:</h3>
                    
                    <div style="margin: 25px 0;">
                      <div style="display: flex; align-items: flex-start; margin-bottom: 20px; padding: 15px; background-color: #f0f9ff; border-radius: 8px; border-left: 4px solid #3b82f6;">
                        <span style="font-size: 20px; margin-right: 12px;">📞</span>
                        <div>
                          <strong style="color: #1f2937;">Personal Setup Call</strong>
                          <p style="margin: 5px 0 0 0; color: #6b7280;">Our team will contact you within the next few hours to guide you through the setup process for your ${isRealEstate ? 'real estate business' : 'practice'}.</p>
                        </div>
                      </div>
                      
                      <div style="display: flex; align-items: flex-start; margin-bottom: 20px; padding: 15px; background-color: #f0fdf4; border-radius: 8px; border-left: 4px solid #10b981;">
                        <span style="font-size: 20px; margin-right: 12px;">📊</span>
                        <div>
                          <strong style="color: #1f2937;">Dashboard Access</strong>
                          <p style="margin: 5px 0 0 0; color: #6b7280;">You'll receive login credentials in a separate email shortly.</p>
                        </div>
                      </div>
                    </div>
                    
                    <h3 style="color: #1f2937; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px; margin-top: 35px;">📋 Please Have Ready:</h3>
                    
                    <div style="background-color: #fffbeb; border: 1px solid #fbbf24; border-radius: 8px; padding: 20px; margin: 20px 0;">
                      <div style="display: flex; align-items: center; margin-bottom: 15px;">
                        <span style="font-size: 20px; margin-right: 10px;">💡</span>
                        <strong style="color: #92400e;">Quick Preparation Checklist:</strong>
                      </div>
                      
                      <ul style="margin: 10px 0; padding-left: 30px; color: #92400e;">
                        <li style="margin-bottom: 8px;"><strong>📱 Phone Number:</strong> The number for your messaging platform</li>
                        <li style="margin-bottom: 8px;"><strong>🔗 Current Systems:</strong> Any tools you'd like to integrate:
                          <ul style="margin-top: 5px; padding-left: 20px;">
                            ${isRealEstate ? `
                            <li>CRM systems (Salesforce, HubSpot, etc.)</li>
                            <li>MLS platforms</li>
                            <li>Property listing websites</li>
                            <li>Lead generation tools</li>
                            ` : `
                            <li>Patient management systems</li>
                            <li>Appointment booking platforms</li>
                            <li>Customer service portals</li>
                            <li>Other communication tools</li>
                            `}
                          </ul>
                        </li>
                      </ul>
                    </div>
                    
                    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 10px; margin: 30px 0; text-align: center;">
                      <p style="margin: 0; font-size: 16px;">
                        <strong>📞 We'll call you at: ${customerData.phone}</strong><br>
                        <span style="opacity: 0.9; font-size: 14px;">Make sure to answer - we're excited to get you started! 🎯</span>
                      </p>
                    </div>
                    
                    ${subscription ? `
                    <div style="background-color: #f8fafc; border: 1px solid #d1d5db; border-radius: 8px; padding: 20px; margin: 25px 0;">
                      <h3 style="color: #374151; margin-top: 0; display: flex; align-items: center;">
                        <span style="margin-right: 8px;">💳</span> Subscription Details:
                      </h3>
                      <div style="display: grid; gap: 10px;">
                        <p style="margin: 0; color: #6b7280;"><strong>Setup Fee:</strong> $${(paymentIntent.amount / 100).toFixed(2)} ✅ <em>(charged today)</em></p>
                        <p style="margin: 0; color: #6b7280;"><strong>Monthly Billing Starts:</strong> ${new Date((subscription.trial_end || 0) * 1000).toLocaleDateString()} 📅</p>
                        <p style="margin: 0; color: #6b7280; font-size: 14px;"><strong>Subscription ID:</strong> ${subscription.id}</p>
                      </div>
                    </div>
                    ` : `
                    <div style="background-color: #f8fafc; border: 1px solid #d1d5db; border-radius: 8px; padding: 20px; margin: 25px 0;">
                      <h3 style="color: #374151; margin-top: 0; display: flex; align-items: center;">
                        <span style="margin-right: 8px;">💳</span> Payment Details:
                      </h3>
                      <div style="display: grid; gap: 10px;">
                        <p style="margin: 0; color: #6b7280;"><strong>Setup Fee:</strong> $${(paymentIntent.amount / 100).toFixed(2)} ✅ <em>(charged today)</em></p>
                        <p style="margin: 0; color: #6b7280;"><strong>Plan:</strong> ${planName}</p>
                      </div>
                    </div>
                    `}
                    
                    <div style="border-top: 2px solid #e5e7eb; padding-top: 25px; margin-top: 35px; text-align: center;">
                      <p style="color: #6b7280; margin-bottom: 15px;">Questions before we call? We're here to help! 💬</p>
                      <p style="margin: 0;">
                        <strong style="color: #374151;">The ${isRealEstate ? 'SalesAgent AI' : 'Sales AI Agent'} Team</strong> 🤖<br>
                        <span style="color: #9ca3af; font-size: 14px;">${isRealEstate ? 'Helping you close more deals' : 'Making every conversation count'}</span>
                      </p>
                    </div>
                    
                  </div>
                </div>
              `
            };
            
            await sgMail.send(emailContent);
            console.log('Confirmation email sent to:', customerData.email);

            // Send admin notification email
            const adminEmailContent = {
              to: 'nick@getgrunt.co',
              from: 'team@getgrunt.co',
              subject: `🎉 New ${isRealEstate ? 'Real Estate' : 'Dental'} Order - ${customerData.firstName} ${customerData.lastName}`,
              html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8fafc;">
                  <div style="background: white; padding: 30px; border-radius: 15px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                    
                    <div style="text-align: center; margin-bottom: 30px;">
                      <h1 style="color: #10b981; margin: 0; font-size: 28px;">🎉 New ${isRealEstate ? 'Real Estate' : 'Dental'} Customer!</h1>
                      <div style="width: 60px; height: 4px; background: linear-gradient(90deg, #10b981, #059669); margin: 15px auto; border-radius: 2px;"></div>
                    </div>
                    
                    <div style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); color: white; padding: 25px; border-radius: 12px; margin: 25px 0;">
                      <h2 style="margin: 0 0 15px 0; color: white;">💰 Payment Details</h2>
                      <div style="display: grid; gap: 10px; font-size: 16px;">
                        <div><strong>Amount:</strong> $${((paymentIntent.amount || 0) / 100).toFixed(2)} (Setup Fee)</div>
                        <div><strong>Plan:</strong> ${planName || 'Not specified'}</div>
                        ${subscription ? `
                        <div><strong>Subscription ID:</strong> ${subscription.id}</div>
                        <div><strong>Next Billing:</strong> ${new Date((subscription.trial_end || 0) * 1000).toLocaleDateString()}</div>
                        ` : ''}
                      </div>
                    </div>
                    
                    <div style="background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 8px; padding: 20px; margin: 25px 0;">
                      <h3 style="color: #0369a1; margin: 0 0 15px 0;">👤 Customer Information</h3>
                      <div style="display: grid; gap: 8px; font-size: 14px;">
                        <div><strong>Name:</strong> ${customerData.firstName} ${customerData.lastName}</div>
                        <div><strong>Email:</strong> <a href="mailto:${customerData.email}" style="color: #0066cc;">${customerData.email}</a></div>
                        <div><strong>Phone:</strong> <a href="tel:${customerData.phone}" style="color: #0066cc;">${customerData.phone}</a></div>
                        <div><strong>Business:</strong> ${customerData.businessName}</div>
                        <div><strong>Type:</strong> ${customerData.businessType}</div>
                        <div><strong>Locations:</strong> ${customerData.numberOfLocations || 'Not specified'}</div>
                        <div><strong>${isRealEstate ? 'Monthly Leads' : 'Monthly Patients'}:</strong> ${customerData.monthlyPatients || 'Not specified'}</div>
                        <div><strong>Country:</strong> ${customerData.country}</div>
                      </div>
                    </div>
                    
                    <div style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: white; padding: 20px; border-radius: 10px; margin: 30px 0; text-align: center;">
                      <h3 style="margin: 0 0 10px 0; color: white;">🚨 Action Required</h3>
                      <p style="margin: 0; font-size: 16px;">
                        <strong>Call ${customerData.firstName} at ${customerData.phone}</strong><br>
                        <span style="opacity: 0.9; font-size: 14px;">Setup call needed within the next few hours!</span>
                      </p>
                    </div>
                    
                    <div style="text-align: center; margin: 30px 0;">
                      <p style="color: #666; margin-bottom: 15px;">Quick Actions:</p>
                      <div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
                        <a href="mailto:${customerData.email}" style="background: #3b82f6; color: white; padding: 8px 16px; text-decoration: none; border-radius: 6px; font-size: 14px;">📧 Send Email</a>
                        <a href="tel:${customerData.phone}" style="background: #10b981; color: white; padding: 8px 16px; text-decoration: none; border-radius: 6px; font-size: 14px;">📞 Call Now</a>
                      </div>
                    </div>
                    
                    <div style="border-top: 2px solid #e5e7eb; padding-top: 20px; margin-top: 30px; text-align: center;">
                      <p style="color: #6b7280; margin: 0; font-size: 12px;">
                        Order received: ${new Date().toLocaleString()}<br>
                        ${isRealEstate ? 'SalesAgent AI' : 'Grunt AI'} Admin Notification
                      </p>
                    </div>
                    
                  </div>
                </div>
              `
            };
            
            await sgMail.send(adminEmailContent);
            console.log('Admin notification email sent for customer:', customerData.email);

          } catch (emailError) {
            console.error('Error sending confirmation email:', emailError);
            // Don't fail the response if email sending fails
          }
        }
      }

      res.json({ 
        success: true,
        paymentIntent: {
          id: paymentIntent.id,
          amount: paymentIntent.amount,
          currency: paymentIntent.currency,
          status: paymentIntent.status
        },
        subscription: subscription ? {
          id: subscription.id,
          status: subscription.status,
          trial_end: subscription.trial_end,
          next_payment_date: subscription.trial_end ? new Date(subscription.trial_end * 1000).toISOString() : null
        } : null
      });
    } catch (error: any) {
      console.error('Payment confirmation error:', error);
      res.status(500).json({ 
        error: 'Failed to confirm payment: ' + error.message 
      });
    }
  });

  // Test email endpoint
  app.post("/api/test-email", async (req, res) => {
    try {
      const { to, customerData, paymentAmount, subscription, planName } = req.body;
      
      if (!process.env.SENDGRID_API_KEY) {
        return res.status(500).json({ error: 'SendGrid not configured' });
      }

      const emailContent = {
        to: to,
        from: 'Grunt AI <team@getgrunt.co>', // Grunt AI sender
        subject: 'Test Email - Please Check Inbox',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8fafc;">
            <div style="color: red; font-weight: bold; padding: 15px; border: 3px solid red; margin-bottom: 20px; background: #ffebee; border-radius: 8px; text-align: center;">
              ⚠️ THIS IS A TEST EMAIL ⚠️
            </div>
            
            <div style="background: white; padding: 30px; border-radius: 15px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
              
              <div style="text-align: center; margin-bottom: 30px;">
                <h1 style="color: #2563eb; margin: 0; font-size: 28px;">🎉 Welcome to Grunt AI! 🎉</h1>
                <div style="width: 60px; height: 4px; background: linear-gradient(90deg, #667eea, #764ba2); margin: 15px auto; border-radius: 2px;"></div>
              </div>
              
              <p style="font-size: 16px; color: #374151; margin-bottom: 25px;">Hello ${customerData.firstName}! 👋</p>
              
              <div style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 25px; border-radius: 12px; margin: 25px 0; text-align: center;">
                <h2 style="margin: 0 0 10px 0; color: white;">✅ Payment Confirmed!</h2>
                <p style="margin: 0; font-size: 16px; opacity: 0.9;">Your Sales AI Agent setup is now in progress</p>
              </div>
              
              <h3 style="color: #1f2937; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px; margin-top: 35px;">🚀 What Happens Next:</h3>
              
              <div style="margin: 25px 0;">
                <div style="display: flex; align-items: flex-start; margin-bottom: 20px; padding: 15px; background-color: #f0f9ff; border-radius: 8px; border-left: 4px solid #3b82f6;">
                  <span style="font-size: 20px; margin-right: 12px;">📞</span>
                  <div>
                    <strong style="color: #1f2937;">Personal Setup Call</strong>
                    <p style="margin: 5px 0 0 0; color: #6b7280;">Our team will contact you within the next few hours to guide you through the setup process.</p>
                  </div>
                </div>
                
                <div style="display: flex; align-items: flex-start; margin-bottom: 20px; padding: 15px; background-color: #f0fdf4; border-radius: 8px; border-left: 4px solid #10b981;">
                  <span style="font-size: 20px; margin-right: 12px;">📊</span>
                  <div>
                    <strong style="color: #1f2937;">Dashboard Access</strong>
                    <p style="margin: 5px 0 0 0; color: #6b7280;">You'll receive login credentials in a separate email shortly.</p>
                  </div>
                </div>
              </div>
              
              <h3 style="color: #1f2937; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px; margin-top: 35px;">📋 Please Have Ready:</h3>
              
              <div style="background-color: #fffbeb; border: 1px solid #fbbf24; border-radius: 8px; padding: 20px; margin: 20px 0;">
                <div style="display: flex; align-items: center; margin-bottom: 15px;">
                  <span style="font-size: 20px; margin-right: 10px;">💡</span>
                  <strong style="color: #92400e;">Quick Preparation Checklist:</strong>
                </div>
                
                <ul style="margin: 10px 0; padding-left: 30px; color: #92400e;">
                  <li style="margin-bottom: 8px;"><strong>📱 Phone Number:</strong> The number for your messaging platform</li>
                  <li style="margin-bottom: 8px;"><strong>🔗 Current Systems:</strong> Any tools you'd like to integrate:
                    <ul style="margin-top: 5px; padding-left: 20px;">
                      <li>Customer service portals</li>
                      <li>Business management systems</li>
                      <li>Other communication tools</li>
                    </ul>
                  </li>
                </ul>
              </div>
              
              <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 10px; margin: 30px 0; text-align: center;">
                <p style="margin: 0; font-size: 16px;">
                  <strong>📞 We'll call you at: ${customerData.phone}</strong><br>
                  <span style="opacity: 0.9; font-size: 14px;">Make sure to answer - we're excited to get you started! 🎯</span>
                </p>
              </div>
              
              ${subscription ? `
              <div style="background-color: #f8fafc; border: 1px solid #d1d5db; border-radius: 8px; padding: 20px; margin: 25px 0;">
                <h3 style="color: #374151; margin-top: 0; display: flex; align-items: center;">
                  <span style="margin-right: 8px;">💳</span> Subscription Details:
                </h3>
                <div style="display: grid; gap: 10px;">
                  <p style="margin: 0; color: #6b7280;"><strong>Setup Fee:</strong> $${(paymentAmount / 100).toFixed(2)} ✅ <em>(charged today)</em></p>
                  <p style="margin: 0; color: #6b7280;"><strong>Monthly Billing Starts:</strong> ${new Date((subscription.trial_end || 0) * 1000).toLocaleDateString()} 📅</p>
                  <p style="margin: 0; color: #6b7280; font-size: 14px;"><strong>Subscription ID:</strong> ${subscription.id}</p>
                </div>
              </div>
              ` : `
              <div style="background-color: #f8fafc; border: 1px solid #d1d5db; border-radius: 8px; padding: 20px; margin: 25px 0;">
                <h3 style="color: #374151; margin-top: 0; display: flex; align-items: center;">
                  <span style="margin-right: 8px;">💳</span> Payment Details:
                </h3>
                <div style="display: grid; gap: 10px;">
                  <p style="margin: 0; color: #6b7280;"><strong>Setup Fee:</strong> $${(paymentAmount / 100).toFixed(2)} ✅ <em>(charged today)</em></p>
                  <p style="margin: 0; color: #6b7280;"><strong>Plan:</strong> ${planName}</p>
                </div>
              </div>
              `}
              
              <div style="border-top: 2px solid #e5e7eb; padding-top: 25px; margin-top: 35px; text-align: center;">
                <p style="color: #6b7280; margin-bottom: 15px;">Questions before we call? We're here to help! 💬</p>
                <p style="margin: 0;">
                  <strong style="color: #374151;">The Sales AI Agent Team</strong> 🤖<br>
                  <span style="color: #9ca3af; font-size: 14px;">Making every conversation count</span>
                </p>
              </div>
              
            </div>
          </div>
        `
      };
      
      const result = await sgMail.send(emailContent);
      console.log('Test email sent to:', to);
      console.log('SendGrid response:', result[0].statusCode, result[0].headers);
      
      res.json({ success: true, message: 'Test email sent successfully' });
    } catch (error: any) {
      console.error('Error sending test email:', error);
      
      // Provide more specific error information
      let errorMessage = 'Failed to send test email: ';
      if (error.code === 403) {
        errorMessage += 'SendGrid API key lacks permission or sender email not verified. Please verify your sender domain in SendGrid dashboard.';
      } else {
        errorMessage += error.message;
      }
      
      res.status(500).json({ 
        error: errorMessage,
        details: error.response?.body || 'No additional details available'
      });
    }
  });

  // Founders welcome email endpoint
  app.post("/api/founders-welcome-email", async (req, res) => {
    try {
      const { to, customerData } = req.body;
      
      if (!process.env.SENDGRID_API_KEY) {
        return res.status(500).json({ error: 'SendGrid not configured' });
      }

      // Detect if customer is from real estate
      const isRealEstate = customerData.businessType?.includes('real-estate') || 
                           customerData.businessType?.includes('agent') ||
                           customerData.businessType?.includes('brokerage') ||
                           customerData.businessType?.includes('property') ||
                           customerData.businessName?.toLowerCase().includes('real estate') ||
                           customerData.businessName?.toLowerCase().includes('realty') ||
                           customerData.businessName?.toLowerCase().includes('properties');

      const emailContent = {
        to: to,
        from: 'Grunt AI Team <team@getgrunt.co>',
        subject: `🚀 Welcome to the Future of ${isRealEstate ? 'Real Estate' : 'Sales'} AI!`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h1 style="color: #2563eb; text-align: center;">🎉 Welcome to the Future, ${customerData.firstName}! 🎉</h1>
            
            <p>Hey ${customerData.firstName}! 👋</p>
            
            <p>This is <strong>Nick from the ${isRealEstate ? 'SalesAgent AI' : 'Grunt AI'} founding team</strong>, and I wanted to personally welcome you! 🌟</p>
            
            <p>You just made an <em>incredible</em> decision by choosing our ${isRealEstate ? 'Real Estate AI Agent' : 'Sales AI Agent'}. Here's what makes us different:</p>
            
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 10px; margin: 20px 0;">
              <h3 style="margin-top: 0; color: white;">🔥 Why Our ${isRealEstate ? 'Real Estate Clients' : 'Customers'} Love Us:</h3>
              <ul style="margin: 0; padding-left: 20px;">
                ${isRealEstate ? `
                <li>🏠 <strong>Property-focused conversations</strong> - Expert real estate communication</li>
                <li>📈 <strong>Higher viewing rates</strong> - Convert inquiries to appointments</li>
                <li>⚡ <strong>24/7 lead capture</strong> - Never miss a potential buyer/seller</li>
                <li>🎯 <strong>Real estate expertise</strong> - We understand property markets</li>
                ` : `
                <li>💬 <strong>Real conversations</strong> - Not robotic responses</li>
                <li>📈 <strong>3x higher conversion rates</strong> than traditional methods</li>
                <li>⚡ <strong>24/7 availability</strong> - Never miss a lead again</li>
                <li>🎯 <strong>Industry expertise</strong> - We understand your business</li>
                `}
              </ul>
            </div>
            
            <p>🏆 <strong>Fun fact:</strong> Our AI agents have already helped ${isRealEstate ? 'real estate professionals close over <strong>5,000+ property deals' : 'businesses close over <strong>10,000+ deals'}</strong> this year alone!</p>
            
            <h3 style="color: #059669;">🚀 What's Next for You:</h3>
            <ol>
              <li>📞 <strong>Setup Call:</strong> Our team will reach out within hours (as promised!)</li>
              <li>🛠️ <strong>Custom Configuration:</strong> We'll tailor everything to your business</li>
              <li>📊 <strong>Dashboard Access:</strong> You'll get login details soon</li>
              <li>🎓 <strong>Training & Support:</strong> We'll make sure you're 100% confident</li>
            </ol>
            
            <div style="background-color: #f0f9ff; border-left: 4px solid #3b82f6; padding: 15px; margin: 20px 0;">
              <p style="margin: 0;"><strong>💡 Pro Tip:</strong> Start thinking about your <em>most common customer questions</em>. We'll help you create perfect responses that convert inquiries into sales! 📅</p>
            </div>
            
            <p>Have any questions before our setup call? Just reply to this email - I read every single one! 📧</p>
            
            <p style="margin-top: 30px;">Excited to help you transform your business! 🚀</p>
            
            <p><strong>Nick</strong> 🙋‍♂️<br>
            <em>Co-Founder, ${isRealEstate ? 'SalesAgent AI' : 'Grunt AI'}</em><br>
            <span style="color: #6b7280;">P.S. Feel free to connect with me on <a href="https://www.linkedin.com/in/amnike" style="color: #0066cc; text-decoration: none;">LinkedIn</a> - I love hearing directly from our ${isRealEstate ? 'real estate partners' : 'customers'}! 🤝</span></p>
            
            <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
              <p style="color: #6b7280; font-size: 14px;">
                🌟 ${isRealEstate ? 'SalesAgent AI - Helping real estate professionals win more commission' : 'Grunt AI - Revolutionizing business communication, one conversation at a time'} 🌟
              </p>
            </div>
          </div>
        `
      };
      
      await sgMail.send(emailContent);
      console.log('Founders welcome email sent to:', to);
      
      res.json({ success: true, message: 'Founders welcome email sent successfully' });
    } catch (error: any) {
      console.error('Error sending founders welcome email:', error);
      
      let errorMessage = 'Failed to send founders welcome email: ';
      if (error.code === 403) {
        errorMessage += 'SendGrid API key lacks permission or sender email not verified.';
      } else {
        errorMessage += error.message;
      }
      
      res.status(500).json({ 
        error: errorMessage,
        details: error.response?.body || 'No additional details available'
      });
    }
  });

  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, phone, company, message } = req.body;
      
      if (!name || !email || !phone || !company || !message) {
        return res.status(400).json({ 
          success: false, 
          message: "All fields are required" 
        });
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ 
          success: false, 
          message: "Invalid email format" 
        });
      }

      // Phone validation - North American format
      const cleanPhone = phone.replace(/[\s\-\(\)\.]/g, '');
      const phoneRegex = /^(\+?1)?[2-9]\d{2}[2-9]\d{2}\d{4}$/;
      if (!phoneRegex.test(cleanPhone)) {
        return res.status(400).json({ 
          success: false, 
          message: "Invalid phone number format" 
        });
      }

      // Send emails if SendGrid is configured
      if (process.env.SENDGRID_API_KEY) {
        try {
          // Email to admin
          const adminMsg = {
            to: 'nick@getgrunt.co',
            from: 'contact@getgrunt.co',
            subject: '📧 New Contact Form Submission',
            html: `
              <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 8px 8px 0 0;">
                  <h1 style="color: white; margin: 0; font-size: 24px;">📧 New Contact Form Submission</h1>
                </div>
                
                <div style="background: white; padding: 20px; border-radius: 0 0 8px 8px; border: 1px solid #e5e7eb;">
                  <h2 style="color: #333; margin: 0 0 20px 0;">Contact Details</h2>
                  <p><strong>Name:</strong> ${name}</p>
                  <p><strong>Email:</strong> ${email}</p>
                  <p><strong>Phone:</strong> ${phone}</p>
                  <p><strong>Company:</strong> ${company}</p>
                  
                  <h3 style="color: #333; margin: 20px 0 10px 0;">Message</h3>
                  <div style="background: #f9fafb; padding: 15px; border-radius: 6px; border: 1px solid #e5e7eb;">
                    <p style="margin: 0; white-space: pre-wrap;">${message}</p>
                  </div>
                  
                  <p style="color: #666; font-size: 12px; margin: 20px 0 0 0;">
                    Submitted: ${new Date().toISOString()}
                  </p>
                </div>
              </div>
            `,
          };

          // Confirmation email to user
          const userMsg = {
            to: email,
            from: 'contact@getgrunt.co',
            subject: 'Thank you for contacting us - We\'ll be in touch soon!',
            html: `
              <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 8px 8px 0 0;">
                  <h1 style="color: white; margin: 0; font-size: 24px;">Thank you for contacting us!</h1>
                </div>
                
                <div style="background: white; padding: 20px; border-radius: 0 0 8px 8px; border: 1px solid #e5e7eb;">
                  <p>Hi ${name},</p>
                  
                  <p>Thank you for reaching out to us! We've received your message and our team will review it promptly.</p>
                  
                  <div style="background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 6px; padding: 15px; margin: 20px 0;">
                    <h3 style="color: #0369a1; margin: 0 0 10px 0;">What happens next?</h3>
                    <ul style="margin: 0; padding-left: 20px; color: #374151;">
                      <li>Our team will review your inquiry within 24 hours</li>
                      <li>We'll respond with relevant information based on your needs</li>
                      <li>If needed, we'll schedule a call to discuss your requirements</li>
                    </ul>
                  </div>
                  
                  <p>In the meantime, feel free to explore our demo or check out our pricing plans on our website.</p>
                  
                  <p>Best regards,<br>
                  The DentalSales AI Team</p>
                  
                  <hr style="margin: 20px 0; border: none; border-top: 1px solid #e5e7eb;">
                  <p style="color: #666; font-size: 12px; margin: 0;">
                    Questions? Reply to this email or contact us at contact@getgrunt.co<br>
                    © 2025 DentalSales AI by Grunt. All rights reserved.
                  </p>
                </div>
              </div>
            `,
          };

          await sgMail.send(adminMsg);
          await sgMail.send(userMsg);
          
        } catch (emailError) {
          console.error('Failed to send contact form emails:', emailError);
          // Continue anyway - don't fail the request due to email issues
        }
      }
      
      res.json({ 
        success: true, 
        message: "Message sent successfully! We'll get back to you within 24 hours." 
      });
      
    } catch (error) {
      console.error('Error processing contact form:', error);
      res.status(500).json({ 
        success: false, 
        message: "Failed to send message. Please try again." 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
