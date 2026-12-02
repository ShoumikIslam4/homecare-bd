import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import Coupon from "@/models/Coupon";
import Service from "@/models/Service";
export async function POST(req: NextRequest) {
  await db();
  const { code, serviceId } = await req.json().catch(()=>({}));
  const coupon = await Coupon.findOne({ code: String(code || "").toUpperCase(), isActive: true });
  if (!coupon) return json({ valid: false, error: "Invalid coupon code" });
  if (coupon.expiryDate && new Date(coupon.expiryDate) < new Date()) return json({ valid: false, error: "Coupon expired" });
  if (coupon.usageLimit && (coupon.usedCount || 0) >= coupon.usageLimit) return json({ valid: false, error: "Coupon usage limit reached" });
  let price = 0;
  if (serviceId) { const s = await Service.findById(serviceId); price = s?.price || 0; }
  if (price < (coupon.minOrder || 0)) return json({ valid: false, error: `Minimum order ৳${coupon.minOrder}` });
  const discount = coupon.type === "percentage" ? Math.min(Math.round(price * coupon.value / 100), coupon.maxDiscount ?? Infinity) : Math.min(coupon.value, price);
  return json({ valid: true, discount, coupon: { code: coupon.code, type: coupon.type, value: coupon.value } });
}
