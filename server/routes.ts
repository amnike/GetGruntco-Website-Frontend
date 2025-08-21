import type { Express } from "express";
import { createServer, type Server } from "http";
import Stripe from "stripe";
import { demoScenarios, leads, users, insertLeadSchema, insertDemoScenarioSchema, type DemoScenario, type Lead } from "@shared/schema";
import { storage } from "./storage";
import { eq } from "drizzle-orm";
import sgMail from '@sendgrid/mail';

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}

if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2023-10-16",
});

export async function registerRoutes(app: Express): Promise<Server> {
  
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
      res.json(result);
    } catch (error) {
      console.error('Error calling external API:', error);
      res.status(500).json({ error: 'Failed to trigger scenario' });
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

      // Create subscription with trial period
      const subscription = await stripe.subscriptions.create({
        customer: customer.id,
        items: [{
          price_data: {
            currency: 'usd',
            product_data: {
              name: `${customer_info.plan || 'Professional'} Plan - Monthly Subscription`,
              description: 'AI Agent Monthly Subscription'
            },
            recurring: {
              interval: 'month'
            },
            unit_amount: Math.round(parseFloat(customer_info.monthly_amount || '97') * 100)
          }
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
        // 1. UNIVERSAL Customer Receipt Email - Super warm and comprehensive
        const confirmationEmail = {
          to: customerData.email,
          from: 'Grunt AI Team <team@getgrunt.co>',
          subject: '🎉 Payment Received! Welcome to Your AI Sales Revolution! 🚀',
          html: `
            <!DOCTYPE html>
            <html>
            <head>
              <meta charset="utf-8">
              <meta name="viewport" content="width=device-width, initial-scale=1.0">
            </head>
            <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px 0;">
              <div style="max-width: 600px; margin: 0 auto;">
                <div style="background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.15);">
                  
                  <!-- Celebration Header -->
                  <div style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 50px 30px; text-align: center; position: relative;">
                    <div style="position: absolute; top: 0; left: 0; right: 0; height: 100%; background: url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><text y=\".9em\" font-size=\"90\" opacity=\"0.1\">🎉</text></svg>') repeat; opacity: 0.1;"></div>
                    <h1 style="margin: 0 0 15px 0; font-size: 36px; font-weight: 800; text-shadow: 0 2px 4px rgba(0,0,0,0.2);">🎉 PAYMENT CONFIRMED! 🎉</h1>
                    <div style="font-size: 24px; font-weight: 700; margin: 15px 0;">$${amount.toFixed(2)}</div>
                    <p style="margin: 15px 0 0 0; font-size: 18px; opacity: 0.95;">Your AI Sales Revolution starts NOW!</p>
                    <div style="margin-top: 25px;">
                      <div style="display: inline-block; background: rgba(255,255,255,0.2); padding: 12px 25px; border-radius: 25px; font-size: 16px; font-weight: 600;">
                        ✅ Setup Fee Processed
                      </div>
                    </div>
                  </div>
                  
                  <!-- Main Welcome Content -->
                  <div style="padding: 40px 30px;">
                    <div style="text-align: center; margin-bottom: 35px;">
                      <h2 style="font-size: 28px; color: #1f2937; margin: 0 0 10px 0; font-weight: 700;">Hey ${customerData.firstName}! 👋</h2>
                      <p style="font-size: 20px; color: #6b7280; margin: 0;">You just made the BEST decision for your business!</p>
                    </div>
                    
                    <div style="background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); border: 2px solid #f59e0b; border-radius: 16px; padding: 25px; margin: 30px 0; text-align: center;">
                      <h3 style="margin: 0 0 15px 0; color: #92400e; font-size: 20px; font-weight: 700;">🎊 CONGRATULATIONS! 🎊</h3>
                      <p style="margin: 0; color: #92400e; font-size: 16px; line-height: 1.6; font-weight: 500;">
                        You're now part of an <strong>exclusive group</strong> of forward-thinking business owners who are revolutionizing customer communication with AI! 
                        <em>You're ahead of 99% of your competition!</em> 🚀
                      </p>
                    </div>
                    
                    <!-- Why You Made the Right Choice -->
                    <div style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%); color: white; padding: 30px; border-radius: 16px; margin: 30px 0; box-shadow: 0 8px 25px rgba(139, 92, 246, 0.3);">
                      <h3 style="margin: 0 0 20px 0; font-size: 22px; font-weight: 700; text-align: center;">🔥 Why You Made the PERFECT Choice:</h3>
                      <div style="display: grid; gap: 15px;">
                        <div style="background: rgba(255,255,255,0.15); padding: 15px; border-radius: 10px;">
                          <strong style="font-size: 16px;">🤖 Human-Like Conversations</strong><br>
                          <span style="font-size: 14px; opacity: 0.9;">No more robotic responses! Your AI sounds exactly like your best salesperson.</span>
                        </div>
                        <div style="background: rgba(255,255,255,0.15); padding: 15px; border-radius: 10px;">
                          <strong style="font-size: 16px;">📈 3x Higher Conversion Rates</strong><br>
                          <span style="font-size: 14px; opacity: 0.9;">Our clients consistently see 200-300% improvement in lead conversion.</span>
                        </div>
                        <div style="background: rgba(255,255,255,0.15); padding: 15px; border-radius: 10px;">
                          <strong style="font-size: 16px;">⏰ Never Miss Another Opportunity</strong><br>
                          <span style="font-size: 14px; opacity: 0.9;">24/7 instant responses mean you capture every single lead, even while you sleep!</span>
                        </div>
                        <div style="background: rgba(255,255,255,0.15); padding: 15px; border-radius: 10px;">
                          <strong style="font-size: 16px;">🎯 Industry-Specific Expertise</strong><br>
                          <span style="font-size: 14px; opacity: 0.9;">Pre-trained on your industry's best practices and conversation patterns.</span>
                        </div>
                      </div>
                    </div>
                    
                    <!-- Social Proof -->
                    <div style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); color: white; padding: 25px; border-radius: 16px; margin: 30px 0; text-align: center;">
                      <h3 style="margin: 0 0 15px 0; font-size: 18px; font-weight: 700;">💫 You're in AMAZING Company!</h3>
                      <p style="margin: 0; font-size: 16px; line-height: 1.6;">
                        Our AI agents have already helped businesses close over <strong style="font-size: 20px; color: #fbbf24;">10,000+ deals</strong> this year alone! 
                        <br><br>
                        <em style="opacity: 0.9;">"Within 30 days, our conversion rate increased by 250%. This AI pays for itself in the first week!" - Sarah M., Top Performer</em>
                      </p>
                    </div>
                    
                    <!-- What Happens Next -->
                    <div style="background: #f0f9ff; border: 3px solid #3b82f6; border-radius: 16px; padding: 30px; margin: 30px 0;">
                      <h3 style="color: #1e40af; margin: 0 0 20px 0; font-size: 22px; font-weight: 700; text-align: center;">🚀 Here's What Happens Next:</h3>
                      <div style="display: grid; gap: 20px;">
                        <div style="display: flex; align-items: flex-start; gap: 15px;">
                          <div style="background: #3b82f6; color: white; width: 35px; height: 35px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; flex-shrink: 0;">1</div>
                          <div>
                            <strong style="color: #1e40af; font-size: 16px;">📞 Personal Setup Call (Within 2 Hours!)</strong><br>
                            <span style="color: #374151; font-size: 14px;">Our AI specialist will call you personally to understand your business and configure everything perfectly.</span>
                          </div>
                        </div>
                        <div style="display: flex; align-items: flex-start; gap: 15px;">
                          <div style="background: #3b82f6; color: white; width: 35px; height: 35px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; flex-shrink: 0;">2</div>
                          <div>
                            <strong style="color: #1e40af; font-size: 16px;">⚙️ Custom AI Configuration</strong><br>
                            <span style="color: #374151; font-size: 14px;">We'll program your AI with your specific services, pricing, and conversation style.</span>
                          </div>
                        </div>
                        <div style="display: flex; align-items: flex-start; gap: 15px;">
                          <div style="background: #3b82f6; color: white; width: 35px; height: 35px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; flex-shrink: 0;">3</div>
                          <div>
                            <strong style="color: #1e40af; font-size: 16px;">🎓 Complete Training & Support</strong><br>
                            <span style="color: #374151; font-size: 14px;">We'll train you on everything and provide ongoing support until you're 100% confident.</span>
                          </div>
                        </div>
                        <div style="display: flex; align-items: flex-start; gap: 15px;">
                          <div style="background: #10b981; color: white; width: 35px; height: 35px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; flex-shrink: 0;">✓</div>
                          <div>
                            <strong style="color: #10b981; font-size: 16px;">🚀 Go Live & Start Converting!</strong><br>
                            <span style="color: #374151; font-size: 14px;">Watch your conversion rates soar as your AI starts capturing and converting every lead!</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <!-- Pro Tips -->
                    <div style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: white; padding: 25px; border-radius: 16px; margin: 30px 0;">
                      <h3 style="margin: 0 0 15px 0; font-size: 18px; font-weight: 700;">💡 PRO TIPS to Maximize Your Success:</h3>
                      <ul style="margin: 0; padding: 0; list-style: none;">
                        <li style="margin-bottom: 12px; padding-left: 20px; position: relative;">
                          <span style="position: absolute; left: 0; top: 0;">🎯</span>
                          <strong>Prepare Your FAQs:</strong> Think about your 10 most common customer questions before our call
                        </li>
                        <li style="margin-bottom: 12px; padding-left: 20px; position: relative;">
                          <span style="position: absolute; left: 0; top: 0;">📊</span>
                          <strong>Track Your Numbers:</strong> Note your current conversion rate so you can see the improvement
                        </li>
                        <li style="margin-bottom: 0; padding-left: 20px; position: relative;">
                          <span style="position: absolute; left: 0; top: 0;">🔥</span>
                          <strong>Set High Expectations:</strong> Most clients see 200%+ improvement in the first 30 days!
                        </li>
                      </ul>
                    </div>
                    
                    <!-- Reassurance -->
                    <div style="background: #ecfdf5; border: 2px solid #10b981; border-radius: 16px; padding: 30px; margin: 30px 0; text-align: center;">
                      <h3 style="color: #065f46; margin: 0 0 15px 0; font-size: 20px; font-weight: 700;">🛡️ You're in THE BEST Hands!</h3>
                      <p style="color: #374151; margin: 0; font-size: 16px; line-height: 1.7;">
                        We've been perfecting AI sales communication for years and have helped <strong>thousands</strong> of businesses just like yours explode their sales numbers. 
                        <br><br>
                        You're not just getting software - you're getting a <strong>dedicated partner</strong> who's genuinely invested in your success. 
                        <em>We don't succeed unless YOU succeed!</em> 💪
                      </p>
                    </div>
                    
                    <!-- Call to Action -->
                    <div style="text-align: center; margin: 40px 0;">
                      <div style="background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%); color: white; padding: 20px; border-radius: 16px; display: inline-block;">
                        <h3 style="margin: 0 0 10px 0; font-size: 18px; font-weight: 700;">📞 Keep Your Phone Ready!</h3>
                        <p style="margin: 0; font-size: 16px;">We'll be calling ${customerData.phone} within the next 2 hours!</p>
                      </div>
                    </div>
                    
                    <div style="text-align: center; margin: 30px 0;">
                      <p style="font-size: 18px; color: #374151; line-height: 1.6; margin: 0;">
                        Questions? Excited? Nervous? 😊<br>
                        <strong>Just reply to this email</strong> - we read every single one and love hearing from our customers! 📧
                      </p>
                    </div>
                  </div>
                  
                  <!-- Footer -->
                  <div style="background: linear-gradient(135deg, #1f2937 0%, #111827 100%); color: white; padding: 30px; text-align: center;">
                    <p style="margin: 0 0 10px 0; font-size: 18px; font-weight: 600;">🌟 Welcome to Your Sales Revolution! 🌟</p>
                    <p style="margin: 0; font-size: 14px; opacity: 0.8;">
                      © 2025 Grunt AI - Revolutionizing business communication, one conversation at a time 💬<br>
                      <em>Your success is our success!</em>
                    </p>
                  </div>
                </div>
              </div>
            </body>
            </html>
          `
        };

        // 2. Admin notification email
        const adminEmail = {
          to: 'nick@getgrunt.co',
          from: 'team@getgrunt.co',
          subject: 'NEW ' + (isRealEstate ? 'REAL ESTATE' : 'DENTAL') + ' ORDER - ' + customerData.firstName + ' ' + customerData.lastName,
          html: '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8fafc;">' +
                '<div style="background: white; padding: 30px; border-radius: 15px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">' +
                '<div style="text-align: center; margin-bottom: 30px;">' +
                '<h1 style="color: #10b981; margin: 0; font-size: 28px;">New ' + (isRealEstate ? 'Real Estate' : 'Dental') + ' Customer!</h1>' +
                '</div>' +
                '<div style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); color: white; padding: 25px; border-radius: 12px; margin: 25px 0;">' +
                '<h2 style="margin: 0 0 15px 0; color: white;">Payment Details</h2>' +
                '<div style="display: grid; gap: 10px; font-size: 16px;">' +
                '<div><strong>Amount:</strong> $' + amount.toFixed(2) + ' (Setup Fee)</div>' +
                '<div><strong>Plan:</strong> ' + (planName || 'Not specified') + '</div>' +
                '</div>' +
                '</div>' +
                '<div style="background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 8px; padding: 20px; margin: 25px 0;">' +
                '<h3 style="color: #0369a1; margin: 0 0 15px 0;">Customer Information</h3>' +
                '<div style="display: grid; gap: 8px; font-size: 14px;">' +
                '<div><strong>Name:</strong> ' + customerData.firstName + ' ' + customerData.lastName + '</div>' +
                '<div><strong>Email:</strong> <a href="mailto:' + customerData.email + '">' + customerData.email + '</a></div>' +
                '<div><strong>Phone:</strong> <a href="tel:' + customerData.phone + '">' + customerData.phone + '</a></div>' +
                '<div><strong>Business:</strong> ' + customerData.businessName + '</div>' +
                '<div><strong>Type:</strong> ' + customerData.businessType + '</div>' +
                '<div><strong>Country:</strong> ' + customerData.country + '</div>' +
                '</div>' +
                '</div>' +
                '<div style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: white; padding: 20px; border-radius: 10px; margin: 30px 0; text-align: center;">' +
                '<h3 style="margin: 0 0 10px 0; color: white;">ACTION REQUIRED</h3>' +
                '<p style="margin: 0; font-size: 16px;"><strong>Call ' + customerData.firstName + ' at ' + customerData.phone + '</strong></p>' +
                '</div>' +
                '</div>' +
                '</div>'
        };

        // 3. UNIVERSAL Founder Welcome Email - Super warm and detailed
        const founderEmail = {
          to: customerData.email,
          from: 'Nick Grunt <nick@getgrunt.co>',
          subject: '🚀 Welcome to the Future, ' + customerData.firstName + '! 🎉',
          html: '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f8fafc;">' +
                '<div style="background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.1);">' +
                '<div style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%); color: white; padding: 40px 30px; text-align: center;">' +
                '<h1 style="margin: 0 0 15px 0; font-size: 32px; font-weight: 800;">🎉 Welcome to the Future, ' + customerData.firstName + '! 🎉</h1>' +
                '<p style="margin: 0; font-size: 18px; opacity: 0.95;">A personal note from your new partner in success</p>' +
                '</div>' +
                '<div style="padding: 40px 30px;">' +
                '<div style="text-align: center; margin-bottom: 30px;">' +
                '<h2 style="font-size: 24px; color: #1f2937; margin: 0 0 15px 0; font-weight: 700;">Hey ' + customerData.firstName + '! 👋</h2>' +
                '<div style="width: 80px; height: 4px; background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%); margin: 0 auto; border-radius: 2px;"></div>' +
                '</div>' +
                '<p style="font-size: 18px; color: #374151; line-height: 1.7; margin-bottom: 25px; text-align: center;">' +
                'This is <strong>Nick from the Grunt AI founding team</strong>, and I wanted to personally welcome you to our family! 🌟' +
                '</p>' +
                '<div style="background: #fef3c7; border-left: 5px solid #f59e0b; padding: 25px; border-radius: 10px; margin: 30px 0;">' +
                '<p style="margin: 0; color: #92400e; font-size: 16px; line-height: 1.6; font-style: italic;">' +
                '<strong>"You just made an INCREDIBLE decision!"</strong> 🎊<br><br>' +
                'Seriously, ' + customerData.firstName + ' - choosing our AI Sales Agent puts you in the top 1% of business owners who are serious about explosive growth. I\'m genuinely excited to help you transform your business!' +
                '</p>' +
                '</div>' +
                '<div style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%); color: white; padding: 30px; border-radius: 16px; margin: 30px 0;">' +
                '<h3 style="margin: 0 0 20px 0; font-size: 22px; font-weight: 700; text-align: center;">🔥 Why Our Customers LOVE Us:</h3>' +
                '<div style="margin-bottom: 15px; background: rgba(255,255,255,0.15); padding: 18px; border-radius: 12px;">' +
                '<div style="font-size: 18px; font-weight: 700; margin-bottom: 8px;">🤖 Real Conversations - Not Robotic Responses</div>' +
                '<div style="font-size: 14px; opacity: 0.95; line-height: 1.5;">Your AI will sound exactly like your best salesperson - natural, engaging, and genuinely helpful to every customer.</div>' +
                '</div>' +
                '<div style="margin-bottom: 15px; background: rgba(255,255,255,0.15); padding: 18px; border-radius: 12px;">' +
                '<div style="font-size: 18px; font-weight: 700; margin-bottom: 8px;">📈 3x Higher Conversion Rates Than Traditional Methods</div>' +
                '<div style="font-size: 14px; opacity: 0.95; line-height: 1.5;">Most clients see 200-300% improvement within 30 days. That\'s not a typo - it really works that well!</div>' +
                '</div>' +
                '<div style="margin-bottom: 15px; background: rgba(255,255,255,0.15); padding: 18px; border-radius: 12px;">' +
                '<div style="font-size: 18px; font-weight: 700; margin-bottom: 8px;">⏰ 24/7 Availability - Never Miss Another Lead</div>' +
                '<div style="font-size: 14px; opacity: 0.95; line-height: 1.5;">While your competitors sleep, your AI is capturing and converting leads. It\'s like having your best salesperson work around the clock!</div>' +
                '</div>' +
                '<div style="background: rgba(255,255,255,0.15); padding: 18px; border-radius: 12px;">' +
                '<div style="font-size: 18px; font-weight: 700; margin-bottom: 8px;">🎯 Industry-Specific Expertise</div>' +
                '<div style="font-size: 14px; opacity: 0.95; line-height: 1.5;">We understand your industry inside and out. Your AI comes pre-trained with proven conversation patterns that convert.</div>' +
                '</div>' +
                '</div>' +
                '<div style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: white; padding: 25px; border-radius: 16px; margin: 30px 0; text-align: center;">' +
                '<h3 style="margin: 0 0 15px 0; font-size: 20px; font-weight: 700;">💫 Fun Fact That Will BLOW Your Mind!</h3>' +
                '<p style="margin: 0; font-size: 18px; line-height: 1.6;">' +
                'Our AI agents have already helped businesses close over <strong style="font-size: 24px; color: #fef3c7;">10,000+ deals</strong> this year alone! 🤯<br><br>' +
                '<em style="font-size: 16px; opacity: 0.95;">"I went from struggling to hit my monthly goals to exceeding them by 250% in just 6 weeks!" - Sarah K.</em>' +
                '</p>' +
                '</div>' +
                '<div style="background: #f0f9ff; border: 3px solid #3b82f6; border-radius: 16px; padding: 30px; margin: 30px 0;">' +
                '<h3 style="color: #1e40af; margin: 0 0 20px 0; font-size: 22px; font-weight: 700; text-align: center;">🚀 Here\'s What Happens Next (Get Ready!):</h3>' +
                '<div style="margin-bottom: 20px; background: white; padding: 20px; border-radius: 12px; border-left: 5px solid #3b82f6;">' +
                '<div style="font-size: 18px; font-weight: 700; color: #1e40af; margin-bottom: 8px;">📞 Personal Setup Call (Within Hours!)</div>' +
                '<div style="color: #374151; font-size: 14px; line-height: 1.6;">I personally review every new customer setup. Our AI specialist will call you to understand your business and configure everything perfectly for YOUR specific needs.</div>' +
                '</div>' +
                '<div style="margin-bottom: 20px; background: white; padding: 20px; border-radius: 12px; border-left: 5px solid #10b981;">' +
                '<div style="font-size: 18px; font-weight: 700; color: #065f46; margin-bottom: 8px;">⚙️ Custom AI Configuration</div>' +
                '<div style="color: #374151; font-size: 14px; line-height: 1.6;">We\'ll program your AI with your specific services, pricing, conversation style, and industry expertise. It will sound exactly like YOU want it to sound.</div>' +
                '</div>' +
                '<div style="margin-bottom: 20px; background: white; padding: 20px; border-radius: 12px; border-left: 5px solid #f59e0b;">' +
                '<div style="font-size: 18px; font-weight: 700; color: #92400e; margin-bottom: 8px;">🎓 Complete Training & Support</div>' +
                '<div style="color: #374151; font-size: 14px; line-height: 1.6;">We don\'t just set it up and leave you hanging. You\'ll get complete training and ongoing support until you\'re 100% confident and seeing amazing results.</div>' +
                '</div>' +
                '<div style="background: white; padding: 20px; border-radius: 12px; border-left: 5px solid #8b5cf6;">' +
                '<div style="font-size: 18px; font-weight: 700; color: #6b21a8; margin-bottom: 8px;">🚀 Go Live & Start Converting Like Crazy!</div>' +
                '<div style="color: #374151; font-size: 14px; line-height: 1.6;">Watch your phone blow up with qualified leads and your conversion rates go through the roof. This is where the magic happens!</div>' +
                '</div>' +
                '</div>' +
                '<div style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); color: white; padding: 25px; border-radius: 16px; margin: 30px 0;">' +
                '<h3 style="margin: 0 0 15px 0; font-size: 20px; font-weight: 700; text-align: center;">💡 PRO TIP from Nick:</h3>' +
                '<p style="margin: 0; font-size: 16px; line-height: 1.7; text-align: center;">' +
                'Before our call, start thinking about your <em>most common customer questions and objections</em>. We\'ll use these to create perfect responses that turn inquiries into sales automatically! 🎯<br><br>' +
                '<strong>The more specific you are, the better your results will be!</strong>' +
                '</p>' +
                '</div>' +
                '<div style="background: #ecfdf5; border: 2px solid #10b981; border-radius: 16px; padding: 30px; margin: 30px 0; text-align: center;">' +
                '<p style="color: #374151; margin: 0 0 20px 0; font-size: 16px; line-height: 1.7;">' +
                'Have any questions before our setup call? Just reply to this email - <strong>I read every single one personally</strong> and love hearing from our customers! 📧' +
                '</p>' +
                '<p style="color: #065f46; margin: 0; font-size: 18px; line-height: 1.6; font-weight: 600;">' +
                'I\'m genuinely excited to help you transform your business! 🚀' +
                '</p>' +
                '</div>' +
                '<div style="text-align: center; margin: 40px 0;">' +
                '<div style="background: linear-gradient(135deg, #1f2937 0%, #111827 100%); color: white; padding: 25px 35px; border-radius: 16px; display: inline-block;">' +
                '<p style="margin: 0 0 10px 0; font-size: 20px; font-weight: 700;">Nick 🤝</p>' +
                '<p style="margin: 0; font-size: 16px; opacity: 0.9;">Co-Founder, Grunt AI</p>' +
                '<p style="margin: 15px 0 0 0; font-size: 14px; opacity: 0.7; font-style: italic;">' +
                'P.S. Feel free to connect with me on LinkedIn - I love hearing directly from our customers and sharing success stories! 😊' +
                '</p>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '<div style="background: linear-gradient(135deg, #1f2937 0%, #111827 100%); color: white; padding: 30px; text-align: center;">' +
                '<p style="margin: 0 0 10px 0; font-size: 18px; font-weight: 600;">🌟 Grunt AI - Revolutionizing Business Communication 🌟</p>' +
                '<p style="margin: 0; font-size: 14px; opacity: 0.8;">' +
                'One conversation at a time, one success story at a time 💬<br>' +
                '<em>Your success is genuinely our success!</em>' +
                '</p>' +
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

  // Founders welcome email endpoint - Using the SAME comprehensive format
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
          subject: '🚀 Welcome to the Future, ' + (customerData?.firstName || 'there') + '! 🎉',
          html: '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f8fafc;">' +
                '<div style="background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.1);">' +
                '<div style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%); color: white; padding: 40px 30px; text-align: center;">' +
                '<h1 style="margin: 0 0 15px 0; font-size: 32px; font-weight: 800;">🎉 Welcome to the Future, ' + (customerData?.firstName || 'there') + '! 🎉</h1>' +
                '<p style="margin: 0; font-size: 18px; opacity: 0.95;">A personal note from your new partner in success</p>' +
                '</div>' +
                '<div style="padding: 40px 30px;">' +
                '<div style="text-align: center; margin-bottom: 30px;">' +
                '<h2 style="font-size: 24px; color: #1f2937; margin: 0 0 15px 0; font-weight: 700;">Hey ' + (customerData?.firstName || 'there') + '! 👋</h2>' +
                '<div style="width: 80px; height: 4px; background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%); margin: 0 auto; border-radius: 2px;"></div>' +
                '</div>' +
                '<p style="font-size: 18px; color: #374151; line-height: 1.7; margin-bottom: 25px; text-align: center;">' +
                'This is <strong>Nick from the Grunt AI founding team</strong>, and I wanted to personally welcome you to our family! 🌟' +
                '</p>' +
                '<div style="background: #fef3c7; border-left: 5px solid #f59e0b; padding: 25px; border-radius: 10px; margin: 30px 0;">' +
                '<p style="margin: 0; color: #92400e; font-size: 16px; line-height: 1.6; font-style: italic;">' +
                '<strong>"You just made an INCREDIBLE decision!"</strong> 🎊<br><br>' +
                'Seriously, ' + (customerData?.firstName || '') + ' - choosing our AI Sales Agent puts you in the top 1% of business owners who are serious about explosive growth. I\'m genuinely excited to help you transform your business!' +
                '</p>' +
                '</div>' +
                '<div style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%); color: white; padding: 30px; border-radius: 16px; margin: 30px 0;">' +
                '<h3 style="margin: 0 0 20px 0; font-size: 22px; font-weight: 700; text-align: center;">🔥 Why Our Customers LOVE Us:</h3>' +
                '<div style="margin-bottom: 15px; background: rgba(255,255,255,0.15); padding: 18px; border-radius: 12px;">' +
                '<div style="font-size: 18px; font-weight: 700; margin-bottom: 8px;">🤖 Real Conversations - Not Robotic Responses</div>' +
                '<div style="font-size: 14px; opacity: 0.95; line-height: 1.5;">Your AI will sound exactly like your best salesperson - natural, engaging, and genuinely helpful to every customer.</div>' +
                '</div>' +
                '<div style="margin-bottom: 15px; background: rgba(255,255,255,0.15); padding: 18px; border-radius: 12px;">' +
                '<div style="font-size: 18px; font-weight: 700; margin-bottom: 8px;">📈 3x Higher Conversion Rates Than Traditional Methods</div>' +
                '<div style="font-size: 14px; opacity: 0.95; line-height: 1.5;">Most clients see 200-300% improvement within 30 days. That\'s not a typo - it really works that well!</div>' +
                '</div>' +
                '<div style="margin-bottom: 15px; background: rgba(255,255,255,0.15); padding: 18px; border-radius: 12px;">' +
                '<div style="font-size: 18px; font-weight: 700; margin-bottom: 8px;">⏰ 24/7 Availability - Never Miss Another Lead</div>' +
                '<div style="font-size: 14px; opacity: 0.95; line-height: 1.5;">While your competitors sleep, your AI is capturing and converting leads. It\'s like having your best salesperson work around the clock!</div>' +
                '</div>' +
                '<div style="background: rgba(255,255,255,0.15); padding: 18px; border-radius: 12px;">' +
                '<div style="font-size: 18px; font-weight: 700; margin-bottom: 8px;">🎯 Industry-Specific Expertise</div>' +
                '<div style="font-size: 14px; opacity: 0.95; line-height: 1.5;">We understand your industry inside and out. Your AI comes pre-trained with proven conversation patterns that convert.</div>' +
                '</div>' +
                '</div>' +
                '<div style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: white; padding: 25px; border-radius: 16px; margin: 30px 0; text-align: center;">' +
                '<h3 style="margin: 0 0 15px 0; font-size: 20px; font-weight: 700;">💫 Fun Fact That Will BLOW Your Mind!</h3>' +
                '<p style="margin: 0; font-size: 18px; line-height: 1.6;">' +
                'Our AI agents have already helped businesses close over <strong style="font-size: 24px; color: #fef3c7;">10,000+ deals</strong> this year alone! 🤯<br><br>' +
                '<em style="font-size: 16px; opacity: 0.95;">"I went from struggling to hit my monthly goals to exceeding them by 250% in just 6 weeks!" - Sarah K.</em>' +
                '</p>' +
                '</div>' +
                '<div style="background: #f0f9ff; border: 3px solid #3b82f6; border-radius: 16px; padding: 30px; margin: 30px 0;">' +
                '<h3 style="color: #1e40af; margin: 0 0 20px 0; font-size: 22px; font-weight: 700; text-align: center;">🚀 Here\'s What Happens Next (Get Ready!):</h3>' +
                '<div style="margin-bottom: 20px; background: white; padding: 20px; border-radius: 12px; border-left: 5px solid #3b82f6;">' +
                '<div style="font-size: 18px; font-weight: 700; color: #1e40af; margin-bottom: 8px;">📞 Personal Setup Call (Within Hours!)</div>' +
                '<div style="color: #374151; font-size: 14px; line-height: 1.6;">I personally review every new customer setup. Our AI specialist will call you to understand your business and configure everything perfectly for YOUR specific needs.</div>' +
                '</div>' +
                '<div style="margin-bottom: 20px; background: white; padding: 20px; border-radius: 12px; border-left: 5px solid #10b981;">' +
                '<div style="font-size: 18px; font-weight: 700; color: #065f46; margin-bottom: 8px;">⚙️ Custom AI Configuration</div>' +
                '<div style="color: #374151; font-size: 14px; line-height: 1.6;">We\'ll program your AI with your specific services, pricing, conversation style, and industry expertise. It will sound exactly like YOU want it to sound.</div>' +
                '</div>' +
                '<div style="margin-bottom: 20px; background: white; padding: 20px; border-radius: 12px; border-left: 5px solid #f59e0b;">' +
                '<div style="font-size: 18px; font-weight: 700; color: #92400e; margin-bottom: 8px;">🎓 Complete Training & Support</div>' +
                '<div style="color: #374151; font-size: 14px; line-height: 1.6;">We don\'t just set it up and leave you hanging. You\'ll get complete training and ongoing support until you\'re 100% confident and seeing amazing results.</div>' +
                '</div>' +
                '<div style="background: white; padding: 20px; border-radius: 12px; border-left: 5px solid #8b5cf6;">' +
                '<div style="font-size: 18px; font-weight: 700; color: #6b21a8; margin-bottom: 8px;">🚀 Go Live & Start Converting Like Crazy!</div>' +
                '<div style="color: #374151; font-size: 14px; line-height: 1.6;">Watch your phone blow up with qualified leads and your conversion rates go through the roof. This is where the magic happens!</div>' +
                '</div>' +
                '</div>' +
                '<div style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); color: white; padding: 25px; border-radius: 16px; margin: 30px 0;">' +
                '<h3 style="margin: 0 0 15px 0; font-size: 20px; font-weight: 700; text-align: center;">💡 PRO TIP from Nick:</h3>' +
                '<p style="margin: 0; font-size: 16px; line-height: 1.7; text-align: center;">' +
                'Before our call, start thinking about your <em>most common customer questions and objections</em>. We\'ll use these to create perfect responses that turn inquiries into sales automatically! 🎯<br><br>' +
                '<strong>The more specific you are, the better your results will be!</strong>' +
                '</p>' +
                '</div>' +
                '<div style="background: #ecfdf5; border: 2px solid #10b981; border-radius: 16px; padding: 30px; margin: 30px 0; text-align: center;">' +
                '<p style="color: #374151; margin: 0 0 20px 0; font-size: 16px; line-height: 1.7;">' +
                'Have any questions before our setup call? Just reply to this email - <strong>I read every single one personally</strong> and love hearing from our customers! 📧' +
                '</p>' +
                '<p style="color: #065f46; margin: 0; font-size: 18px; line-height: 1.6; font-weight: 600;">' +
                'I\'m genuinely excited to help you transform your business! 🚀' +
                '</p>' +
                '</div>' +
                '<div style="text-align: center; margin: 40px 0;">' +
                '<div style="background: linear-gradient(135deg, #1f2937 0%, #111827 100%); color: white; padding: 25px 35px; border-radius: 16px; display: inline-block;">' +
                '<p style="margin: 0 0 10px 0; font-size: 20px; font-weight: 700;">Nick 🤝</p>' +
                '<p style="margin: 0; font-size: 16px; opacity: 0.9;">Co-Founder, Grunt AI</p>' +
                '<p style="margin: 15px 0 0 0; font-size: 14px; opacity: 0.7; font-style: italic;">' +
                'P.S. Feel free to connect with me on LinkedIn - I love hearing directly from our customers and sharing success stories! 😊' +
                '</p>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '<div style="background: linear-gradient(135deg, #1f2937 0%, #111827 100%); color: white; padding: 30px; text-align: center;">' +
                '<p style="margin: 0 0 10px 0; font-size: 18px; font-weight: 600;">🌟 Grunt AI - Revolutionizing Business Communication 🌟</p>' +
                '<p style="margin: 0; font-size: 14px; opacity: 0.8;">' +
                'One conversation at a time, one success story at a time 💬<br>' +
                '<em>Your success is genuinely our success!</em>' +
                '</p>' +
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