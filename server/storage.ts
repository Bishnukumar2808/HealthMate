import crypto from "crypto";
import { eq, desc } from "drizzle-orm";
import { db } from "./db";
import {
  users,
  healthMetrics,
  medicalReports,
  emergencyContacts,
  emergencyLogs,
  reminders,
  type User,
  type InsertUser,
  type HealthMetric,
  type InsertHealthMetric,
  type MedicalReport,
  type InsertMedicalReport,
  type EmergencyContact,
  type InsertEmergencyContact,
  type EmergencyLog,
  type InsertEmergencyLog,
  type Reminder,
  type InsertReminder,
} from "@shared/schema";

export interface IStorage {
  // User Management
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Health Metrics
  getHealthMetrics(userId: string): Promise<HealthMetric[]>;
  createHealthMetric(metric: InsertHealthMetric): Promise<HealthMetric>;

  // Medical Reports
  getMedicalReports(userId: string): Promise<MedicalReport[]>;
  createMedicalReport(report: InsertMedicalReport): Promise<MedicalReport>;
  updateMedicalReportStatus(reportId: string, status: string, analysis?: any): Promise<MedicalReport>;

  // Emergency Contacts
  getEmergencyContacts(userId: string): Promise<EmergencyContact[]>;
  createEmergencyContact(contact: InsertEmergencyContact): Promise<EmergencyContact>;
  toggleEmergencyContactAvailability(contactId: string, available: boolean): Promise<EmergencyContact>;

  // Emergency SOS Logs
  getEmergencyLogs(userId: string): Promise<EmergencyLog[]>;
  createEmergencyLog(log: InsertEmergencyLog): Promise<EmergencyLog>;

  // Reminders
  getReminders(userId: string): Promise<Reminder[]>;
  createReminder(reminder: InsertReminder): Promise<Reminder>;
  toggleReminderCompletion(reminderId: string, isCompleted: boolean): Promise<Reminder>;
  deleteReminder(reminderId: string): Promise<void>;
}

// Persistent Storage backed by Postgres pool via Drizzle
export class PgStorage implements IStorage {
  // TODO: Wire up JSON Web Token (JWT) session decoding / auth validations here later
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getHealthMetrics(userId: string): Promise<HealthMetric[]> {
    return await db
      .select()
      .from(healthMetrics)
      .where(eq(healthMetrics.userId, userId))
      .orderBy(healthMetrics.date);
  }

  async createHealthMetric(metric: InsertHealthMetric): Promise<HealthMetric> {
    const [record] = await db.insert(healthMetrics).values(metric).returning();
    return record;
  }

  async getMedicalReports(userId: string): Promise<MedicalReport[]> {
    return await db
      .select()
      .from(medicalReports)
      .where(eq(medicalReports.userId, userId))
      .orderBy(desc(medicalReports.uploadDate));
  }

  async createMedicalReport(report: InsertMedicalReport): Promise<MedicalReport> {
    const [record] = await db.insert(medicalReports).values(report).returning();
    return record;
  }

  async updateMedicalReportStatus(reportId: string, status: string, analysis?: any): Promise<MedicalReport> {
    const [record] = await db
      .update(medicalReports)
      .set({
        status,
        ...(analysis || {}),
        updatedAt: new Date(),
      })
      .where(eq(medicalReports.id, reportId))
      .returning();
    if (!record) throw new Error("Medical report not found");
    return record;
  }

  async getEmergencyContacts(userId: string): Promise<EmergencyContact[]> {
    return await db
      .select()
      .from(emergencyContacts)
      .where(eq(emergencyContacts.userId, userId));
  }

  async createEmergencyContact(contact: InsertEmergencyContact): Promise<EmergencyContact> {
    const [record] = await db.insert(emergencyContacts).values(contact).returning();
    return record;
  }

  async toggleEmergencyContactAvailability(contactId: string, available: boolean): Promise<EmergencyContact> {
    const [record] = await db
      .update(emergencyContacts)
      .set({ available, updatedAt: new Date() })
      .where(eq(emergencyContacts.id, contactId))
      .returning();
    if (!record) throw new Error("Contact card not found");
    return record;
  }

  async getEmergencyLogs(userId: string): Promise<EmergencyLog[]> {
    return await db
      .select()
      .from(emergencyLogs)
      .where(eq(emergencyLogs.userId, userId))
      .orderBy(desc(emergencyLogs.timestamp));
  }

  async createEmergencyLog(log: InsertEmergencyLog): Promise<EmergencyLog> {
    const [record] = await db.insert(emergencyLogs).values(log).returning();
    return record;
  }

  async getReminders(userId: string): Promise<Reminder[]> {
    return await db
      .select()
      .from(reminders)
      .where(eq(reminders.userId, userId))
      .orderBy(reminders.dueDate);
  }

  async createReminder(reminder: InsertReminder): Promise<Reminder> {
    const [record] = await db.insert(reminders).values(reminder).returning();
    return record;
  }

