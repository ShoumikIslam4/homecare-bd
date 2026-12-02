"use client";
import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

function RegisterForm() {
  const router = useRouter(); const sp = useSearchParams(); const [err, setErr] = useState(""); const [loading, setLoading] = useState(false);
  const role = sp.get("role") === "provider" ? "provider" : "customer";
  return (<div className="max-w-md mx-auto px-4 py-14"><div className="card">
    <h1 className="text-2xl font-bold">{role === "provider" ? "Join as a provider" : "Create your account"}</h1>
    <p className="text-sm text-slate-500 mt-1">{role === "provider" ? "Providers are verified by admin (NID check) before receiving bookings." : "Book trusted home services in minutes."}</p>
    <form className="space-y-4 mt-6" onSubmit={async e => { e.preventDefault(); setLoading(true); const fd = new FormData(e.currentTarget); const body: any = Object.fromEntries(fd); body.role = role; const r = await fetch("/api/auth/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); const d = await r.json(); setLoading(false); if (!r.ok) { setErr(d.error); return; } router.push(role === "provider" ? "/provider" : "/dashboard"); router.refresh(); }}>
      <div><label className="label">Full name</label><input name="name" required className="input" /></div>
      <div><label className="label">Email</label><input name="email" type="email" required className="input" /></div>
      <div><label className="label">Phone</label><input name="phone" required className="input" placeholder="01XXXXXXXXX" /></div>
      <div><label className="label">Password</label><input name="password" type="password" required minLength={6} className="input" /></div>
      {err && <p className="text-sm text-red-600">{err}</p>}
      <button className="btn-primary w-full">{loading ? "Creating…" : "Create account"}</button>
    </form>
    <p className="text-sm text-center mt-4">{role === "provider" ? <Link href="/register" className="text-primary font-semibold">Register as a customer instead</Link> : <Link href="/register?role=provider" className="text-primary font-semibold">Join as a service provider</Link>} · <Link href="/login" className="text-primary">Log in</Link></p>
  </div></div>);
}

export default function Page() { return (<Suspense fallback={<p className="max-w-md mx-auto px-4 py-14">Loading…</p>}><RegisterForm /></Suspense>); }
