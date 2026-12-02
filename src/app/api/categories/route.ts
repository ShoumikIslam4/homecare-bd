import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import { getSessionUser } from "@/lib/auth";
import { categorySchema } from "@/lib/validation";
import { slugify } from "@/lib/utils";
import ServiceCategory from "@/models/ServiceCategory";
export async function GET() { try { if (!(await db())) return json({ categories: [] }); const cats = await ServiceCategory.find({ isActive: true }).sort({ order: 1 }).lean(); return json({ categories: cats }); } catch { return json({ categories: [] }); } }
export async function POST(req: NextRequest) {
  const u = await getSessionUser(); if (!u || !["admin","super-admin"].includes(u.role)) return json({ error: "Forbidden" }, 403);
  await db(); const parsed = categorySchema.safeParse(await req.json().catch(()=>({}))); if (!parsed.success) return json({ error: parsed.error.issues[0].message }, 400);
  const cat = await ServiceCategory.create({ ...parsed.data, slug: slugify(parsed.data.name) });
  return json({ category: cat }, 201);
}
