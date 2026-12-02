import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import { getSessionUser } from "@/lib/auth";
import SupportTicket from "@/models/SupportTicket";
import SupportMessage from "@/models/SupportMessage";
export async function GET(req: NextRequest, { params }: { params: { id: string } }) { const u = await getSessionUser(); if (!u) return json({ error: "Unauthorized" }, 401); await db(); const ticket = await SupportTicket.findById(params.id).lean(); const messages = await SupportMessage.find({ ticketId: params.id }).sort({ createdAt: 1 }).lean(); return json({ ticket, messages }); }
export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const u = await getSessionUser(); if (!u) return json({ error: "Unauthorized" }, 401);
  await db(); const { message, status } = await req.json();
  if (message) await SupportMessage.create({ ticketId: params.id, senderId: u.id, senderRole: u.role, message });
  if (status && ["admin","super-admin"].includes(u.role)) await SupportTicket.findByIdAndUpdate(params.id, { status });
  return json({ ok: true });
}
