import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import { getSessionUser } from "@/lib/auth";
import Booking from "@/models/Booking";
import BookingStatusHistory from "@/models/BookingStatusHistory";
import Payment from "@/models/Payment";
import Transaction from "@/models/Transaction";
import Notification from "@/models/Notification";
import ProviderProfile from "@/models/ProviderProfile";
import WebsiteSettings from "@/models/WebsiteSettings";
const ALLOWED: Record<string, string[]> = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["assigned", "cancelled"],
  assigned: ["accepted", "rejected", "cancelled"],
  accepted: ["on_the_way", "cancelled"],
  on_the_way: ["in_progress", "cancelled"],
  in_progress: ["completed"],
  completed: [], cancelled: [], rejected: [],
};
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const u = await getSessionUser(); if (!u) return json({ error: "Unauthorized" }, 401);
  await db();
  const booking: any = await Booking.findById(params.id).lean(); if (!booking) return json({ error: "Not found" }, 404);
  if (u.role === "customer" && String(booking.customerId) !== u.id) return json({ error: "Forbidden" }, 403);
  if (u.role === "provider" && String(booking.providerId) !== u.id) return json({ error: "Forbidden" }, 403);
  const history: any = await BookingStatusHistory.find({ bookingId: booking._id }).sort({ createdAt: 1 }).lean();
  const payment: any = await Payment.findOne({ bookingId: booking._id }).lean();
  return json({ booking, history, payment });
}
export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const u = await getSessionUser(); if (!u) return json({ error: "Unauthorized" }, 401);
  await db();
  const { status, note, reason } = await req.json().catch(()=>({}));
  const booking = await Booking.findById(params.id); if (!booking) return json({ error: "Not found" }, 404);
  const isOwner = String(booking.customerId) === u.id;
  const isProvider = String(booking.providerId) === u.id;
  const isAdmin = ["admin", "super-admin"].includes(u.role);
  if (!isOwner && !isProvider && !isAdmin) return json({ error: "Forbidden" }, 403);
  if (!status || !(ALLOWED[booking.status] || []).includes(status)) return json({ error: `Cannot move booking from ${booking.status} to ${status || "?"}` }, 400);
  if (status === "cancelled" && !isOwner && !isAdmin) return json({ error: "Only the customer or admin can cancel" }, 403);
  if (["accepted","on_the_way","in_progress","completed"].includes(status) && !isProvider && !isAdmin) return json({ error: "Only the assigned provider can update job status" }, 403);
  booking.status = status;
  if (status === "rejected") booking.rejectReason = reason || "";
  if (status === "cancelled") booking.cancelReason = reason || "";
  await booking.save();
  await BookingStatusHistory.create({ bookingId: booking._id, status, note: note || reason || "", changedBy: u.id });
  const msg: Record<string,string> = { accepted: "Your provider accepted the booking.", rejected: "Your provider could not take this booking.", on_the_way: "Your provider is on the way.", in_progress: "Your service is in progress.", completed: "Your service is completed. Please rate it!", cancelled: "Your booking was cancelled." };
  if (msg[status]) await Notification.create({ userId: booking.customerId, title: `Booking ${status.replaceAll("_"," ")}`, message: msg[status], link: `/dashboard/bookings/${booking._id}` });
  if (status === "completed") {
    // Cash settles on completion; online payments stay gateway_pending until verified.
    const payment: any = await Payment.findOne({ bookingId: booking._id });
    const settings = await WebsiteSettings.findOne().lean();
    const commissionPct = settings?.commissionPercent ?? 10;
    if (payment && payment.method === "cash") { payment.status = "paid"; await payment.save(); }
    if (booking.providerId) {
      const commission = Math.round(booking.total * commissionPct / 100);
      const earnings = booking.total - commission;
      await ProviderProfile.findOneAndUpdate({ userId: booking.providerId }, { $inc: { totalEarnings: earnings, completedJobs: 1 } });
      await Transaction.create({ type: "payment", bookingId: booking._id, userId: booking.customerId, amount: booking.total, commission, reference: booking.bookingNo });
    }
  }
  return json({ ok: true, booking });
}
