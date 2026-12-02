import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import { getSessionUser } from "@/lib/auth";
import { reviewSchema } from "@/lib/validation";
import Booking from "@/models/Booking";
import Review from "@/models/Review";
import Service from "@/models/Service";
import ProviderProfile from "@/models/ProviderProfile";
export async function GET(req: NextRequest) {
  await db(); const serviceId = req.nextUrl.searchParams.get("serviceId");
  const reviews = await Review.find(serviceId ? { serviceId, isApproved: true } : { isApproved: true }).sort({ createdAt: -1 }).limit(20).lean();
  return json({ reviews });
}
export async function POST(req: NextRequest) {
  const u = await getSessionUser(); if (!u) return json({ error: "Unauthorized" }, 401);
  await db(); const parsed = reviewSchema.safeParse(await req.json().catch(()=>({}))); if (!parsed.success) return json({ error: parsed.error.issues[0].message }, 400);
  const booking = await Booking.findById(parsed.data.bookingId);
  if (!booking || String(booking.customerId) !== u.id) return json({ error: "Booking not found" }, 404);
  if (booking.status !== "completed") return json({ error: "You can only review completed bookings" }, 400);
  if (await Review.findOne({ bookingId: booking._id })) return json({ error: "You already reviewed this booking" }, 400);
  const review = await Review.create({ ...parsed.data, serviceId: booking.serviceId, providerId: booking.providerId, customerId: u.id, customerName: u.name });
  const all = await Review.find({ serviceId: booking.serviceId });
  const avg = all.reduce((a: number, r: any) => a + r.rating, 0) / all.length;
  await Service.findByIdAndUpdate(booking.serviceId, { rating: Math.round(avg * 10) / 10, reviewCount: all.length });
  if (booking.providerId) { const pr = await Review.find({ providerId: booking.providerId }); const pavg = pr.reduce((a: number, r: any) => a + (r.providerRating || r.rating), 0) / pr.length; await ProviderProfile.findOneAndUpdate({ userId: booking.providerId }, { rating: Math.round(pavg * 10) / 10, reviewCount: pr.length }); }
  return json({ review }, 201);
}
