import { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { storage } from "./storage";
import { User } from "@shared/schema";

const JWT_SECRET = process.env.JWT_SECRET || "healthmate_dev_fallback_secret_key";
const BCRYPT_ROUNDS = 10;

// Type extension for requests containing verified session users
export interface AuthenticatedRequest extends Request {
  user: User;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, BCRYPT_ROUNDS);
}

export async function comparePasswords(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function signToken(payload: { id: string; username: string }): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "24h" });
}

export function verifyToken(token: string): { id: string; username: string } | null {
  try {
    return jwt.verify(token, JWT_SECRET) as { id: string; username: string };
  } catch (err) {
    return null;
  }
}

// Simple cookie parser helper avoiding external middleware dependency
export function getCookie(req: Request, name: string): string | undefined {
  const cookieHeader = req.headers.cookie;
  if (!cookieHeader) return undefined;
  
  const cookies = cookieHeader.split(";");
  for (const cookie of cookies) {
    const [cookieName, cookieValue] = cookie.trim().split("=");
    if (cookieName === name) {
      return cookieValue;
    }
  }
  return undefined;
}

// Middleware to protect API routes
export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = getCookie(req, "auth_token");
  if (!token) {
    return res.status(401).json({ message: "Authentication required" });
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(401).json({ message: "Invalid or expired session token" });
  }

  try {
    const user = await storage.getUser(decoded.id);
    if (!user) {
      return res.status(401).json({ message: "User session not found" });
    }

    // Attach user to request object
    (req as AuthenticatedRequest).user = user;
    next();
  } catch (err) {
    return res.status(500).json({ message: "Internal server error during authentication" });
  }
}
