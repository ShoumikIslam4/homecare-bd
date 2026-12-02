import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import { getSessionUser } from "@/lib/auth";
import ProviderProfile from "@/models/ProviderProfile";
import Notification from "@/models/Notification";
export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const u = await getSessionUser(); if (!u || !["admin","super-admin"].includes(u.role)) return json({ error: "Forbidden" }, 403);
  await db(); const { isVerified, nidVerified } = await req.json().catch(()=>({}));
  const p = await ProviderProfile.findByIdAndUpdate(params.id, { isVerified: !!isVerified, nidVerified: nidVerified ?? !!isVerified }, { new: true });
  if (p) await Notification.create({ userId: p.userId, title: isVerified ? "You are verified" : "Verification update", message: isVerified ? "Your provider profile is verified. You can now receive bookings." : "Your verification status was updated by admin." });
  return json({ provider: p });
}
