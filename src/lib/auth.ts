import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { connectDB } from "./db";
import User from "@/models/User";
export const COOKIE_NAME = "homecare_token";
export type Role = "customer" | "provider" | "admin" | "super-admin";
export interface SessionUser { id: string; name: string; email: string; phone?: string; role: Role; }
export function signToken(u: SessionUser) {
  return jwt.sign(u, process.env.JWT_SECRET || "dev-secret-change-me", { expiresIn: "7d" });
}
export function verifyToken(token: string): SessionUser | null {
  try { return jwt.verify(token, process.env.JWT_SECRET || "dev-secret-change-me") as SessionUser; } catch { return null; }
}
export async function getSessionUser(): Promise<SessionUser | null> {
  const token = cookies().get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}
export async function requireRole(...roles: Role[]): Promise<SessionUser> {
  const u = await getSessionUser();
  if (!u) throw new Error("Unauthorized");
  if (!roles.includes(u.role)) throw new Error("Forbidden");
  return u;
}
export async function hashPassword(p: string) { return bcrypt.hash(p, 12); }
export async function checkPassword(p: string, h: string) { return bcrypt.compare(p, h); }
export async function getUserById(id: string) { await connectDB(); return User.findById(id).lean(); }
