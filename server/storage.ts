import { type User, type InsertUser, type Lead, type InsertLead } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Lead management
  createLead(lead: InsertLead): Promise<Lead>;
  getLeads(page?: number, limit?: number): Promise<{ leads: Lead[], total: number }>;
  getLeadById(id: string): Promise<Lead | undefined>;
  updateLeadStatus(id: string, status: string): Promise<Lead | undefined>;
  searchLeads(filters: {
    name?: string;
    serviceType?: string;
    status?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<Lead[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private leads: Map<string, Lead>;

  constructor() {
    this.users = new Map();
    this.leads = new Map();
    
    // Create default admin user
    this.createUser({
      username: process.env.ADMIN_USERNAME || "admin",
      password: process.env.ADMIN_PASSWORD || "admin123"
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

  async createLead(insertLead: InsertLead): Promise<Lead> {
    const id = randomUUID();
    const lead: Lead = {
      ...insertLead,
      id,
      status: "Novo",
      createdAt: new Date(),
      squareFootage: insertLead.squareFootage || null,
      additionalDetails: insertLead.additionalDetails || null,
      fileName: insertLead.fileName || null,
    };
    this.leads.set(id, lead);
    return lead;
  }

  async getLeads(page = 1, limit = 10): Promise<{ leads: Lead[], total: number }> {
    const allLeads = Array.from(this.leads.values())
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    
    const total = allLeads.length;
    const start = (page - 1) * limit;
    const leads = allLeads.slice(start, start + limit);
    
    return { leads, total };
  }

  async getLeadById(id: string): Promise<Lead | undefined> {
    return this.leads.get(id);
  }

  async updateLeadStatus(id: string, status: string): Promise<Lead | undefined> {
    const lead = this.leads.get(id);
    if (!lead) return undefined;
    
    const updatedLead: Lead = { ...lead, status };
    this.leads.set(id, updatedLead);
    return updatedLead;
  }

  async searchLeads(filters: {
    name?: string;
    serviceType?: string;
    status?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<Lead[]> {
    let filteredLeads = Array.from(this.leads.values());

    if (filters.name) {
      filteredLeads = filteredLeads.filter(lead =>
        lead.fullName.toLowerCase().includes(filters.name!.toLowerCase())
      );
    }

    if (filters.serviceType) {
      filteredLeads = filteredLeads.filter(lead =>
        lead.serviceType === filters.serviceType
      );
    }

    if (filters.status) {
      filteredLeads = filteredLeads.filter(lead =>
        lead.status === filters.status
      );
    }

    if (filters.startDate) {
      const startDate = new Date(filters.startDate);
      filteredLeads = filteredLeads.filter(lead =>
        new Date(lead.createdAt) >= startDate
      );
    }

    if (filters.endDate) {
      const endDate = new Date(filters.endDate);
      filteredLeads = filteredLeads.filter(lead =>
        new Date(lead.createdAt) <= endDate
      );
    }

    return filteredLeads.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }
}

export const storage = new MemStorage();
