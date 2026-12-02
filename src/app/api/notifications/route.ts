import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import { getSessionUser } from "@/lib/auth";
import Notification from "@/models/Notification";
export async function GET() { const u = await getSessionUser(); if (!u) return json({ notifications: [] }); await db(); return json({ notifications: await Notification.find({ userId: u.id }).sort({ createdAt: -1 }).limit(50).lean() }); }
export async function PATCH(req: NextRequest) { const u = await getSessionUser(); if (!u) return json({ error: "Unauthorized" }, 401); await db(); const { id } = await req.json(); if (id) await Notification.findByIdAndUpdate(id, { isRead: true }); else await Notification.updateMany({ userId: u.id }, { isRead: true }); return json({ ok: true }); }
