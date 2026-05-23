import { pgTable, text, timestamp, integer, boolean, decimal, jsonb, uuid } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Centralized Status Constants & Types
export const REPORT_STATUS = {
  UPLOADING: "uploading",
  ANALYZING: "analyzing",
  COMPLETED: "completed",
  ERROR: "error",
} as const;

export type ReportStatus = typeof REPORT_STATUS[keyof typeof REPORT_STATUS];

export const EMERGENCY_STATUS = {
  SENT: "sent",
  ACKNOWLEDGED: "acknowledged",
  RESOLVED: "resolved",
} as const;

export type EmergencyStatus = typeof EMERGENCY_STATUS[keyof typeof EMERGENCY_STATUS];

export const CONTACT_TYPES = {
  POLICE: "police",
  AMBULANCE: "ambulance",
  FIRE: "fire",
  PERSONAL: "personal",
} as const;

export type ContactType = typeof CONTACT_TYPES[keyof typeof CONTACT_TYPES];

// Users table with secure passwordHash field
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  username: text("username").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  passwordHash: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Daily health metrics for dashboard tracking
export const healthMetrics = pgTable("health_metrics", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  date: timestamp("date").notNull(),
  score: integer("score").notNull(),
  mood: integer("mood").notNull(),
  symptoms: jsonb("symptoms").$type<string[]>().default([]).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type HealthMetric = typeof healthMetrics.$inferSelect;
export type InsertHealthMetric = typeof healthMetrics.$inferInsert;

// Medical reports with byte-sizes and cloud URLs
export const medicalReports = pgTable("medical_reports", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  name: text("name").notNull(),
  type: text("type").notNull(),
  sizeBytes: integer("size_bytes").notNull(),
  fileUrl: text("file_url").notNull(),
  status: text("status").default("uploading").notNull(),
  riskLevel: text("risk_level"),
  summary: text("summary"),
  keyFindings: jsonb("key_findings").$type<string[]>().default([]),
  parameters: jsonb("parameters").$type<any[]>(),
  recommendations: jsonb("recommendations").$type<string[]>().default([]),
  uploadDate: timestamp("upload_date").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type MedicalReport = typeof medicalReports.$inferSelect;
export type InsertMedicalReport = typeof medicalReports.$inferInsert;

// Emergency contacts saved by users
export const emergencyContacts = pgTable("emergency_contacts", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  name: text("name").notNull(),
  number: text("number").notNull(),
  type: text("type").notNull(), // e.g. "police" | "ambulance" | "fire" | "personal"
  available: boolean("available").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type EmergencyContact = typeof emergencyContacts.$inferSelect;
export type InsertEmergencyContact = typeof emergencyContacts.$inferInsert;

// Records of triggered SOS events with geolocation coordinates
export const emergencyLogs = pgTable("emergency_logs", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  type: text("type").notNull(),
  location: text("location").notNull(),
  latitude: decimal("latitude", { precision: 9, scale: 6 }).notNull(),
  longitude: decimal("longitude", { precision: 9, scale: 6 }).notNull(),
  status: text("status").default("sent").notNull(), // "sent" | "acknowledged" | "resolved"
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export type EmergencyLog = typeof emergencyLogs.$inferSelect;
export type InsertEmergencyLog = typeof emergencyLogs.$inferInsert;

// Reminders & care schedules
export const reminders = pgTable("reminders", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  title: text("title").notNull(),
  description: text("description"),
  dueDate: timestamp("due_date").notNull(),
  isCompleted: boolean("is_completed").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Reminder = typeof reminders.$inferSelect;
export type InsertReminder = typeof reminders.$inferInsert;

