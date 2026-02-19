import { type User, type InsertUser, type DemoScenario, type InsertDemoScenario, type Lead, type InsertLead, type Consultation, type InsertConsultation, type PricingPlan, type InsertPricingPlan, type JobApplication, type InsertJobApplication, users, demoScenarios, leads, consultations, pricingPlans, jobApplications } from "@shared/schema";
import { db } from "./db";
import { eq, asc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getDemoScenarios(type?: string): Promise<DemoScenario[]>;
  createDemoScenario(scenario: InsertDemoScenario): Promise<DemoScenario>;
  createLead(lead: InsertLead): Promise<Lead>;
  getLeads(): Promise<Lead[]>;
  createConsultation(consultation: InsertConsultation): Promise<Consultation>;
  getConsultations(): Promise<Consultation[]>;
  getPricingPlans(): Promise<PricingPlan[]>;
  createPricingPlan(plan: InsertPricingPlan): Promise<PricingPlan>;
  createJobApplication(application: InsertJobApplication): Promise<JobApplication>;
}



export class DatabaseStorage implements IStorage {
  constructor() {
    this.initializeDemoScenarios();
    this.initializePricingPlans();
  }

  private async initializeDemoScenarios() {
    // Check if scenarios already exist
    const existingScenarios = await db.select().from(demoScenarios).limit(1);
    if (existingScenarios.length > 0) {
      return; // Already initialized
    }

    const scenarios: InsertDemoScenario[] = [
      {
        type: "inbound",
        scenario: "implant-cost",
        userMessage: "How much does a dental implant cost?",
        agentResponses: [
          "Hello! Thank you for your interest in dental implants. 😊",
          "Dental implants are an excellent long-term solution for missing teeth. Our implant treatment ranges from $1,200 to $2,500 depending on your specific needs.",
          "This includes the implant, abutment, and crown. We also offer flexible payment plans starting at $99/month.",
          "Would you like to schedule a FREE consultation to get a personalized treatment plan and exact pricing? We have availability this week! 📅"
        ] as string[]
      },
      {
        type: "inbound",
        scenario: "teeth-whitening",
        userMessage: "Do you offer teeth whitening and what's the price?",
        agentResponses: [
          "Hi there! Yes, we offer professional teeth whitening treatments! ✨",
          "We have two options: In-office whitening ($299) gives you 3-8 shades whiter in just one visit, or take-home trays ($199) for gradual whitening over 2 weeks.",
          "Our in-office treatment is perfect if you have an event coming up - you'll see dramatic results immediately!",
          "Would you prefer to book a consultation to discuss which option is best for you? I can check our availability right now! 😊"
        ] as string[]
      },
      {
        type: "inbound",
        scenario: "emergency",
        userMessage: "I have severe tooth pain, can I get an appointment today?",
        agentResponses: [
          "I'm so sorry you're experiencing severe tooth pain! 😟 Let me help you right away.",
          "We absolutely can see you today for an emergency appointment. Dr. Smith has an opening at 2:30 PM.",
          "For severe pain, we typically do an examination ($75), X-rays if needed ($45), and can provide immediate pain relief.",
          "Can I book that 2:30 PM slot for you? I'll just need your name and phone number to confirm the appointment. The sooner we see you, the sooner we can relieve your pain! 🦷"
        ] as string[]
      },
      {
        type: "outbound",
        scenario: "crown-followup",
        agentResponses: [
          "Hi [name]! This is Sarah from Bright Smile Dental Clinic. Hope you're doing well! 😊",
          "I noticed from our records that Dr. Johnson recommended a crown treatment for your upper molar a few months ago. How has that tooth been feeling lately?",
          "I understand - that discomfort won't go away on its own and might get worse over time. The good news is we can take care of it quickly!",
          "We actually have a special offer this month - 20% off crown treatments, which would save you $300. Plus we can schedule you this week to get it resolved before it becomes an emergency.",
          "Would tomorrow at 3 PM or Friday at 10 AM work better for you? I can hold the spot while we finish our conversation! 📅"
        ] as string[]
      },
      {
        type: "outbound",
        scenario: "cleaning-reminder",
        agentResponses: [
          "Hello [name]! This is Alex from Bright Smile Dental. Hope you're having a great day! 😊",
          "I'm reaching out because it's been over 6 months since your last cleaning, and we want to help you maintain that beautiful smile!",
          "Regular cleanings prevent cavities and gum disease - plus we can catch any issues early before they become expensive problems.",
          "We have a special this month: comprehensive cleaning + exam for just $89 (normally $150). Would you prefer morning or afternoon appointments?",
          "I can book you in as early as tomorrow! What works best for your schedule? 📅"
        ]
      },
      {
        type: "outbound",
        scenario: "treatment-plan",
        agentResponses: [
          "Hi [name]! This is Maria from Bright Smile Dental. I hope you're doing well! 😊",
          "Dr. Williams asked me to follow up on the treatment plan we discussed for your dental health. I know it's a big decision!",
          "The good news is that we've helped hundreds of patients with similar needs, and the results are always life-changing.",
          "We're offering 0% financing for 12 months on comprehensive treatment plans this quarter, which makes it very affordable at just $127/month.",
          "Would you like to schedule a quick 15-minute call with Dr. Williams to answer any remaining questions? She has time this afternoon! 📞"
        ]
      }
    ];

    await db.insert(demoScenarios).values(scenarios);
  }

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async getDemoScenarios(type?: string): Promise<DemoScenario[]> {
    if (type) {
      return await db.select().from(demoScenarios).where(eq(demoScenarios.type, type));
    }
    return await db.select().from(demoScenarios);
  }

