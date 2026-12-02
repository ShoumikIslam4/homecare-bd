import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import { seedCatalog } from "@/lib/seed";
// POST /api/seed — one-click seed for a fresh Vercel deployment (protect in prod by removing this route after seeding).
export async function POST() { const r = await seedCatalog(); return json({ ok: true, ...r }); }
