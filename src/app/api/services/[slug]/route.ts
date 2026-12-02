import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import { getSessionUser } from "@/lib/auth";
import Service from "@/models/Service";
import Review from "@/models/Review";
export async function GET(req: NextRequest, { params }: { params: { slug: string } }) {
  await db();
  const service = await Service.findOne({ slug: params.slug }).lean();
  if (!service) return json({ error: "Service not found" }, 404);
  const reviews = await Review.find({ serviceId: service._id, isApproved: true }).sort({ createdAt: -1 }).limit(10).lean();
  const related = await Service.find({ categoryId: service.categoryId, _id: { $ne: service._id }, isActive: true }).limit(4).lean();
  return json({ service, reviews, related });
}
export async function PUT(req: NextRequest, { params }: { params: { slug: string } }) {
  const u = await getSessionUser(); if (!u || !["admin","super-admin"].includes(u.role)) return json({ error: "Forbidden" }, 403);
  await db(); const s = await Service.findOneAndUpdate({ slug: params.slug }, await req.json(), { new: true }); return json({ service: s });
}
export async function DELETE(req: NextRequest, { params }: { params: { slug: string } }) {
  const u = await getSessionUser(); if (!u || !["admin","super-admin"].includes(u.role)) return json({ error: "Forbidden" }, 403);
  await db(); await Service.findOneAndDelete({ slug: params.slug }); return json({ ok: true });
}
