import type { Express } from "express";
import { createServer, type Server } from "http";
import Stripe from "stripe";
import { registerOgMiddleware } from "./og-meta";
import { demoScenarios, leads, users, pricingPlans, insertLeadSchema, insertDemoScenarioSchema, insertJobApplicationSchema, type DemoScenario, type Lead } from "@shared/schema";
import { z } from "zod";
import { db } from "./db";
import { storage } from "./storage";
import { eq } from "drizzle-orm";
import sgMail from '@sendgrid/mail';
import { sendContactEmail } from './contact';
import { FacebookConversionAPI } from './facebook-api';

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}

if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-07-30.basil",
});

// Initialize Facebook Conversion API if credentials are available
let facebookAPI: FacebookConversionAPI | null = null;
if (process.env.FACEBOOK_ACCESS_TOKEN && process.env.FACEBOOK_PIXEL_ID) {
  facebookAPI = new FacebookConversionAPI(
    process.env.FACEBOOK_ACCESS_TOKEN,
    process.env.FACEBOOK_PIXEL_ID
  );
}

export async function registerRoutes(app: Express): Promise<Server> {
  registerOgMiddleware(app);

  // Get demo scenarios (inbound only - outbound uses live API)
  app.get("/api/demo-scenarios", async (req, res) => {
    try {
      const scenarios = await storage.getDemoScenarios();
      // Filter to only return inbound scenarios
      const inboundScenarios = scenarios.filter(s => s.type === 'inbound');
      res.json(inboundScenarios);
    } catch (error) {
      console.error("Error fetching demo scenarios:", error);
      res.status(500).json({ error: "Failed to fetch demo scenarios" });
    }
  });

  // Create new demo scenario
  app.post("/api/demo-scenarios", async (req, res) => {
    try {
      const validatedData = insertDemoScenarioSchema.parse(req.body);
      const scenario = await storage.createDemoScenario(validatedData);
      res.json(scenario);
    } catch (error) {
      console.error("Error creating demo scenario:", error);
      res.status(500).json({ error: "Failed to create demo scenario" });
    }
  });

  // Create new lead
  app.post("/api/leads", async (req, res) => {
    try {
      const validatedData = insertLeadSchema.parse(req.body);
      const lead = await storage.createLead(validatedData);
      
      // Track lead with Facebook Conversion API
      if (facebookAPI) {
        const clientIp = req.ip || req.connection.remoteAddress;
        const userAgent = req.get('User-Agent');
        const eventSourceUrl = req.get('Referer');
        
        await facebookAPI.trackLead({
          email: lead.email || undefined,
          phone: lead.phone || undefined,
          clientIp,
          userAgent,
          eventSourceUrl
        });
      }
      
      res.json(lead);
    } catch (error) {
      console.error("Error creating lead:", error);
      res.status(500).json({ error: "Failed to create lead" });
    }
  });

  // Get all leads
  app.get("/api/leads", async (req, res) => {
    try {
      const allLeads = await storage.getLeads();
      res.json(allLeads);
    } catch (error) {
      console.error("Error fetching leads:", error);
      res.status(500).json({ error: "Failed to fetch leads" });
    }
  });

  // Proxy for external API calls (outbound demo)
  app.post("/api/demo/trigger-scenario", async (req, res) => {
    try {
      const { patientName, patientPhone, scenario } = req.body;
      
      if (!patientName || !patientPhone || !scenario) {
        return res.status(400).json({ error: 'Missing required fields' });
      }
      
      const response = await fetch('https://app.getgrunt.co/api/demo/trigger-scenario', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          patientName,
          patientPhone, 
          scenario
        })
      });

      if (!response.ok) {
        throw new Error(`External API error: ${response.status}`);
      }

      const result = await response.json();

      // Track demo request as lead with Facebook Conversion API
      if (facebookAPI) {
        try {
          const clientIp = req.ip || req.connection.remoteAddress;
          const userAgent = req.get('User-Agent');
          const eventSourceUrl = req.get('Referer');
          
          await facebookAPI.trackLead({
            phone: patientPhone,
            clientIp,
            userAgent,
            eventSourceUrl,
            value: 50 // Demo requests are valuable leads
          });
        } catch (trackingError) {
          console.error('Facebook tracking error (non-critical):', trackingError);
        }
      }

      res.json(result);
    } catch (error) {
      console.error('Error calling external API:', error);
      res.status(500).json({ error: 'Failed to trigger scenario' });
    }
  });

  // Consultation booking endpoint
  app.post("/api/consultations", async (req, res) => {
    try {
      const { name, email, phone, practiceName, interest, preferredDate, preferredTime } = req.body;
      
      if (!name || !email || !phone) {
        return res.status(400).json({ 
          success: false, 
          message: "Name, email and phone are required" 
        });
      }

      // Track consultation booking as high-value lead with Facebook Conversion API
      if (facebookAPI) {
        try {
          const clientIp = req.ip || req.connection.remoteAddress;
          const userAgent = req.get('User-Agent');
          const eventSourceUrl = req.get('Referer');
          
          await facebookAPI.trackLead({
            email,
            phone,
            clientIp,
            userAgent,
            eventSourceUrl,
            value: 200 // Consultation bookings are high-value leads
          });
        } catch (trackingError) {
          console.error('Facebook tracking error (non-critical):', trackingError);
        }
      }

      // Here you could save to database if needed
      // const consultation = await storage.createConsultation(req.body);
      
      res.json({ 
        success: true, 
        message: "Consultation request submitted successfully!" 
      });
    } catch (error) {
      console.error("Error processing consultation:", error);
      res.status(500).json({ 
        success: false, 
        message: "Failed to submit consultation request. Please try again." 
      });
    }
  });

  // Reseller consultation booking endpoint  
  app.post("/api/reseller-consultations", async (req, res) => {
    try {
      const { name, email, phone, businessName, businessType, experience, targetRevenue, preferredDate, preferredTime } = req.body;
      
      if (!name || !email || !phone) {
        return res.status(400).json({ 
          success: false, 
          message: "Name, email and phone are required" 
        });
      }

      // Track reseller consultation booking as very high-value lead with Facebook Conversion API
      if (facebookAPI) {
        try {
          const clientIp = req.ip || req.connection.remoteAddress;
          const userAgent = req.get('User-Agent');
          const eventSourceUrl = req.get('Referer');
          
          await facebookAPI.trackLead({
            email,
            phone,
            clientIp,
            userAgent,
            eventSourceUrl,
            value: 500 // Reseller partnerships are very high-value leads
          });
        } catch (trackingError) {
          console.error('Facebook tracking error (non-critical):', trackingError);
        }
      }

      // Here you could save to database if needed
      // const resellerConsultation = await storage.createResellerConsultation(req.body);
      
      res.json({ 
        success: true, 
        message: "Reseller consultation request submitted successfully!" 
      });
    } catch (error) {
      console.error("Error processing reseller consultation:", error);
      res.status(500).json({ 
        success: false, 
        message: "Failed to submit reseller consultation request. Please try again." 
      });
    }
  });

  // Stripe payment setup with subscription
  app.post("/api/create-payment-setup", async (req, res) => {
    try {
      const { customer_info } = req.body;
      
      if (!customer_info || !customer_info.email) {
        return res.status(400).json({ error: 'Customer information is required' });
      }

      // Create customer
      const customer = await stripe.customers.create({
        email: customer_info.email,
        name: customer_info.name,
        metadata: {
          business_name: customer_info.business_name || '',
          plan: customer_info.plan || '',
          phone: customer_info.phone || '',
        }
      });

      // Fetch plan details from database using plan_id
      let planDetails = null;
      if (customer_info.plan_id) {
        try {
          const [plan] = await db.select().from(pricingPlans).where(eq(pricingPlans.id, customer_info.plan_id));
          planDetails = plan;
        } catch (error) {
          console.error('Error fetching plan details:', error);
        }
      }
      
      // Use plan title from database or fallback to provided title
      const planTitle = planDetails?.titleKey || customer_info.plan_title || 'Professional';
      
      // Determine if real estate or dental based on plan variant from database
      const isRealEstate = planDetails?.variant === 'real_estate';
      const businessType = isRealEstate ? 'Real Estate' : 'Dental';
      
      // Create a descriptive product name using the actual plan title
      const productName = `${businessType} - ${planTitle} Plan ($${customer_info.monthly_amount || '97'}/month)`;
      
      const product = await stripe.products.create({
        name: productName,
        metadata: {
          business_type: businessType,
          plan_id: customer_info.plan_id || '',
          plan_title: planTitle,
          monthly_amount: customer_info.monthly_amount || '97',
          customer_business: customer_info.business_name || '',
          customer_email: customer_info.email
        }
      });

      // Create price for the product
      const price = await stripe.prices.create({
        product: product.id,
        unit_amount: Math.round(parseFloat(customer_info.monthly_amount || '97') * 100),
        currency: 'usd',
        recurring: {
          interval: 'month'
        }
      });

      // Create subscription with trial period
      const subscription = await stripe.subscriptions.create({
        customer: customer.id,
        items: [{
          price: price.id
        }],
        trial_period_days: 7, // 7-day trial
        payment_behavior: 'default_incomplete',
        expand: ['latest_invoice.payment_intent']
      });

      // Create setup fee payment intent  
      const setupPaymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(parseFloat(customer_info.setup_amount || '19.99') * 100),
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

  // Send all payment emails (customer confirmation, admin notification, founder welcome)
  app.post("/api/send-payment-emails", async (req, res) => {
    try {
      const { customerData, amount, planName } = req.body;
      
      if (!customerData || !customerData.email) {
        return res.status(400).json({ error: 'Customer data and email are required' });
      }

      // Detect if customer is from real estate
      const isRealEstate = customerData.businessType?.includes('real-estate') || 
                           customerData.businessType?.includes('agent') ||
                           customerData.businessType?.includes('brokerage') ||
                           customerData.businessType?.includes('property') ||
                           customerData.businessName?.toLowerCase().includes('real estate') ||
                           customerData.businessName?.toLowerCase().includes('realty') ||
                           customerData.businessName?.toLowerCase().includes('properties');

      // Save customer as lead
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
          notes: `Setup fee payment: $${amount.toFixed(2)}. Plan: ${planName || 'Not specified'}.`
        };
        
        const validatedData = insertLeadSchema.parse(leadData);
        await storage.createLead(validatedData);
      } catch (leadError) {
        console.error('Error saving customer data:', leadError);
      }

      if (process.env.SENDGRID_API_KEY) {
        // 1. Customer Receipt Email - simple and elegant receipt breakdown
        const confirmationEmail = {
          to: customerData.email,
          from: 'Nick Grunt <nick@getgrunt.co>',
          subject: 'Payment Confirmation - Your AI Sales Agent Setup',
          html: '<div style="font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 0;">' +
                
                // Header
                '<div style="border-bottom: 2px solid #e5e7eb; padding: 30px 0; text-align: center;">' +
                  '<h1 style="margin: 0; font-size: 24px; color: #1f2937;">Payment Confirmation</h1>' +
                  '<p style="margin: 10px 0 0 0; color: #6b7280; font-size: 16px;">Thank you for your purchase, ' + customerData.firstName + '</p>' +
                '</div>' +
                
                // Payment Breakdown
                '<div style="padding: 30px 0; border-bottom: 1px solid #e5e7eb;">' +
                  '<h2 style="margin: 0 0 20px 0; font-size: 18px; color: #1f2937;">Payment Summary</h2>' +
                  '<div style="background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; padding: 20px;">' +
                    '<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">' +
                      '<span style="font-size: 16px; color: #374151;">Setup Fee (Charged Today) </span>' +
                      '<span style="font-size: 18px; font-weight: 600; color: #1f2937;">$' + amount.toFixed(2) + '</span>' +
                    '</div>' +
                    '<div style="border-top: 1px solid #d1d5db; padding-top: 15px; margin-top: 15px;">' +
                      '<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">' +
                        '<span style="font-size: 16px; color: #374151;">Monthly Subscription </span>' +
                        '<span style="font-size: 16px; color: #6b7280;">$' + (customerData.monthlyAmount || '97.00') + '/month</span>' +
                      '</div>' +
                      '<div style="font-size: 14px; color: #6b7280;">' +
                        'Next billing: ' + new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) +
                      '</div>' +
                    '</div>' +
                  '</div>' +
                '</div>' +
                
                // What Happens Next
                '<div style="padding: 30px 0;">' +
                  '<h2 style="margin: 0 0 20px 0; font-size: 18px; color: #1f2937;">What Happens Next</h2>' +
                  '<div style="space-y: 15px;">' +
                    '<div style="margin-bottom: 20px;">' +
                      '<div style="font-weight: 600; color: #1f2937; margin-bottom: 5px;">1. Setup Call (Within 12 Hours)</div>' +
                      '<div style="color: #6b7280; font-size: 14px;">Our team will call you at ' + customerData.phone + ' to configure your AI agent for your specific business needs.</div>' +
                    '</div>' +
                    '<div style="margin-bottom: 20px;">' +
                      '<div style="font-weight: 600; color: #1f2937; margin-bottom: 5px;">2. Custom Configuration</div>' +
                      '<div style="color: #6b7280; font-size: 14px;">We\'ll tailor the AI responses to match your services, pricing, and communication style.</div>' +
                    '</div>' +
                    '<div style="margin-bottom: 20px;">' +
                      '<div style="font-weight: 600; color: #1f2937; margin-bottom: 5px;">3. Go Live</div>' +
                      '<div style="color: #6b7280; font-size: 14px;">Your AI agent will start responding to leads immediately after setup is complete.</div>' +
                    '</div>' +
                  '</div>' +
                '</div>' +
                
                // Contact Information
                '<div style="border-top: 1px solid #e5e7eb; padding: 30px 0; text-align: center;">' +
                  '<p style="margin: 0 0 10px 0; color: #6b7280; font-size: 14px;">Questions about your order?</p>' +
                  '<p style="margin: 0; color: #374151; font-size: 14px;">Reply to this email or contact us at support@getgrunt.co</p>' +
                '</div>' +
                
                // Footer
                '<div style="border-top: 1px solid #e5e7eb; padding: 20px 0; text-align: center;">' +
                  '<p style="margin: 0; font-size: 12px; color: #9ca3af;">© 2025 Grunt AI. All rights reserved.</p>' +
                '</div>' +
                
                '</div>'
        };

        // 2. ENHANCED Admin notification email with ALL customer details
        const adminEmail = {
          to: 'nick@getgrunt.co',
          from: 'team@getgrunt.co',
          subject: 'NEW ' + (isRealEstate ? 'REAL ESTATE' : 'DENTAL') + ' ORDER - ' + customerData.firstName + ' ' + customerData.lastName + ' - $' + amount.toFixed(2),
          html: '<div style="font-family: Arial, sans-serif; max-width: 700px; margin: 0 auto; padding: 20px; background-color: #f8fafc;">' +
                '<div style="background: white; padding: 30px; border-radius: 15px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">' +
                
                // Header
                '<div style="text-align: center; margin-bottom: 30px; border-bottom: 3px solid #10b981; padding-bottom: 20px;">' +
                '<h1 style="color: #10b981; margin: 0; font-size: 28px;">🎉 NEW ' + (isRealEstate ? 'REAL ESTATE' : 'DENTAL') + ' CUSTOMER! 🎉</h1>' +
                '<p style="margin: 10px 0 0 0; font-size: 18px; color: #374151;">$' + amount.toFixed(2) + ' Setup Fee Paid</p>' +
                '</div>' +
                
                // Customer Contact Info - MOST IMPORTANT
                '<div style="background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%); color: white; padding: 25px; border-radius: 12px; margin: 25px 0; text-align: center;">' +
                '<h2 style="margin: 0 0 15px 0; color: white; font-size: 24px;">📞 CONTACT IMMEDIATELY</h2>' +
                '<div style="font-size: 20px; margin: 10px 0;"><strong>' + customerData.firstName + ' ' + customerData.lastName + '</strong></div>' +
                '<div style="font-size: 18px; margin: 8px 0;"><strong>📱 ' + customerData.phone + '</strong></div>' +
                '<div style="font-size: 16px; margin: 8px 0;">📧 ' + customerData.email + '</div>' +
                '</div>' +
                
                // Payment Details
                '<div style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); color: white; padding: 25px; border-radius: 12px; margin: 25px 0;">' +
                '<h2 style="margin: 0 0 15px 0; color: white;">💰 Payment & Plan Details</h2>' +
                '<div style="display: grid; gap: 12px; font-size: 16px;">' +
                '<div><strong>💵 Setup Fee Paid:</strong> $' + amount.toFixed(2) + '</div>' +
                '<div><strong>📦 Plan Purchased:</strong> ' + (planName || 'Not specified') + '</div>' +
                '<div><strong>🏢 Business Type:</strong> ' + (isRealEstate ? 'Real Estate' : 'Dental') + '</div>' +
                '<div><strong>⏰ Order Time:</strong> ' + new Date().toLocaleString('en-US', { timeZone: 'America/New_York' }) + ' EST</div>' +
                '</div>' +
                '</div>' +
                
                // Complete Customer Information
                '<div style="background: #f0f9ff; border: 2px solid #3b82f6; border-radius: 12px; padding: 25px; margin: 25px 0;">' +
                '<h3 style="color: #1e40af; margin: 0 0 20px 0; font-size: 20px;">👤 Complete Customer Profile</h3>' +
                '<div style="display: grid; gap: 12px; font-size: 15px;">' +
                '<div><strong>Full Name:</strong> ' + customerData.firstName + ' ' + customerData.lastName + '</div>' +
                '<div><strong>Email:</strong> <a href="mailto:' + customerData.email + '" style="color: #2563eb;">' + customerData.email + '</a></div>' +
                '<div><strong>Phone:</strong> <a href="tel:' + customerData.phone + '" style="color: #2563eb;">' + customerData.phone + '</a></div>' +
                '<div><strong>Business Name:</strong> ' + (customerData.businessName || 'Not provided') + '</div>' +
                '<div><strong>Business Type:</strong> ' + (customerData.businessType || 'Not provided') + '</div>' +
                '<div><strong>Number of Locations:</strong> ' + (customerData.numberOfLocations || 'Not provided') + '</div>' +
                '<div><strong>Monthly Volume:</strong> ' + (customerData.monthlyPatients || 'Not provided') + '</div>' +
                '<div><strong>Billing Address:</strong> ' + (customerData.billingAddress || 'Not provided') + '</div>' +
                '<div><strong>City:</strong> ' + (customerData.city || 'Not provided') + '</div>' +
                '<div><strong>Postal Code:</strong> ' + (customerData.postalCode || 'Not provided') + '</div>' +
                '<div><strong>Country:</strong> ' + (customerData.country || 'Not provided') + '</div>' +
                '</div>' +
                '</div>' +
                
                // Business Analysis
                '<div style="background: #fef3c7; border: 2px solid #f59e0b; border-radius: 12px; padding: 25px; margin: 25px 0;">' +
                '<h3 style="color: #92400e; margin: 0 0 15px 0; font-size: 18px;">📊 Business Analysis</h3>' +
                '<div style="color: #374151; font-size: 14px; line-height: 1.6;">' +
                '<p><strong>Industry:</strong> ' + (isRealEstate ? 'Real Estate' : 'Dental Practice') + '</p>' +
                '<p><strong>Size Estimate:</strong> ' + (customerData.numberOfLocations === '1' || customerData.numberOfLocations === 'single' ? 'Single Location' : 'Multi-Location Business') + '</p>' +
                '<p><strong>Lead Volume:</strong> ' + (customerData.monthlyPatients || 'Volume not specified') + '</p>' +
                '<p><strong>Urgency Level:</strong> ' + (amount >= 50 ? 'HIGH - Premium Plan' : 'MEDIUM - Standard Plan') + '</p>' +
                '</div>' +
                '</div>' +
                
                // Action Required
                '<div style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: white; padding: 25px; border-radius: 12px; margin: 30px 0; text-align: center;">' +
                '<h3 style="margin: 0 0 15px 0; color: white; font-size: 22px;">🚨 ACTION REQUIRED WITHIN 12 HOURS</h3>' +
                '<div style="font-size: 18px; margin: 15px 0;"><strong>1. Call ' + customerData.firstName + ' at ' + customerData.phone + '</strong></div>' +
                '<div style="font-size: 16px; margin: 10px 0;">2. Confirm their specific needs and setup requirements</div>' +
                '<div style="font-size: 16px; margin: 10px 0;">3. Schedule configuration session</div>' +
                '<div style="font-size: 16px; margin: 10px 0;">4. Begin AI agent customization process</div>' +
                '</div>' +
                
                '</div>' +
                '</div>'
        };

        // 3. UNIVERSAL Founder Welcome Email - EXACT pixel perfect match to reference image
        const founderEmail = {
          to: customerData.email,
          from: 'Nick Grunt <nick@getgrunt.co>',
          subject: '🎉 Welcome to the future of sales, ' + customerData.firstName + '! 🎉',
          html: '<div style="font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif; line-height: 1.6; color: #333;">' +
                '<div style="max-width: 600px; margin: 0 auto; padding: 0;">' +
                
                // Header
                '<h1 style="font-size: 18px; color: #333; margin: 0 0 20px 0; text-align: center;">🎉 Welcome to the Future, ' + customerData.firstName + '! 🎉</h1>' +
                
                // Introduction paragraphs
                '<p style="margin: 0 0 10px 0; font-size: 16px;">Hey ' + customerData.firstName + '! 👋</p>' +
                '<p style="margin: 0 0 10px 0; font-size: 16px;">This is <strong>Nick from the Grunt AI founding team</strong>, and I wanted to personally welcome you! 🌟</p>' +
                '<p style="margin: 0 0 20px 0; font-size: 16px;">You just made an <em>incredible</em> decision by choosing our AI Sales Agent. Here\'s what makes us different:</p>' +
                
                // Purple box
                '<div style="background: #a855f7; color: white; padding: 16px; border-radius: 8px; margin: 16px 0;">' +
                  '<div style="font-weight: 600; margin-bottom: 12px;">🔥 Why Our Customers Love Us:</div>' +
                  '<div style="margin-bottom: 6px;">🤖 <strong>Real conversations</strong> - Not robotic responses</div>' +
                  '<div style="margin-bottom: 6px;">📈 <strong>3x higher conversion rates</strong> than traditional methods</div>' +
                  '<div style="margin-bottom: 6px;">⏰ <strong>24/7 availability</strong> - Never miss a lead again</div>' +
                  '<div>🎯 <strong>Industry expertise</strong> - Our AI agents are trained by industry experts.</div>' +
                '</div>' +
                
                // Yellow box
                '<div style="background: #fef3c7; border-left: 4px solid #f59e0b; padding: 12px 16px; margin: 16px 0; border-radius: 4px;">' +
                  '<div style="color: #92400e; text-align: center;">💫 <strong>Fun fact:</strong> Our AI agents have already helped businesses close over <strong>10,000+ deals</strong> this year alone!</div>' +
                '</div>' +
                
                // Light blue box
                '<div style="background: #eff6ff; padding: 16px; border-radius: 8px; margin: 16px 0;">' +
                  '<div style="color: #1e40af; font-weight: 600; margin-bottom: 12px;">🚀 What\'s Next for You:</div>' +
                  '<div style="color: #374151; margin-bottom: 6px;">1. 📞 <strong>Setup Call:</strong> Our team will reach out within hours (as promised!)</div>' +
                  '<div style="color: #374151; margin-bottom: 6px;">2. ⚙️ <strong>Custom Configuration:</strong> We\'ll tailor everything to your business</div>' +
                  '<div style="color: #374151; margin-bottom: 6px;">3. 📊 <strong>Dashboard Access:</strong> You\'ll get login details soon</div>' +
                  '<div style="color: #374151;">4. 🎓 <strong>Training & Support:</strong> We\'ll make sure you\'re 100% confident</div>' +
                '</div>' +
                
                // Dark blue box
                '<div style="background: #3b82f6; color: white; padding: 12px 16px; border-radius: 8px; margin: 16px 0;">' +
                  '<div style="font-weight: 600; margin-bottom: 6px;">💡 Pro Tip:</div>' +
                  '<div>Start thinking about your <em>most common client questions</em>. We\'ll help you create perfect responses that convert inquiries into sales! 🎯</div>' +
                '</div>' +
                
                // Bottom text
                '<p style="margin: 20px 0 8px 0; font-size: 16px;">Have any questions before our setup call? Just reply to this email - I read every single one! 📧</p>' +
                '<p style="margin: 0 0 20px 0; font-size: 16px;">Excited to help you transform your business! 🚀</p>' +
                
                // Signature
                '<p style="margin: 0; font-size: 16px; font-weight: 600;">Nick 🤝</p>' +
                '<p style="margin: 2px 0 10px 0; font-size: 14px; color: #666;">Co-Founder, Grunt AI</p>' +
                '<p style="margin: 0 0 30px 0; font-size: 14px; color: #999; font-style: italic;">P.S. Feel free to connect with me on <a href="https://www.linkedin.com/in/amnike" style="color: #0073b1; text-decoration: none;">LinkedIn</a> - I love hearing directly from our customers! 😊</p>' +
                
                // Footer
                '<div style="text-align: center; border-top: 1px solid #e5e5e5; padding-top: 15px;">' +
                '<p style="margin: 0; font-size: 14px; color: #666;">🌟 Grunt AI - Revolutionizing business communication, one conversation at a time 🌟</p>' +
                '</div>' +
                
                '</div>' +
                '</div>'
        };

        // Send all emails
        await Promise.all([
          sgMail.send(confirmationEmail),
          sgMail.send(adminEmail), 
          sgMail.send(founderEmail)
        ]);

        console.log('All payment emails sent for ' + customerData.email);
      }

      res.json({ 
        success: true,
        message: 'All payment emails sent successfully'
      });
    } catch (error: any) {
      console.error('Error sending payment emails:', error);
      res.status(500).json({ 
        error: 'Failed to send payment emails: ' + error.message 
      });
    }
  });

  // Test email endpoint  
  app.post("/api/test-email", async (req, res) => {
    try {
      const { to, subject, text } = req.body;
      
      if (!process.env.SENDGRID_API_KEY) {
        return res.status(500).json({ error: 'SendGrid API key not configured' });
      }
      
      const msg = {
        to: to || 'nick@getgrunt.co',
        from: 'team@getgrunt.co',
        subject: subject || 'Test Email from Sales AI Platform',
        text: text || 'This is a test email to verify SendGrid integration is working correctly.',
        html: '<p>' + (text || 'This is a test email to verify SendGrid integration is working correctly.') + '</p>'
      };
      
      await sgMail.send(msg);
      console.log('Test email sent to:', to);
      
      res.json({ 
        success: true, 
        message: 'Test email sent successfully!' 
      });
    } catch (error: any) {
      console.error('SendGrid error:', error);
      res.status(500).json({ 
        success: false, 
        error: 'Failed to send test email: ' + error.message 
      });
    }
  });

  // Founders welcome email endpoint - Using the SAME clean format as payment emails
  app.post("/api/founders-welcome-email", async (req, res) => {
    try {
      const { to, customerData } = req.body;
      
      if (!to) {
        return res.status(400).json({ error: 'Email recipient is required' });
      }

      if (process.env.SENDGRID_API_KEY) {
        const emailContent = {
          to: to,
          from: 'Nick Grunt <nick@getgrunt.co>',
          subject: '🎉 Welcome to the Future, ' + (customerData?.firstName || 'there') + '! 🎉',
          html: '<div style="font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif; line-height: 1.6; color: #333;">' +
                '<div style="max-width: 600px; margin: 0 auto; padding: 0;">' +
                
                // Header
                '<h1 style="font-size: 18px; color: #333; margin: 0 0 20px 0; text-align: center;">🎉 Welcome to the Future, ' + (customerData?.firstName || 'there') + '! 🎉</h1>' +
                
                // Introduction paragraphs
                '<p style="margin: 0 0 10px 0; font-size: 16px;">Hey ' + (customerData?.firstName || 'there') + '! 👋</p>' +
                '<p style="margin: 0 0 10px 0; font-size: 16px;">This is <strong>Nick from the Grunt AI founding team</strong>, and I wanted to personally welcome you! 🌟</p>' +
                '<p style="margin: 0 0 20px 0; font-size: 16px;">You just made an <em>incredible</em> decision by choosing our AI Sales Agent. Here\'s what makes us different:</p>' +
                
                // Purple box
                '<div style="background: #a855f7; color: white; padding: 16px; border-radius: 8px; margin: 16px 0;">' +
                  '<div style="font-weight: 600; margin-bottom: 12px;">🔥 Why Our Customers Love Us:</div>' +
                  '<div style="margin-bottom: 6px;">🤖 <strong>Real conversations</strong> - Not robotic responses</div>' +
                  '<div style="margin-bottom: 6px;">📈 <strong>3x higher conversion rates</strong> than traditional methods</div>' +
                  '<div style="margin-bottom: 6px;">⏰ <strong>24/7 availability</strong> - Never miss a lead again</div>' +
                  '<div>🎯 <strong>Industry expertise</strong> - Our AI agents are trained by industry experts.</div>' +
                '</div>' +
                
                // Yellow box
                '<div style="background: #fef3c7; border-left: 4px solid #f59e0b; padding: 12px 16px; margin: 16px 0; border-radius: 4px;">' +
                  '<div style="color: #92400e; text-align: center;">💫 <strong>Fun fact:</strong> Our AI agents have already helped businesses close over <strong>10,000+ deals</strong> this year alone!</div>' +
                '</div>' +
                
                // Light blue box
                '<div style="background: #eff6ff; padding: 16px; border-radius: 8px; margin: 16px 0;">' +
                  '<div style="color: #1e40af; font-weight: 600; margin-bottom: 12px;">🚀 What\'s Next for You:</div>' +
                  '<div style="color: #374151; margin-bottom: 6px;">1. 📞 <strong>Setup Call:</strong> Our team will reach out within hours (as promised!)</div>' +
                  '<div style="color: #374151; margin-bottom: 6px;">2. ⚙️ <strong>Custom Configuration:</strong> We\'ll tailor everything to your business</div>' +
                  '<div style="color: #374151; margin-bottom: 6px;">3. 📊 <strong>Dashboard Access:</strong> You\'ll get login details soon</div>' +
                  '<div style="color: #374151;">4. 🎓 <strong>Training & Support:</strong> We\'ll make sure you\'re 100% confident</div>' +
                '</div>' +
                
                // Dark blue box
                '<div style="background: #3b82f6; color: white; padding: 12px 16px; border-radius: 8px; margin: 16px 0;">' +
                  '<div style="font-weight: 600; margin-bottom: 6px;">💡 Pro Tip:</div>' +
                  '<div>Start thinking about your <em>most common client questions</em>. We\'ll help you create perfect responses that convert inquiries into sales! 🎯</div>' +
                '</div>' +
                
                // Bottom text
                '<p style="margin: 20px 0 8px 0; font-size: 16px;">Have any questions before our setup call? Just reply to this email - I read every single one! 📧</p>' +
                '<p style="margin: 0 0 20px 0; font-size: 16px;">Excited to help you transform your business! 🚀</p>' +
                
                // Signature
                '<p style="margin: 0; font-size: 16px; font-weight: 600;">Nick 🤝</p>' +
                '<p style="margin: 2px 0 10px 0; font-size: 14px; color: #666;">Co-Founder, Grunt AI</p>' +
                '<p style="margin: 0 0 30px 0; font-size: 14px; color: #999; font-style: italic;">P.S. Feel free to connect with me on <a href="https://www.linkedin.com/in/amnike" style="color: #0073b1; text-decoration: none;">LinkedIn</a> - I love hearing directly from our customers! 😊</p>' +
                
                // Footer
                '<div style="text-align: center; border-top: 1px solid #e5e5e5; padding-top: 15px;">' +
                '<p style="margin: 0; font-size: 14px; color: #666;">🌟 Grunt AI - Revolutionizing business communication, one conversation at a time 🌟</p>' +
                '</div>' +
                
                '</div>' +
                '</div>'
        };
        
        await sgMail.send(emailContent);
        console.log('Founders welcome email sent to:', to);
      }
      
      res.json({ 
        success: true,
        message: 'Founders welcome email sent successfully'
      });
    } catch (error: any) {
      console.error('Error sending founders welcome email:', error);
      res.status(500).json({ 
        error: 'Failed to send founders welcome email: ' + error.message 
      });
    }
  });

  app.post("/api/job-applications", async (req, res) => {
    try {
      const jobAppSchema = insertJobApplicationSchema.extend({
        email: insertJobApplicationSchema.shape.email.pipe(z.string().email()),
        fullName: insertJobApplicationSchema.shape.fullName.pipe(z.string().min(2)),
        whyInterested: insertJobApplicationSchema.shape.whyInterested.pipe(z.string().min(20)),
      });
      const validatedData = jobAppSchema.parse(req.body);
      const application = await storage.createJobApplication(validatedData);

      if (process.env.SENDGRID_API_KEY) {
        try {
          const adminMsg = {
            to: ['nick@getgrunt.co', 'nejat@getgrunt.co'],
            from: 'noreply@getgrunt.co',
            subject: `New Job Application: ${validatedData.jobSlug} - ${validatedData.fullName}`,
            html: `
              <div style="max-width:600px;margin:0 auto;font-family:Arial,sans-serif;">
                <div style="background:#111827;color:white;padding:30px;border-radius:12px 12px 0 0;">
                  <h1 style="margin:0;font-size:22px;">New Job Application</h1>
                  <p style="margin:8px 0 0;opacity:0.8;">Position: ${validatedData.jobSlug}</p>
                </div>
                <div style="background:#f9fafb;padding:30px;border-radius:0 0 12px 12px;">
                  <div style="background:white;padding:24px;border-radius:8px;margin-bottom:16px;">
                    <h2 style="color:#1f2937;margin:0 0 16px;font-size:18px;">Applicant Details</h2>
                    <table style="width:100%;border-collapse:collapse;">
                      <tr><td style="padding:8px 0;color:#6b7280;font-weight:600;width:140px;">Name:</td><td style="padding:8px 0;color:#1f2937;">${validatedData.fullName}</td></tr>
                      <tr><td style="padding:8px 0;color:#6b7280;font-weight:600;">Email:</td><td style="padding:8px 0;color:#1f2937;">${validatedData.email}</td></tr>
                      <tr><td style="padding:8px 0;color:#6b7280;font-weight:600;">Phone:</td><td style="padding:8px 0;color:#1f2937;">${validatedData.phone || 'Not provided'}</td></tr>
                      <tr><td style="padding:8px 0;color:#6b7280;font-weight:600;">Location:</td><td style="padding:8px 0;color:#1f2937;">${validatedData.location || 'Not provided'}</td></tr>
                      <tr><td style="padding:8px 0;color:#6b7280;font-weight:600;">LinkedIn:</td><td style="padding:8px 0;color:#1f2937;">${validatedData.linkedinUrl || 'Not provided'}</td></tr>
                      <tr><td style="padding:8px 0;color:#6b7280;font-weight:600;">Portfolio:</td><td style="padding:8px 0;color:#1f2937;">${validatedData.portfolioUrl || 'Not provided'}</td></tr>
                      <tr><td style="padding:8px 0;color:#6b7280;font-weight:600;">Language Comfort:</td><td style="padding:8px 0;color:#1f2937;">${validatedData.languageComfort || 'Not provided'}</td></tr>
                    </table>
                  </div>
                  <div style="background:white;padding:24px;border-radius:8px;margin-bottom:16px;">
                    <h3 style="color:#1f2937;margin:0 0 12px;font-size:16px;">Why are you interested?</h3>
                    <div style="background:#f3f4f6;padding:16px;border-radius:6px;color:#1f2937;line-height:1.6;">${validatedData.whyInterested.replace(/\n/g, '<br>')}</div>
                  </div>
                  ${validatedData.relevantExperience ? `<div style="background:white;padding:24px;border-radius:8px;">
                    <h3 style="color:#1f2937;margin:0 0 12px;font-size:16px;">Relevant Experience</h3>
                    <div style="background:#f3f4f6;padding:16px;border-radius:6px;color:#1f2937;line-height:1.6;">${validatedData.relevantExperience.replace(/\n/g, '<br>')}</div>
                  </div>` : ''}
                </div>
              </div>
            `,
          };
          await sgMail.send(adminMsg);
        } catch (emailErr) {
          console.error("Failed to send job application email:", emailErr);
        }
      }

      res.json({ success: true, id: application.id });
    } catch (error) {
      console.error("Error submitting job application:", error);
      res.status(400).json({ success: false, message: "Failed to submit application" });
    }
  });

  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, phone, company, message } = req.body;

      if (!name || !email || !message) {
        return res.status(400).json({ 
          success: false, 
          message: "Name, email and message are required" 
        });
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ 
          success: false, 
          message: "Invalid email address format" 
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
            subject: 'New Contact Form Submission',
            html: '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">' +
                  '<div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 8px 8px 0 0;">' +
                  '<h1 style="color: white; margin: 0; font-size: 24px;">New Contact Form Submission</h1>' +
                  '</div>' +
                  '<div style="background: white; padding: 20px; border-radius: 0 0 8px 8px; border: 1px solid #e5e7eb;">' +
                  '<h2 style="color: #333; margin: 0 0 20px 0;">Contact Details</h2>' +
                  '<p><strong>Name:</strong> ' + name + '</p>' +
                  '<p><strong>Email:</strong> ' + email + '</p>' +
                  '<p><strong>Phone:</strong> ' + phone + '</p>' +
                  '<p><strong>Company:</strong> ' + company + '</p>' +
                  '<h3 style="color: #333; margin: 20px 0 10px 0;">Message</h3>' +
                  '<div style="background: #f9fafb; padding: 15px; border-radius: 6px; border: 1px solid #e5e7eb;">' +
                  '<p style="margin: 0; white-space: pre-wrap;">' + message + '</p>' +
                  '</div>' +
                  '<p style="color: #666; font-size: 12px; margin: 20px 0 0 0;">' +
                  'Submitted: ' + new Date().toISOString() +
                  '</p>' +
                  '</div>' +
                  '</div>'
          };

          // Confirmation email to user
          const userMsg = {
            to: email,
            from: 'contact@getgrunt.co',
            subject: 'Thank you for contacting us - We will be in touch soon!',
            html: '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">' +
                  '<div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 8px 8px 0 0;">' +
                  '<h1 style="color: white; margin: 0; font-size: 24px;">Thank you for contacting us!</h1>' +
                  '</div>' +
                  '<div style="background: white; padding: 20px; border-radius: 0 0 8px 8px; border: 1px solid #e5e7eb;">' +
                  '<p>Hi ' + name + ',</p>' +
                  '<p>Thank you for reaching out to us! We have received your message and our team will review it promptly.</p>' +
                  '<div style="background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 6px; padding: 15px; margin: 20px 0;">' +
                  '<h3 style="color: #0369a1; margin: 0 0 10px 0;">What happens next?</h3>' +
                  '<ul style="margin: 0; padding-left: 20px; color: #374151;">' +
                  '<li>Our team will review your inquiry within 24 hours</li>' +
                  '<li>We will respond with relevant information based on your needs</li>' +
                  '<li>If needed, we will schedule a call to discuss your requirements</li>' +
                  '</ul>' +
                  '</div>' +
                  '<p>In the meantime, feel free to explore our demo or check out our pricing plans on our website.</p>' +
                  '<p>Best regards,<br>The DentalSales AI Team</p>' +
                  '<hr style="margin: 20px 0; border: none; border-top: 1px solid #e5e7eb;">' +
                  '<p style="color: #666; font-size: 12px; margin: 0;">' +
                  'Questions? Reply to this email or contact us at contact@getgrunt.co<br>' +
                  '© 2025 DentalSales AI by Grunt. All rights reserved.' +
                  '</p>' +
                  '</div>' +
                  '</div>'
          };

          await sgMail.send(adminMsg);
          await sgMail.send(userMsg);
          
        } catch (emailError) {
          console.error('Failed to send contact form emails:', emailError);
          // Continue anyway - don't fail the request due to email issues
        }
      }

      // Track contact form lead with Facebook Conversion API
      if (facebookAPI) {
        try {
          const clientIp = req.ip || req.connection.remoteAddress;
          const userAgent = req.get('User-Agent');
          const eventSourceUrl = req.get('Referer');
          
          await facebookAPI.trackLead({
            email,
            phone,
            clientIp,
            userAgent,
            eventSourceUrl
          });
        } catch (trackingError) {
          console.error('Facebook tracking error (non-critical):', trackingError);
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

  // Get pricing plans
  app.get("/api/pricing-plans", async (req, res) => {
    try {
      const plans = await storage.getPricingPlans();
      res.json(plans);
    } catch (error) {
      console.error("Error fetching pricing plans:", error);
      res.status(500).json({ error: "Failed to fetch pricing plans" });
    }
  });

  // Facebook Conversion API endpoints
  app.post("/api/facebook/track-purchase", async (req, res) => {
    try {
      const { value, currency, email, phone, fbc, fbp, eventId } = req.body;
      
      if (!facebookAPI) {
        return res.status(400).json({ error: "Facebook Conversion API not configured" });
      }

      const clientIp = req.ip || req.connection.remoteAddress;
      const userAgent = req.get('User-Agent');
      const eventSourceUrl = req.get('Referer');

      const success = await facebookAPI.trackPurchase({
        value: parseFloat(value),
        currency: currency || 'USD',
        email,
        phone,
        clientIp,
        userAgent,
        eventSourceUrl,
        fbc,
        fbp,
        eventId
      });

      res.json({ success });
    } catch (error) {
      console.error("Error tracking Facebook purchase:", error);
      res.status(500).json({ error: "Failed to track purchase" });
    }
  });

  app.post("/api/facebook/track-lead", async (req, res) => {
    try {
      const { email, phone, fbc, fbp, value, eventId } = req.body;
      
      if (!facebookAPI) {
        return res.status(400).json({ error: "Facebook Conversion API not configured" });
      }

      const clientIp = req.ip || req.connection.remoteAddress;
      const userAgent = req.get('User-Agent');
      const eventSourceUrl = req.get('Referer');

      const success = await facebookAPI.trackLead({
        email,
        phone,
        clientIp,
        userAgent,
        eventSourceUrl,
        fbc,
        fbp,
        value: value ? parseFloat(value) : undefined,
        eventId
      });

      res.json({ success });
    } catch (error) {
      console.error("Error tracking Facebook lead:", error);
      res.status(500).json({ error: "Failed to track lead" });
    }
  });

  app.post("/api/facebook/track-initiate-checkout", async (req, res) => {
    try {
      const { value, currency, email, phone, fbc, fbp, eventId } = req.body;
      
      if (!facebookAPI) {
        return res.status(400).json({ error: "Facebook Conversion API not configured" });
      }

      const clientIp = req.ip || req.connection.remoteAddress;
      const userAgent = req.get('User-Agent');
      const eventSourceUrl = req.get('Referer');

      const success = await facebookAPI.trackInitiateCheckout({
        value: value ? parseFloat(value) : undefined,
        currency: currency || 'USD',
        email,
        phone,
        clientIp,
        userAgent,
        eventSourceUrl,
        fbc,
        fbp,
        eventId
      });

      res.json({ success });
    } catch (error) {
      console.error("Error tracking Facebook InitiateCheckout:", error);
      res.status(500).json({ error: "Failed to track checkout initiation" });
    }
  });

  // Lead capture endpoint for free tools - saves to Google Sheets
  app.post("/api/tools/capture-lead", async (req, res) => {
    try {
      const { name, email, toolName, locale } = req.body;

      if (!name || !email) {
        return res.status(400).json({ error: "Name and email are required" });
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ error: "Invalid email format" });
      }

      // Validate name has at least first and last name
      const nameParts = name.trim().split(/\s+/);
      if (nameParts.length < 2 || nameParts.some((p: string) => p.length < 2)) {
        return res.status(400).json({ error: "Please provide your full name" });
      }

      // Save to Google Sheets
      try {
        const { addLeadToSheet } = await import("./google-sheets");
        await addLeadToSheet(
          name.trim(),
          email.toLowerCase(),
          locale || "en",
          toolName || "unknown"
        );
      } catch (sheetsError) {
        console.error("Google Sheets error:", sheetsError);
        // Don't fail the request if Sheets fails - still save to local DB
      }

      // Also save to local database as backup
      try {
        const leadData = {
          name: name.trim(),
          email: email.toLowerCase(),
          source: `free-tool-${toolName || "unknown"}`,
          notes: `Locale: ${locale || "en"}`,
        };
        await storage.createLead(leadData as any);
      } catch (dbError) {
        console.error("Database save error:", dbError);
      }

      res.json({ success: true, message: "Lead captured successfully" });
    } catch (error: any) {
      console.error("Lead capture error:", error);
      res.status(500).json({ error: "Failed to capture lead" });
    }
  });

  // OpenRouter AI generation endpoint for free tools
  app.post("/api/tools/generate", async (req, res) => {
    try {
      const { prompt, type, locale } = req.body;

      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }

      if (!process.env.OPEN_ROUTER_API_KEY) {
        return res.status(500).json({ error: "AI service not configured" });
      }

      let systemPrompt = "";
      
      if (type === "cold-email") {
        systemPrompt = `You are an expert sales copywriter. Generate a compelling, personalized cold email based on the provided details. The email should be:
- Concise (under 150 words)
- Personal and engaging
- Value-focused
- Include a clear call to action
Only output the email content, no explanations.`;
      } else if (type === "sales-pitch") {
        systemPrompt = `You are an expert sales strategist. Create a compelling sales pitch based on the provided details. The pitch should be:
- Structured with a hook, problem, solution, and call to action
- Persuasive but not pushy
- Tailored to the target audience
Only output the pitch content, no explanations.`;
      } else {
        systemPrompt = "You are a helpful assistant for sales and marketing content creation.";
      }

      // Adjust for locale
      if (locale === "eg") {
        systemPrompt += "\n\nIMPORTANT: Write the response in Egyptian Arabic (Modern Masri dialect). Use casual, friendly Egyptian expressions.";
      } else if (locale === "sa") {
        systemPrompt += "\n\nIMPORTANT: Write the response in Saudi Arabic (Khaleeji/Gulf dialect). Use formal yet friendly Gulf Arabic expressions.";
      }

      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.OPEN_ROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "https://getgrunt.co",
          "X-Title": "Grunt AI Free Tools",
        },
        body: JSON.stringify({
          model: "anthropic/claude-3.5-sonnet",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: prompt },
          ],
          max_tokens: 1000,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("OpenRouter error:", errorData);
        return res.status(500).json({ error: "AI generation failed" });
      }

      const data = await response.json();
      const generatedContent = data.choices?.[0]?.message?.content || "";

      res.json({ 
        success: true, 
        content: generatedContent 
      });
    } catch (error: any) {
      console.error("AI generation error:", error);
      res.status(500).json({ error: "Failed to generate content" });
    }
  });

  app.post("/api/talk-to-expert", async (req, res) => {
    const { name, email, business, hasWebsite, goal } = req.body;
    try {
      await sgMail.send({
        to: "nick@getgrunt.co",
        from: "hello@getgrunt.co",
        subject: `🔥 New Expert Request — ${name}`,
        html: `
          <div style="font-family:sans-serif;max-width:500px;margin:0 auto;padding:24px">
            <h2 style="margin:0 0 16px">New Talk To Expert submission</h2>
            <table style="width:100%;border-collapse:collapse">
              <tr><td style="padding:8px 0;color:#6b7280;font-size:13px">Name</td><td style="padding:8px 0;font-weight:600">${name}</td></tr>
              <tr><td style="padding:8px 0;color:#6b7280;font-size:13px">Email</td><td style="padding:8px 0;font-weight:600"><a href="mailto:${email}">${email}</a></td></tr>
              <tr><td style="padding:8px 0;color:#6b7280;font-size:13px">Business</td><td style="padding:8px 0;font-weight:600">${business}</td></tr>
              <tr><td style="padding:8px 0;color:#6b7280;font-size:13px">Has website?</td><td style="padding:8px 0;font-weight:600">${hasWebsite}</td></tr>
              <tr><td style="padding:8px 0;color:#6b7280;font-size:13px">Main goal</td><td style="padding:8px 0;font-weight:600">${goal}</td></tr>
            </table>
            <p style="margin-top:20px;font-size:13px;color:#6b7280">Sent from the Get Logo & Website page — /get-logo-website</p>
          </div>
        `,
      });
    } catch (err) {
      console.error("Failed to send talk-to-expert email:", err);
    }
    res.json({ ok: true });
  });

  const httpServer = createServer(app);
  return httpServer;
}