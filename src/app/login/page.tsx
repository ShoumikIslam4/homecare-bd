"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

export default function Page() {
  const router = useRouter(); const [err, setErr] = useState(""); const [loading, setLoading] = useState(false);
  return (<div className="max-w-md mx-auto px-4 py-14"><div className="card">
    <h1 className="text-2xl font-bold">Welcome back</h1><p className="text-sm text-slate-500 mt-1">Log in to your HomeCare BD account.</p>
    <form className="space-y-4 mt-6" onSubmit={async e => { e.preventDefault(); setLoading(true); const fd = new FormData(e.currentTarget); const r = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(fd)) }); const d = await r.json(); setLoading(false); if (!r.ok) { setErr(d.error); return; } router.push(d.user.role === "provider" ? "/provider" : d.user.role === "admin" || d.user.role === "super-admin" ? "/admin" : "/dashboard"); router.refresh(); }}>
      <div><label className="label">Email</label><input name="email" type="email" required className="input" placeholder="you@example.com" /></div>
      <div><label className="label">Password</label><input name="password" type="password" required className="input" /></div>
      {err && <p className="text-sm text-red-600">{err}</p>}
      <button className="btn-primary w-full">{loading ? "Signing in…" : "Log in"}</button>
    </form>
    <p className="text-sm text-center mt-4">No account? <Link href="/register" className="text-primary font-semibold">Sign up</Link> · <Link href="/forgot-password" className="text-primary">Forgot password?</Link></p>
    <p className="text-xs text-slate-500 mt-4 bg-slate-50 p-3 rounded-xl">Demo providers (after seeding): rahim@homecarebd.com / Provider123 — change these passwords after your first login.</p>
  </div></div>);
}
