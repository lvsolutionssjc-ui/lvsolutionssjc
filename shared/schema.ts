import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const leads = pgTable("leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fullName: text("full_name").notNull(),
  whatsapp: text("whatsapp").notNull(),
  serviceType: text("service_type").notNull(),
  squareFootage: text("square_footage"),
  additionalDetails: text("additional_details"),
  fileName: text("file_name"),
  status: text("status").notNull().default("Novo"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertLeadSchema = createInsertSchema(leads).pick({
  fullName: true,
  whatsapp: true,
  serviceType: true,
  squareFootage: true,
  additionalDetails: true,
  fileName: true,
});

export const updateLeadStatusSchema = z.object({
  status: z.enum(["Novo", "Em contato", "Convertido"]),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Lead = typeof leads.$inferSelect;
export type InsertLead = z.infer<typeof insertLeadSchema>;
export type UpdateLeadStatus = z.infer<typeof updateLeadStatusSchema>;
