import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import { getSessionUser } from "@/lib/auth";
import Refund from "@/models/Refund";
import Payment from "@/models/Payment";
export async function GET() { const u = await getSessionUser(); if (!u || !["admin","super-admin"].includes(u.role)) return json({ error: "Forbidden" }, 403); await db(); return json({ refunds: await Refund.find().sort({ createdAt: -1 }).lean() }); }
export async function POST(req: NextRequest) {
  const u = await getSessionUser(); if (!u) return json({ error: "Unauthorized" }, 401);
  await db(); const { bookingId, amount, reason } = await req.json();
  const r = await Refund.create({ bookingId, customerId: u.id, amount, reason: reason || "" });
  return json({ refund: r }, 201);
}
export async function PATCH(req: NextRequest) {
  const u = await getSessionUser(); if (!u || !["admin","super-admin"].includes(u.role)) return json({ error: "Forbidden" }, 403);
  await db(); const { id, status } = await req.json();
  const r = await Refund.findByIdAndUpdate(id, { status }, { new: true });
  if (status === "processed" && r?.paymentId) await Payment.findByIdAndUpdate(r.paymentId, { status: "refunded" });
  return json({ refund: r });
}
