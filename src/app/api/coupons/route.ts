import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import { getSessionUser } from "@/lib/auth";
import { couponSchema } from "@/lib/validation";
import Coupon from "@/models/Coupon";
export async function GET() { await db(); return json({ coupons: await Coupon.find().sort({ createdAt: -1 }).lean() }); }
export async function POST(req: NextRequest) {
  const u = await getSessionUser(); if (!u || !["admin","super-admin"].includes(u.role)) return json({ error: "Forbidden" }, 403);
  await db(); const parsed = couponSchema.safeParse(await req.json().catch(()=>({}))); if (!parsed.success) return json({ error: parsed.error.issues[0].message }, 400);
  const c = await Coupon.create({ ...parsed.data, code: parsed.data.code.toUpperCase() });
  return json({ coupon: c }, 201);
}
