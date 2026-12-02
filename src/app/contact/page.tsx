"use client";
import { useState } from "react";
export default function Page() {
  const [msg, setMsg] = useState(""); const [done, setDone] = useState(false);
  return (<div className="max-w-xl mx-auto px-4 py-12"><h1 className="text-3xl font-bold">Contact us</h1><p className="text-slate-500 mt-2">Helpline 16247 · hello@homecarebd.com · Dhaka, Bangladesh</p>
  <form className="card mt-6 space-y-4" onSubmit={async e => { e.preventDefault(); const fd = new FormData(e.currentTarget); const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(fd)) }); const d = await r.json(); setMsg(d.message || d.error); if (r.ok) setDone(true); }}>
    <div><label className="label">Name</label><input name="name" required className="input" /></div>
    <div><label className="label">Email</label><input name="email" type="email" required className="input" /></div>
    <div><label className="label">Message</label><textarea name="message" required rows={4} className="input" /></div>
    <button className="btn-primary w-full">Send message</button>{msg && <p className="text-sm text-emerald-600">{msg}</p>}
  </form></div>);
}
