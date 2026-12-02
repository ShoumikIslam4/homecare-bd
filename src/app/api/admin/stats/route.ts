import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import { getSessionUser } from "@/lib/auth";
import Booking from "@/models/Booking";
import User from "@/models/User";
import ProviderProfile from "@/models/ProviderProfile";
import Payment from "@/models/Payment";
import Service from "@/models/Service";
export async function GET() {
  const u = await getSessionUser(); if (!u || !["admin","super-admin"].includes(u.role)) return json({ error: "Forbidden" }, 403);
  await db();
  const [totalRevenueAgg] = await Payment.aggregate([{ $match: { status: "paid" } }, { $group: { _id: null, total: { $sum: "$amount" } } }]);
  const monthly = await Payment.aggregate([{ $match: { status: "paid" } }, { $group: { _id: { $month: "$createdAt" }, total: { $sum: "$amount" } } }, { $sort: { _id: 1 } }]);
  const stats = {
    totalRevenue: totalRevenueAgg?.total || 0,
    totalOrders: await Booking.countDocuments(),
    totalCustomers: await User.countDocuments({ role: "customer" }),
    totalProviders: await ProviderProfile.countDocuments(),
    pendingBookings: await Booking.countDocuments({ status: { $in: ["pending","assigned"] } }),
    completedBookings: await Booking.countDocuments({ status: "completed" }),
    cancelledBookings: await Booking.countDocuments({ status: "cancelled" }),
    monthly,
    popularServices: await Service.find().sort({ bookingCount: -1 }).limit(5).lean(),
    recentBookings: await Booking.find().sort({ createdAt: -1 }).limit(8).lean(),
  };
  return json({ stats });
}
