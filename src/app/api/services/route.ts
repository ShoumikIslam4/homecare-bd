import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import { getSessionUser } from "@/lib/auth";
import { serviceSchema } from "@/lib/validation";
import { slugify } from "@/lib/utils";
import Service from "@/models/Service";
export async function GET(req: NextRequest) {
  try { if (!(await db())) return json({ services: [] });
  const q = req.nextUrl.searchParams; const filter: any = { isActive: true };
  if (q.get("category")) filter.categoryId = q.get("category");
  if (q.get("featured")) filter.isFeatured = true;
  if (q.get("search")) filter.$text = { $search: q.get("search")! };
  const services = await Service.find(filter).sort({ createdAt: -1 }).lean();
  return json({ services });
  } catch { return json({ services: [] }); }
}
export async function POST(req: NextRequest) {
  const u = await getSessionUser(); if (!u || !["admin","super-admin"].includes(u.role)) return json({ error: "Forbidden" }, 403);
  await db(); const parsed = serviceSchema.safeParse(await req.json().catch(()=>({}))); if (!parsed.success) return json({ error: parsed.error.issues[0].message }, 400);
  const s = await Service.create({ ...parsed.data, slug: slugify(parsed.data.title) });
  return json({ service: s }, 201);
}
