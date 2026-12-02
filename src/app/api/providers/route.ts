import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import { getSessionUser } from "@/lib/auth";
import ProviderProfile from "@/models/ProviderProfile";
import User from "@/models/User";
export async function GET() { await db(); const providers = await ProviderProfile.find({ isVerified: true, isActive: true }).sort({ rating: -1 }).lean(); return json({ providers }); }
export async function PATCH(req: NextRequest) {
  const u = await getSessionUser(); if (!u || u.role !== "provider") return json({ error: "Unauthorized" }, 401);
  await db(); const body = await req.json();
  const p = await ProviderProfile.findOneAndUpdate({ userId: u.id }, body, { new: true });
  return json({ provider: p });
}
