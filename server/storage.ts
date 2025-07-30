import { type User, type InsertUser, type DemoScenario, type InsertDemoScenario, type Lead, type InsertLead } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getDemoScenarios(type?: string): Promise<DemoScenario[]>;
  createDemoScenario(scenario: InsertDemoScenario): Promise<DemoScenario>;
  createLead(lead: InsertLead): Promise<Lead>;
  getLeads(): Promise<Lead[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private demoScenarios: Map<string, DemoScenario>;
  private leads: Map<string, Lead>;

  constructor() {
    this.users = new Map();
    this.demoScenarios = new Map();
    this.leads = new Map();
    this.initializeDemoScenarios();
  }

  private initializeDemoScenarios() {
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
        ]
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
        ]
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
        ]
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
        ]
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

    scenarios.forEach(scenario => {
      const id = randomUUID();
      this.demoScenarios.set(id, {
        ...scenario,
        userMessage: scenario.userMessage || null,
        id,
        createdAt: new Date(),
      });
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getDemoScenarios(type?: string): Promise<DemoScenario[]> {
    const scenarios = Array.from(this.demoScenarios.values());
    if (type) {
      return scenarios.filter(scenario => scenario.type === type);
    }
    return scenarios;
  }

  async createDemoScenario(insertScenario: InsertDemoScenario): Promise<DemoScenario> {
    const id = randomUUID();
    const scenario: DemoScenario = {
      ...insertScenario,
      userMessage: insertScenario.userMessage || null,
      id,
      createdAt: new Date(),
    };
    this.demoScenarios.set(id, scenario);
    return scenario;
  }

  async createLead(insertLead: InsertLead): Promise<Lead> {
    const id = randomUUID();
    const lead: Lead = {
      ...insertLead,
      email: insertLead.email || null,
      phone: insertLead.phone || null,
      demoType: insertLead.demoType || null,
      scenario: insertLead.scenario || null,
      language: insertLead.language || "en",
      id,
      createdAt: new Date(),
    };
    this.leads.set(id, lead);
    return lead;
  }

  async getLeads(): Promise<Lead[]> {
    return Array.from(this.leads.values());
  }
}

export const storage = new MemStorage();
