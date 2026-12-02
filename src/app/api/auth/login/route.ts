import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import { signToken, checkPassword, COOKIE_NAME } from "@/lib/auth";
import { loginSchema } from "@/lib/validation";
import User from "@/models/User";
export async function POST(req: NextRequest) {
  await db();
  const body = await req.json().catch(() => ({}));
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) return json({ error: "Invalid email or password" }, 400);
  const user = await User.findOne({ email: parsed.data.email }).select("+passwordHash");
  if (!user || !(await checkPassword(parsed.data.password, user.passwordHash))) return json({ error: "Invalid email or password" }, 401);
  if (!user.isActive) return json({ error: "Account is disabled" }, 403);
  const token = signToken({ id: String(user._id), name: user.name, email: user.email, role: user.role });
  const res = json({ ok: true, user: { id: String(user._id), name: user.name, email: user.email, role: user.role } });
  res.cookies.set(COOKIE_NAME, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 });
  return res;
}
