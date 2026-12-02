import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import { getSessionUser } from "@/lib/auth";
import ServiceCategory from "@/models/ServiceCategory";
export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const u = await getSessionUser(); if (!u || !["admin","super-admin"].includes(u.role)) return json({ error: "Forbidden" }, 403);
  await db(); const cat = await ServiceCategory.findByIdAndUpdate(params.id, await req.json(), { new: true }); return json({ category: cat });
}
export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const u = await getSessionUser(); if (!u || !["admin","super-admin"].includes(u.role)) return json({ error: "Forbidden" }, 403);
  await db(); await ServiceCategory.findByIdAndDelete(params.id); return json({ ok: true });
}
