import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import { verifyGatewayCallback } from "@/lib/payments";
import Payment from "@/models/Payment";
// Server-side gateway callback. NEVER trust a client-side "payment success" call.
// The gateway posts here; we verify the signature with the gateway before updating.
export async function POST(req: NextRequest) {
  await db();
  const body = await req.json().catch(()=>({}));
  const { gatewayRef, signature } = body;
  if (!gatewayRef || !signature) return json({ error: "Missing gateway data" }, 400);
  const verified = await verifyGatewayCallback(gatewayRef, signature);
  if (!verified) return json({ error: "Payment not verified" }, 400);
  await Payment.findOneAndUpdate({ gatewayRef }, { status: "paid" });
  return json({ ok: true });
}
