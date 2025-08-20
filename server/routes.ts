import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLeadSchema, updateLeadStatusSchema } from "@shared/schema";
import multer from "multer";
import path from "path";
import fs from "fs";

// Configure multer for file uploads
const uploadsDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const upload = multer({
  dest: uploadsDir,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedMimes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF, JPG, and PNG files are allowed.'));
    }
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Create new quote/lead
  app.post("/api/orcamento", upload.single('projectFile'), async (req, res) => {
    try {
      const leadData = insertLeadSchema.parse(req.body);
      
      // Add file name if file was uploaded
      if (req.file) {
        leadData.fileName = req.file.originalname;
      }
      
      const lead = await storage.createLead(leadData);
      res.json({ success: true, lead });
    } catch (error) {
      console.error('Error creating lead:', error);
      res.status(400).json({ 
        success: false, 
        message: error instanceof Error ? error.message : "Invalid data provided" 
      });
    }
  });

  // Get all leads with pagination
  app.get("/api/leads", async (req, res) => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      
      const result = await storage.getLeads(page, limit);
      res.json(result);
    } catch (error) {
      console.error('Error fetching leads:', error);
      res.status(500).json({ message: "Error fetching leads" });
    }
  });

  // Search/filter leads
  app.get("/api/leads/search", async (req, res) => {
    try {
      const filters = {
        name: req.query.name as string,
        serviceType: req.query.serviceType as string,
        status: req.query.status as string,
        startDate: req.query.startDate as string,
        endDate: req.query.endDate as string,
      };
      
      const leads = await storage.searchLeads(filters);
      res.json(leads);
    } catch (error) {
      console.error('Error searching leads:', error);
      res.status(500).json({ message: "Error searching leads" });
    }
  });

  // Get single lead by ID
  app.get("/api/lead/:id", async (req, res) => {
    try {
      const lead = await storage.getLeadById(req.params.id);
      if (!lead) {
        return res.status(404).json({ message: "Lead not found" });
      }
      res.json(lead);
    } catch (error) {
      console.error('Error fetching lead:', error);
      res.status(500).json({ message: "Error fetching lead" });
    }
  });

  // Update lead status
  app.put("/api/lead/:id", async (req, res) => {
    try {
      const { status } = updateLeadStatusSchema.parse(req.body);
      const lead = await storage.updateLeadStatus(req.params.id, status);
      
      if (!lead) {
        return res.status(404).json({ message: "Lead not found" });
      }
      
      res.json({ success: true, lead });
    } catch (error) {
      console.error('Error updating lead:', error);
      res.status(400).json({ 
        message: error instanceof Error ? error.message : "Invalid data provided" 
      });
    }
  });

  // Admin authentication
  app.post("/api/admin/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      const adminUsername = process.env.ADMIN_USERNAME || "admin";
      const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
      
      if (username === adminUsername && password === adminPassword) {
        res.json({ success: true, message: "Authentication successful" });
      } else {
        res.status(401).json({ success: false, message: "Invalid credentials" });
      }
    } catch (error) {
      console.error('Error during login:', error);
      res.status(500).json({ message: "Authentication error" });
    }
  });

  // Export leads as CSV
  app.get("/api/leads/export/csv", async (req, res) => {
    try {
      const { leads } = await storage.getLeads(1, 1000); // Get all leads
      
      const csvHeader = "Nome,WhatsApp,Serviço,Metragem,Status,Data/Hora,Detalhes,Arquivo\n";
      const csvRows = leads.map(lead => {
        const row = [
          lead.fullName,
          lead.whatsapp,
          lead.serviceType,
          lead.squareFootage || '',
          lead.status,
          new Date(lead.createdAt).toLocaleString('pt-BR'),
          (lead.additionalDetails || '').replace(/,/g, ';'),
          lead.fileName || ''
        ];
        return row.map(field => `"${field}"`).join(',');
      }).join('\n');
      
      const csvContent = csvHeader + csvRows;
      
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename=leads.csv');
      res.send(csvContent);
    } catch (error) {
      console.error('Error exporting CSV:', error);
      res.status(500).json({ message: "Error exporting data" });
    }
  });

  // Get dashboard stats
  app.get("/api/admin/stats", async (req, res) => {
    try {
      const { leads } = await storage.getLeads(1, 1000);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      const stats = {
        totalLeads: leads.length,
        todayLeads: leads.filter(lead => new Date(lead.createdAt) >= today).length,
        contactingLeads: leads.filter(lead => lead.status === "Em contato").length,
        convertedLeads: leads.filter(lead => lead.status === "Convertido").length,
      };
      
      res.json(stats);
    } catch (error) {
      console.error('Error fetching stats:', error);
      res.status(500).json({ message: "Error fetching statistics" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
