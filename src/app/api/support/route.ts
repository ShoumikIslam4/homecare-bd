import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import { getSessionUser } from "@/lib/auth";
import { ticketSchema } from "@/lib/validation";
import SupportTicket from "@/models/SupportTicket";
import SupportMessage from "@/models/SupportMessage";
import crypto from "crypto";
export async function GET() { const u = await getSessionUser(); if (!u) return json({ error: "Unauthorized" }, 401); await db(); const filter: any = u.role === "customer" ? { customerId: u.id } : {}; return json({ tickets: await SupportTicket.find(filter).sort({ createdAt: -1 }).lean() }); }
export async function POST(req: NextRequest) {
  const u = await getSessionUser(); if (!u) return json({ error: "Unauthorized" }, 401);
  await db(); const parsed = ticketSchema.safeParse(await req.json().catch(()=>({}))); if (!parsed.success) return json({ error: parsed.error.issues[0].message }, 400);
  const ticket = await SupportTicket.create({ ticketNo: `TKT-${crypto.randomBytes(3).toString("hex").toUpperCase()}`, customerId: u.id, subject: parsed.data.subject, category: parsed.data.category });
  await SupportMessage.create({ ticketId: ticket._id, senderId: u.id, senderRole: u.role, message: parsed.data.message });
  return json({ ticket }, 201);
}
