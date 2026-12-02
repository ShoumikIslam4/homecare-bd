import { NextRequest, NextResponse } from "next/server";
// Edge Runtime middleware — MUST NOT import Mongoose / lib/auth / models.
// Verifies the JWT signature with WebCrypto (HMAC-SHA256) only.
const PROTECTED: Record<string, string[]> = {
  "/dashboard": ["customer", "provider", "admin", "super-admin"],
  "/provider": ["provider", "admin", "super-admin"],
  "/admin": ["admin", "super-admin"],
};
function b64urlDecode(s: string) {
  s = s.replace(/-/g, "+").replace(/_/g, "/");
  while (s.length % 4) s += "=";
  return Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
}
async function verifyEdgeJwt(token: string): Promise<{ role?: string; exp?: number } | null> {
  try {
    const [h, p, sig] = token.split(".");
    if (!h || !p || !sig) return null;
    const secret = process.env.JWT_SECRET || "dev-secret-change-me";
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
    const ok = await crypto.subtle.verify("HMAC", key, b64urlDecode(sig), new TextEncoder().encode(`${h}.${p}`));
    if (!ok) return null;
    const payload = JSON.parse(new TextDecoder().decode(b64urlDecode(p)));
    if (payload.exp && payload.exp * 1000 < Date.now()) return null;
    return payload;
  } catch { return null; }
}
export async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const entry = Object.entries(PROTECTED).find(([p]) => path === p || path.startsWith(p + "/"));
  if (!entry) return NextResponse.next();
  const token = req.cookies.get("homecare_token")?.value;
  const user = token ? await verifyEdgeJwt(token) : null;
  if (!user) return NextResponse.redirect(new URL("/login", req.url));
  if (!entry[1].includes(user.role || "")) return NextResponse.redirect(new URL("/", req.url));
  return NextResponse.next();
}
export const config = { matcher: ["/dashboard/:path*", "/provider/:path*", "/admin/:path*"] };
