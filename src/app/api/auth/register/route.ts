import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import { getSessionUser, signToken, hashPassword, COOKIE_NAME } from "@/lib/auth";
import { registerSchema } from "@/lib/validation";
import User from "@/models/User";
import ProviderProfile from "@/models/ProviderProfile";
export async function POST(req: NextRequest) {
  await db();
  const body = await req.json().catch(() => ({}));
  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) return json({ error: parsed.error.issues[0].message }, 400);
  const { name, email, phone, password, role } = parsed.data;
  if (await User.findOne({ email })) return json({ error: "Email already registered" }, 400);
  const user = await User.create({ name, email, phone, passwordHash: await hashPassword(password), role });
  if (role === "provider") await ProviderProfile.create({ userId: user._id, fullName: name, phone, isVerified: false });
  const token = signToken({ id: String(user._id), name, email, role });
  const res = json({ ok: true, user: { id: String(user._id), name, email, role } });
  res.cookies.set(COOKIE_NAME, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 });
  return res;
}
