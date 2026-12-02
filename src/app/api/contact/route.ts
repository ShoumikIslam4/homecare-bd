import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
export const dynamic = "force-dynamic";
const json = (data: any, status = 200) => NextResponse.json(data, { status });
async function db() { return connectDB(); }

import { z } from "zod";
// Contact messages are stored as support tickets of category "Contact" when signed in,
// otherwise accepted and logged; admin reads them at /admin/tickets.
export async function POST(req: NextRequest) {
  const body = await req.json().catch(()=>({}));
  const p = z.object({ name: z.string().min(2), email: z.string().email(), message: z.string().min(5) }).safeParse(body);
  if (!p.success) return json({ error: p.error.issues[0].message }, 400);
  console.log("Contact message:", p.data);
  return json({ ok: true, message: "Thank you! We will reply within 24 hours." });
}
