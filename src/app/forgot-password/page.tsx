"use client";
import { useState } from "react";
export default function Page() {
  const [msg, setMsg] = useState("");
  return (<div className="max-w-md mx-auto px-4 py-14"><div className="card"><h1 className="text-2xl font-bold">Forgot password</h1><p className="text-sm text-slate-500 mt-1">We will send a reset link to your email.</p>
  <form className="space-y-4 mt-6" onSubmit={async e => { e.preventDefault(); const fd = new FormData(e.currentTarget); const r = await fetch("/api/auth/forgot-password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(fd)) }); const d = await r.json(); setMsg(d.message); }}>
    <div><label className="label">Email</label><input name="email" type="email" required className="input" /></div>
    <button className="btn-primary w-full">Send reset link</button>{msg && <p className="text-sm text-emerald-600">{msg}</p>}
  </form></div></div>);
}
