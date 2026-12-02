import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import { getSessionUser } from "@/lib/auth";
import { bookingSchema } from "@/lib/validation";
import { initGatewayPayment } from "@/lib/payments";
import Service from "@/models/Service";
import Booking from "@/models/Booking";
import BookingStatusHistory from "@/models/BookingStatusHistory";
import Coupon from "@/models/Coupon";
import Payment from "@/models/Payment";
import Notification from "@/models/Notification";
import ProviderProfile from "@/models/ProviderProfile";
import crypto from "crypto";
export async function GET(req: NextRequest) {
  const u = await getSessionUser(); if (!u) return json({ error: "Unauthorized" }, 401);
  await db();
  const filter: any = {};
  if (u.role === "customer") filter.customerId = u.id;
  if (u.role === "provider") filter.providerId = u.id;
  const bookings = await Booking.find(filter).sort({ createdAt: -1 }).lean();
  return json({ bookings });
}
export async function POST(req: NextRequest) {
  const u = await getSessionUser(); if (!u) return json({ error: "Please sign in to book" }, 401);
  await db();
  const parsed = bookingSchema.safeParse(await req.json().catch(()=>({})));
  if (!parsed.success) return json({ error: parsed.error.issues[0].message }, 400);
  const d = parsed.data;
  // Server-side price calculation — never trust a client-supplied total.
  const service = await Service.findById(d.serviceId);
  if (!service || !service.isActive) return json({ error: "Service not available" }, 400);
  const date = new Date(d.date + "T00:00:00");
  if (isNaN(date.getTime()) || date < new Date(new Date().toDateString())) return json({ error: "Please choose a future date" }, 400);
  let discount = 0; let coupon = null;
  if (d.couponCode) {
    coupon = await Coupon.findOne({ code: d.couponCode.toUpperCase(), isActive: true });
    if (!coupon) return json({ error: "Invalid coupon code" }, 400);
    if (coupon.expiryDate && new Date(coupon.expiryDate) < new Date()) return json({ error: "Coupon expired" }, 400);
    if (service.price < (coupon.minOrder || 0)) return json({ error: `Minimum order ৳${coupon.minOrder} for this coupon` }, 400);
    discount = coupon.type === "percentage" ? Math.min(Math.round(service.price * coupon.value / 100), coupon.maxDiscount ?? Infinity) : coupon.value;
    discount = Math.min(discount, service.price);
  }
  const total = service.price - discount;
  // Assign a verified, available provider for this service category (if none requested).
  let providerId: any = d.providerId || null; let providerProfile: any = null;
  if (!providerId) {
    providerProfile = await ProviderProfile.findOne({ categories: service.categoryId, isVerified: true, isActive: true, available: true }).sort({ rating: -1 });
    providerId = providerProfile?.userId || null;
  } else {
    providerProfile = await ProviderProfile.findOne({ userId: providerId, isVerified: true });
    if (!providerProfile) return json({ error: "Selected provider is not verified" }, 400);
  }
  // Double-booking prevention: same provider, same date, same slot.
  if (providerId) {
    const clash = await Booking.findOne({ providerId, date: d.date, timeSlot: d.timeSlot, status: { $nin: ["cancelled", "rejected"] } });
    if (clash) return json({ error: "This provider is already booked for that date and time slot. Please choose another slot." }, 409);
  }
  const bookingNo = `HC-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString("hex").toUpperCase()}`;
  const booking = await Booking.create({ bookingNo, customerId: u.id, providerId, providerProfileId: providerProfile?._id, serviceId: service._id, serviceTitle: service.title, date: d.date, timeSlot: d.timeSlot, address: d.address, instructions: d.instructions || "", status: providerId ? "assigned" : "pending", subtotal: service.price, discount, total, couponCode: coupon?.code || "", paymentMethod: d.paymentMethod });
  await BookingStatusHistory.create({ bookingId: booking._id, status: booking.status, note: "Booking created" });
  if (coupon) { coupon.usedCount = (coupon.usedCount || 0) + 1; await coupon.save(); }
  // Payment record: cash stays pending until completion; online stays gateway_pending.
  let gatewayRef = "";
  if (d.paymentMethod !== "cash") { const g = await initGatewayPayment(d.paymentMethod, total, String(booking._id)); gatewayRef = g.gatewayRef; }
  await Payment.create({ bookingId: booking._id, customerId: u.id, providerId, amount: total, method: d.paymentMethod, status: d.paymentMethod === "cash" ? "pending" : "gateway_pending", transactionId: `TXN-${bookingNo}`, gatewayRef });
  await Notification.create({ userId: u.id, title: "Booking created", message: `${service.title} booked for ${d.date} (${d.timeSlot}). Total ৳${total}.`, link: `/dashboard/bookings/${booking._id}` });
  if (providerId) await Notification.create({ userId: providerId, title: "New booking request", message: `${service.title} — ${d.date} (${d.timeSlot}). Please accept or reject.`, link: `/provider/jobs` });
  await Service.findByIdAndUpdate(service._id, { $inc: { bookingCount: 1 } });
  return json({ ok: true, booking }, 201);
}
