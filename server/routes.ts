import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { rateLimit } from "express-rate-limit";
import { storage } from "./storage";
import { log } from "./vite";
import {
  hashPassword,
  comparePasswords,
  signToken,
  requireAuth,
  type AuthenticatedRequest,
} from "./auth";
import {
  REPORT_STATUS,
  EMERGENCY_STATUS,
  CONTACT_TYPES,
  type ContactType,
} from "@shared/schema";

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // Limit each IP to 20 auth requests per window
  message: { message: "Too many authentication attempts. Please try again after 15 minutes." },
  standardHeaders: true,
  legacyHeaders: false,
});

const emergencyLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 10, // Limit each IP to 10 SOS requests per window
  message: { message: "Too many emergency requests. If you are in immediate danger, please dial 911 directly." },
  standardHeaders: true,
  legacyHeaders: false,
});

export async function registerRoutes(app: Express): Promise<Server> {
  // ==========================================
  // 1. Authentication Routes
  // ==========================================
  
  // POST /api/auth/register
  app.post("/api/auth/register", authLimiter, async (req: Request, res: Response) => {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required" });
    }

    const cleanUsername = username.trim();
    if (cleanUsername.length < 3) {
      return res.status(400).json({ message: "Username must be at least 3 characters long" });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters long" });
    }

    try {
      const existingUser = await storage.getUserByUsername(cleanUsername);
      if (existingUser) {
        return res.status(400).json({ message: "Username is already taken" });
      }

      const passwordHash = await hashPassword(password);
      const user = await storage.createUser({
        username: cleanUsername,
        passwordHash,
      });

      const token = signToken({ id: user.id, username: user.username });

      res.cookie("auth_token", token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 24 * 60 * 60 * 1000,
        path: "/",
      });

      const { passwordHash: _, ...safeUser } = user;
      return res.status(201).json(safeUser);
    } catch (err) {
      log(`Register failed for "${cleanUsername}": ${err}`, "auth");
      return res.status(500).json({ message: "Failed to register user" });
    }
  });

  // POST /api/auth/login
  app.post("/api/auth/login", authLimiter, async (req: Request, res: Response) => {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required" });
    }

    const cleanUsername = username.trim();
    try {
      const user = await storage.getUserByUsername(cleanUsername);
      if (!user) {
        log(`Login lookup failed for "${cleanUsername}"`, "auth");
        return res.status(401).json({ message: "Invalid username or password" });
      }

      const isMatch = await comparePasswords(password, user.passwordHash);
      if (!isMatch) {
        log(`Login password check failed for "${cleanUsername}"`, "auth");
        return res.status(401).json({ message: "Invalid username or password" });
      }

      const token = signToken({ id: user.id, username: user.username });

      res.cookie("auth_token", token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 24 * 60 * 60 * 1000,
        path: "/",
      });

      const { passwordHash: _, ...safeUser } = user;
      return res.json(safeUser);
    } catch (err) {
      log(`Login error for "${cleanUsername}": ${err}`, "auth");
      return res.status(500).json({ message: "Failed to authenticate user" });
    }
  });

  // POST /api/auth/logout
  app.post("/api/auth/logout", (_req: Request, res: Response) => {
    res.cookie("auth_token", "", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 0,
      path: "/",
    });
    return res.json({ message: "Logged out successfully" });
  });

  // GET /api/auth/me
  app.get("/api/auth/me", requireAuth, (req: Request, res: Response) => {
    const authReq = req as AuthenticatedRequest;
    const { passwordHash: _, ...safeUser } = authReq.user;
    return res.json(safeUser);
  });

  // ==========================================
  // 2. Metrics API
  // ==========================================

  // GET /api/metrics
  app.get("/api/metrics", requireAuth, async (req: Request, res: Response) => {
    const authReq = req as AuthenticatedRequest;
    const limit = Math.min(parseInt(req.query.limit as string) || 50, 100);

    try {
      const metricsList = await storage.getHealthMetrics(authReq.user.id);
      // Return the most recent metrics matching the limit
      return res.json(metricsList.slice(-limit));
    } catch (err) {
      log(`Failed to fetch metrics: ${err}`, "metrics");
      return res.status(500).json({ message: "Failed to retrieve health metrics" });
    }
  });

  // POST /api/metrics
  app.post("/api/metrics", requireAuth, async (req: Request, res: Response) => {
    const authReq = req as AuthenticatedRequest;
    const { date, score, mood, symptoms } = req.body;

    // Validate inputs
    if (score === undefined || mood === undefined) {
      return res.status(400).json({ message: "Health score and mood ratings are required" });
    }

    const parsedScore = parseInt(score);
    const parsedMood = parseInt(mood);

    if (isNaN(parsedScore) || parsedScore < 0 || parsedScore > 100) {
      return res.status(400).json({ message: "Score must be a number between 0 and 100" });
    }
    if (isNaN(parsedMood) || parsedMood < 1 || parsedMood > 10) {
      return res.status(400).json({ message: "Mood must be a number between 1 and 10" });
    }

    const metricDate = date ? new Date(date) : new Date();
    if (isNaN(metricDate.getTime())) {
      return res.status(400).json({ message: "Invalid date format" });
    }

    const rawSymptoms = Array.isArray(symptoms) ? symptoms : [];

    try {
      const metric = await storage.createHealthMetric({
        userId: authReq.user.id,
        date: metricDate,
        score: parsedScore,
        mood: parsedMood,
        symptoms: rawSymptoms,
      });

      return res.status(201).json(metric);
    } catch (err) {
      log(`Failed to save health metrics: ${err}`, "metrics");
      return res.status(500).json({ message: "Failed to save daily health metric" });
    }
  });

  // ==========================================
  // 3. Medical Reports API
  // ==========================================

  // GET /api/reports
  app.get("/api/reports", requireAuth, async (req: Request, res: Response) => {
    const authReq = req as AuthenticatedRequest;
    const limit = Math.min(parseInt(req.query.limit as string) || 20, 50);

    try {
      const reports = await storage.getMedicalReports(authReq.user.id);
      return res.json(reports.slice(0, limit));
    } catch (err) {
      log(`Failed to retrieve reports: ${err}`, "reports");
      return res.status(500).json({ message: "Failed to retrieve medical reports" });
    }
  });

  // POST /api/reports
  app.post("/api/reports", requireAuth, async (req: Request, res: Response) => {
    const authReq = req as AuthenticatedRequest;
    const { name, type, sizeBytes, fileUrl } = req.body;

    if (!name || !type || sizeBytes === undefined || !fileUrl) {
      return res.status(400).json({ message: "File metadata (name, type, sizeBytes, fileUrl) is required" });
    }

    const parsedBytes = parseInt(sizeBytes);
    if (isNaN(parsedBytes) || parsedBytes < 0) {
      return res.status(400).json({ message: "Invalid file size bytes" });
    }

    try {
      // Insert initial metadata as UPLOADING/ANALYZING
      const report = await storage.createMedicalReport({
        userId: authReq.user.id,
        name,
        type,
        sizeBytes: parsedBytes,
        fileUrl,
        status: REPORT_STATUS.ANALYZING,
      });

      log(`Report uploaded: User ${authReq.user.username} uploaded "${name}" (${parsedBytes} bytes)`, "reports");

      // Trigger simulated background extraction
      setTimeout(async () => {
        try {
          // Pre-defined structured parameters simulating parsed output (clearly demo-oriented)
          const simulatedAnalysis = {
            riskLevel: "medium",
            summary: "Simulated Lab Output: Cholesterol levels show mild elevations. Vitamin D falls below average ranges. All other metrics appear normal.",
            keyFindings: [
              "Total Cholesterol slightly elevated",
              "Vitamin D deficiency detected (Demo simulated output)",
              "All other core blood metrics fall within reference guidelines"
            ],
            parameters: [
              { name: "Total Cholesterol", value: "215", unit: "mg/dL", status: "high", range: "<200" },
              { name: "HDL Cholesterol", value: "52", unit: "mg/dL", status: "normal", range: ">40" },
              { name: "LDL Cholesterol", value: "148", unit: "mg/dL", status: "high", range: "<100" },
              { name: "Vitamin D", value: "19", unit: "ng/mL", status: "low", range: "30-100" },
              { name: "Blood Glucose", value: "92", unit: "mg/dL", status: "normal", range: "70-100" }
            ],
            recommendations: [
              "Monitor dietary fat and cholesterol intake",
              "Increase daily sunlight exposure or consider Vitamin D supplements (consult your doctor)",
              "Routine tracking recommended in 3-6 months"
            ]
          };

          await storage.updateMedicalReportStatus(
            report.id,
            REPORT_STATUS.COMPLETED,
            simulatedAnalysis
          );
          log(`Report processing completed for "${name}" (ID: ${report.id})`, "reports");
        } catch (err) {
          log(`Failed to process simulated report extraction: ${err}`, "reports");
          try {
            await storage.updateMedicalReportStatus(report.id, REPORT_STATUS.ERROR);
          } catch (_) {}
        }
      }, 1500); // 1.5-second processing delay

      return res.status(201).json(report);
    } catch (err) {
      log(`Failed to save report: ${err}`, "reports");
      return res.status(500).json({ message: "Failed to store medical report metadata" });
    }
  });

  // ==========================================
  // 4. Emergency Contacts API
  // ==========================================

  // GET /api/contacts
  app.get("/api/contacts", requireAuth, async (req: Request, res: Response) => {
    const authReq = req as AuthenticatedRequest;

    try {
      const contacts = await storage.getEmergencyContacts(authReq.user.id);
      return res.json(contacts);
    } catch (err) {
      log(`Failed to retrieve contacts: ${err}`, "contacts");
      return res.status(500).json({ message: "Failed to retrieve emergency contacts" });
    }
  });

  // POST /api/contacts
  app.post("/api/contacts", requireAuth, async (req: Request, res: Response) => {
    const authReq = req as AuthenticatedRequest;
    const { name, number, type, available } = req.body;

    if (!name || !number || !type) {
      return res.status(400).json({ message: "Name, phone number, and contact type are required" });
    }

    const validTypes = Object.values(CONTACT_TYPES);
    if (!validTypes.includes(type as ContactType)) {
      return res.status(400).json({ message: `Contact type must be one of: ${validTypes.join(", ")}` });
    }

    const isAvailable = available !== false;

    try {
      const contact = await storage.createEmergencyContact({
        userId: authReq.user.id,
        name: name.trim(),
        number: number.trim(),
        type: type as ContactType,
        available: isAvailable,
      });

      return res.status(201).json(contact);
    } catch (err) {
      log(`Failed to create contact: ${err}`, "contacts");
      return res.status(500).json({ message: "Failed to save emergency contact" });
    }
  });

  // PUT /api/contacts/:id
  app.put("/api/contacts/:id", requireAuth, async (req: Request, res: Response) => {
    const contactId = req.params.id;
    const { available } = req.body;

    if (available === undefined || typeof available !== "boolean") {
      return res.status(400).json({ message: "Availability boolean parameter is required" });
    }

    try {
      const updated = await storage.toggleEmergencyContactAvailability(contactId, available);
      return res.json(updated);
    } catch (err) {
      log(`Failed to toggle contact: ${err}`, "contacts");
      return res.status(500).json({ message: "Failed to update contact status" });
    }
  });

  // ==========================================
  // 5. Emergency SOS Logs API
  // ==========================================

  // GET /api/emergency/logs
  app.get("/api/emergency/logs", requireAuth, async (req: Request, res: Response) => {
    const authReq = req as AuthenticatedRequest;

    try {
      const logs = await storage.getEmergencyLogs(authReq.user.id);
      return res.json(logs);
    } catch (err) {
      log(`Failed to retrieve SOS logs: ${err}`, "emergency");
      return res.status(500).json({ message: "Failed to retrieve emergency logs" });
    }
  });

  // POST /api/emergency/logs
  app.post("/api/emergency/logs", requireAuth, emergencyLimiter, async (req: Request, res: Response) => {
    const authReq = req as AuthenticatedRequest;
    const { type, location, latitude, longitude } = req.body;

    if (!type || !location || latitude === undefined || longitude === undefined) {
      return res.status(400).json({ message: "Alert type, location name, and lat/lng coordinates are required" });
    }

    const latVal = parseFloat(latitude);
    const lngVal = parseFloat(longitude);

    if (isNaN(latVal) || latVal < -90 || latVal > 90) {
      return res.status(400).json({ message: "Latitude must be a valid number between -90 and 90" });
    }
    if (isNaN(lngVal) || lngVal < -180 || lngVal > 180) {
      return res.status(400).json({ message: "Longitude must be a valid number between -180 and 180" });
    }

    try {
      const logRecord = await storage.createEmergencyLog({
        userId: authReq.user.id,
        type: type.trim(),
        location: location.trim(),
        latitude: String(latVal),
        longitude: String(lngVal),
        status: EMERGENCY_STATUS.SENT,
      });

      log(`SOS ALERT triggered by user "${authReq.user.username}" at ${location} (${latVal}, ${lngVal})`, "emergency");
      return res.status(201).json(logRecord);
    } catch (err) {
      log(`SOS triggering failed: ${err}`, "emergency");
      return res.status(500).json({ message: "Failed to log emergency SOS event" });
    }
  });

  // ==========================================
  // 6. Reminders API
  // ==========================================

  // GET /api/reminders
  app.get("/api/reminders", requireAuth, async (req: Request, res: Response) => {
    const authReq = req as AuthenticatedRequest;

    try {
      const remindersList = await storage.getReminders(authReq.user.id);
      return res.json(remindersList);
    } catch (err) {
      log(`Failed to retrieve reminders: ${err}`, "reminders");
      return res.status(500).json({ message: "Failed to retrieve reminders" });
    }
  });

  // POST /api/reminders
  app.post("/api/reminders", requireAuth, async (req: Request, res: Response) => {
    const authReq = req as AuthenticatedRequest;
    const { title, description, dueDate } = req.body;

    if (!title || !dueDate) {
      return res.status(400).json({ message: "Title and due date are required" });
    }

    const parsedDate = new Date(dueDate);
    if (isNaN(parsedDate.getTime())) {
      return res.status(400).json({ message: "Invalid due date format" });
    }

    try {
      const reminder = await storage.createReminder({
        userId: authReq.user.id,
        title: title.trim(),
        description: description ? description.trim() : null,
        dueDate: parsedDate,
        isCompleted: false,
      });

      return res.status(201).json(reminder);
    } catch (err) {
      log(`Failed to create reminder: ${err}`, "reminders");
      return res.status(500).json({ message: "Failed to save reminder" });
    }
  });

  // PUT /api/reminders/:id/complete
  app.put("/api/reminders/:id/complete", requireAuth, async (req: Request, res: Response) => {
    const reminderId = req.params.id;
    const { isCompleted } = req.body;

    if (isCompleted === undefined || typeof isCompleted !== "boolean") {
      return res.status(400).json({ message: "Completion boolean parameter is required" });
    }

    try {
      const updated = await storage.toggleReminderCompletion(reminderId, isCompleted);
      return res.json(updated);
    } catch (err) {
      log(`Failed to update reminder: ${err}`, "reminders");
      return res.status(500).json({ message: "Failed to update reminder status" });
    }
  });

  // DELETE /api/reminders/:id
  app.delete("/api/reminders/:id", requireAuth, async (req: Request, res: Response) => {
    const reminderId = req.params.id;

    try {
      await storage.deleteReminder(reminderId);
      return res.json({ message: "Reminder deleted successfully" });
    } catch (err) {
      log(`Failed to delete reminder: ${err}`, "reminders");
      return res.status(500).json({ message: "Failed to delete reminder" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