  async toggleReminderCompletion(reminderId: string, isCompleted: boolean): Promise<Reminder> {
    const [record] = await db
      .update(reminders)
      .set({ isCompleted, updatedAt: new Date() })
      .where(eq(reminders.id, reminderId))
      .returning();
    if (!record) throw new Error("Reminder not found");
    return record;
  }

  async deleteReminder(reminderId: string): Promise<void> {
    await db.delete(reminders).where(eq(reminders.id, reminderId));
  }
}

// In-Memory fallback implementation (primarily for local fallback testing)
export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private metrics: Map<string, HealthMetric>;
  private reports: Map<string, MedicalReport>;
  private contacts: Map<string, EmergencyContact>;
  private logs: Map<string, EmergencyLog>;
  private reminders: Map<string, Reminder>;

  constructor() {
    this.users = new Map();
    this.metrics = new Map();
    this.reports = new Map();
    this.contacts = new Map();
    this.logs = new Map();
    this.reminders = new Map();
  }

  // TODO: Wire up JSON Web Token (JWT) session decoding / auth validations here later
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = crypto.randomUUID();
    const user: User = {
      ...insertUser,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async getHealthMetrics(userId: string): Promise<HealthMetric[]> {
    return Array.from(this.metrics.values())
      .filter((m) => m.userId === userId)
      .sort((a, b) => a.date.getTime() - b.date.getTime());
  }

  async createHealthMetric(metric: InsertHealthMetric): Promise<HealthMetric> {
    const id = crypto.randomUUID();
    const record: HealthMetric = {
      ...metric,
      id,
      symptoms: metric.symptoms ?? [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.metrics.set(id, record);
    return record;
  }

  async getMedicalReports(userId: string): Promise<MedicalReport[]> {
    return Array.from(this.reports.values())
      .filter((r) => r.userId === userId)
      .sort((a, b) => b.uploadDate.getTime() - a.uploadDate.getTime());
  }

  async createMedicalReport(report: InsertMedicalReport): Promise<MedicalReport> {
    const id = crypto.randomUUID();
    const record: MedicalReport = {
      ...report,
      id,
      status: report.status || "uploading",
      riskLevel: report.riskLevel || null,
      summary: report.summary || null,
      keyFindings: report.keyFindings || [],
      parameters: report.parameters || null,
      recommendations: report.recommendations || [],
      uploadDate: new Date(),
      updatedAt: new Date(),
    };
    this.reports.set(id, record);
    return record;
  }

  async updateMedicalReportStatus(reportId: string, status: string, analysis?: any): Promise<MedicalReport> {
    const record = this.reports.get(reportId);
    if (!record) throw new Error("Medical report not found");
    const updated = {
      ...record,
      status,
      ...(analysis || {}),
      updatedAt: new Date(),
    };
    this.reports.set(reportId, updated);
    return updated;
  }

  async getEmergencyContacts(userId: string): Promise<EmergencyContact[]> {
    return Array.from(this.contacts.values()).filter((c) => c.userId === userId);
  }

  async createEmergencyContact(contact: InsertEmergencyContact): Promise<EmergencyContact> {
    const id = crypto.randomUUID();
    const record: EmergencyContact = {
      ...contact,
      id,
      available: contact.available ?? true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.contacts.set(id, record);
    return record;
  }

  async toggleEmergencyContactAvailability(contactId: string, available: boolean): Promise<EmergencyContact> {
    const record = this.contacts.get(contactId);
    if (!record) throw new Error("Contact card not found");
    const updated = { ...record, available, updatedAt: new Date() };
    this.contacts.set(contactId, updated);
    return updated;
  }

  async getEmergencyLogs(userId: string): Promise<EmergencyLog[]> {
    return Array.from(this.logs.values())
      .filter((l) => l.userId === userId)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }

  async createEmergencyLog(log: InsertEmergencyLog): Promise<EmergencyLog> {
    const id = crypto.randomUUID();
    const record: EmergencyLog = {
      ...log,
      id,
      status: log.status || "sent",
      timestamp: new Date(),
    };
    this.logs.set(id, record);
    return record;
  }

  async getReminders(userId: string): Promise<Reminder[]> {
    return Array.from(this.reminders.values())
      .filter((r) => r.userId === userId)
      .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime());
  }

  async createReminder(reminder: InsertReminder): Promise<Reminder> {
    const id = crypto.randomUUID();
    const record: Reminder = {
      ...reminder,
      id,
      description: reminder.description ?? null,
      isCompleted: reminder.isCompleted ?? false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.reminders.set(id, record);
    return record;
  }

  async toggleReminderCompletion(reminderId: string, isCompleted: boolean): Promise<Reminder> {
    const record = this.reminders.get(reminderId);
    if (!record) throw new Error("Reminder not found");
    const updated = { ...record, isCompleted, updatedAt: new Date() };
    this.reminders.set(reminderId, updated);
    return updated;
  }

  async deleteReminder(reminderId: string): Promise<void> {
    this.reminders.delete(reminderId);
  }
}

export const storage = new PgStorage();
