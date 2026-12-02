import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import { getSessionUser } from "@/lib/auth";
import User from "@/models/User";
import { hashPassword } from "@/lib/auth";
export async function GET() { const u = await getSessionUser(); if (!u || !["admin","super-admin"].includes(u.role)) return json({ error: "Forbidden" }, 403); await db(); return json({ users: await User.find().sort({ createdAt: -1 }).lean() }); }
export async function POST(req: NextRequest) {
  const u = await getSessionUser(); if (!u || u.role !== "super-admin") return json({ error: "Only super admin can create staff" }, 403);
  await db(); const { name, email, phone, password, role } = await req.json();
  if (!["admin","super-admin"].includes(role)) return json({ error: "Staff role must be admin" }, 400);
  const user = await User.create({ name, email, phone: phone || "01700000000", passwordHash: await hashPassword(password || "Admin123"), role });
  return json({ user }, 201);
}