  async createDemoScenario(insertScenario: InsertDemoScenario): Promise<DemoScenario> {
    const [scenario] = await db
      .insert(demoScenarios)
      .values(insertScenario)
      .returning();
    return scenario;
  }

  async createLead(insertLead: InsertLead): Promise<Lead> {
    const [lead] = await db
      .insert(leads)
      .values(insertLead)
      .returning();
    return lead;
  }

  async getLeads(): Promise<Lead[]> {
    return await db.select().from(leads);
  }

  async createConsultation(insertConsultation: InsertConsultation & { zoomMeetingId?: string; zoomJoinUrl?: string; zoomStartUrl?: string; zoomPassword?: string }): Promise<Consultation> {
    const [consultation] = await db
      .insert(consultations)
      .values(insertConsultation)
      .returning();
    return consultation;
  }

  async getConsultations(): Promise<Consultation[]> {
    return await db.select().from(consultations);
  }

  async getPricingPlans(): Promise<PricingPlan[]> {
    return await db.select().from(pricingPlans).where(eq(pricingPlans.active, true)).orderBy(asc(pricingPlans.displayOrder));
  }

  async createPricingPlan(insertPlan: InsertPricingPlan): Promise<PricingPlan> {
    const [plan] = await db
      .insert(pricingPlans)
      .values(insertPlan)
      .returning();
    return plan;
  }

  async createJobApplication(insertApplication: InsertJobApplication): Promise<JobApplication> {
    const [application] = await db
      .insert(jobApplications)
      .values(insertApplication)
      .returning();
    return application;
  }

  private async initializePricingPlans() {
    // Check if pricing plans already exist
    const existingPlans = await db.select().from(pricingPlans).limit(1);
    if (existingPlans.length > 0) {
      return; // Already initialized
    }

    const plans: InsertPricingPlan[] = [
      {
        titleKey: "plan-basic-title",
        price: "99",
        originalPrice: "199",
        periodKey: "plan-basic-period",
        features: [
          "plan-basic-feature-1",
          "plan-basic-feature-2", 
          "plan-basic-feature-3",
          "plan-basic-feature-4",
          "plan-basic-feature-5",
          "plan-basic-feature-6",
        ] as string[],
        ctaKey: "plan-basic-cta",
        variant: "secondary",
        popular: false,
        displayOrder: 1,
        active: true,
      },
      {
        titleKey: "plan-pro-title",
        price: "199",
        originalPrice: "399", 
        periodKey: "plan-pro-period",
        features: [
          "plan-pro-feature-1",
          "plan-pro-feature-2",
          "plan-pro-feature-3",
          "plan-pro-feature-4",
          "plan-pro-feature-5",
          "plan-pro-feature-6",
          "plan-pro-feature-7",
          "plan-pro-feature-8",
        ] as string[],
        ctaKey: "plan-pro-cta",
        variant: "default",
        popular: true,
        displayOrder: 2,
        active: true,
      },
      {
        titleKey: "plan-custom-title",
        price: null,
        originalPrice: null,
        periodKey: "plan-custom-period",
        features: [
          "plan-custom-feature-1",
          "plan-custom-feature-2",
          "plan-custom-feature-3",
          "plan-custom-feature-4",
          "plan-custom-feature-5",
          "plan-custom-feature-6",
          "plan-custom-feature-7",
          "plan-custom-feature-8",
          "plan-custom-feature-9",
        ] as string[],
        ctaKey: "plan-custom-cta",
        variant: "secondary",
        contactForPricing: true,
        displayOrder: 3,
        active: true,
      },
    ];

    try {
      await db.insert(pricingPlans).values(plans);
      console.log('Pricing plans initialized successfully');
    } catch (error) {
      console.error('Failed to initialize pricing plans:', error);
    }
  }
}

export const storage = new DatabaseStorage();
