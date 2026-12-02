import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import { getSessionUser } from "@/lib/auth";
import ProviderPayout from "@/models/ProviderPayout";
export async function GET() { const u = await getSessionUser(); if (!u) return json({ error: "Unauthorized" }, 401); await db(); return json({ payouts: await ProviderPayout.find(u.role === "provider" ? { providerId: u.id } : {}).sort({ createdAt: -1 }).lean() }); }
export async function POST(req: NextRequest) {
  const u = await getSessionUser(); if (!u || u.role !== "provider") return json({ error: "Unauthorized" }, 401);
  await db(); const { amount, method, account } = await req.json();
  if (!amount || amount <= 0) return json({ error: "Invalid amount" }, 400);
  const p = await ProviderPayout.create({ providerId: u.id, amount, method: method || "bkash", account: account || "" });
  return json({ payout: p }, 201);
}
