import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import { COOKIE_NAME } from "@/lib/auth";
export async function POST() { const res = json({ ok: true }); res.cookies.set(COOKIE_NAME, "", { path: "/", maxAge: 0 }); return res; }
