import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import NewsletterSubscriber from "@/models/NewsletterSubscriber";
import { z } from "zod";
export async function POST(req: NextRequest) { await db(); const { email } = await req.json().catch(()=>({})); const p = z.string().email().safeParse(email); if (!p.success) return json({ error: "Enter a valid email" }, 400); await NewsletterSubscriber.findOneAndUpdate({ email: email.toLowerCase() }, { email: email.toLowerCase(), isActive: true }, { upsert: true }); return json({ ok: true }); }
export async function GET() { await db(); return json({ count: await NewsletterSubscriber.countDocuments({ isActive: true }) }); }
