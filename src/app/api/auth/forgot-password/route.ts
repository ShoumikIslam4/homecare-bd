import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import User from "@/models/User";
import crypto from "crypto";
export async function POST(req: NextRequest) {
  await db();
  const { email } = await req.json().catch(() => ({}));
  const user = await User.findOne({ email });
  // Always return ok — never reveal whether the email exists.
  if (user) { user.resetToken = crypto.randomBytes(32).toString("hex"); user.resetTokenExpiry = new Date(Date.now() + 3600_000); await user.save(); }
  return json({ ok: true, message: "If this email exists, a reset link has been sent." });
}
