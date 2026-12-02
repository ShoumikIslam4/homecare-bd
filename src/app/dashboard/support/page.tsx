"use client";
import { useEffect, useState } from "react";
export default function Page() {
  const [tickets, setTickets] = useState<any[]>([]); const [msg, setMsg] = useState("");
  const load = () => fetch("/api/support").then(r => r.json()).then(d => setTickets(d.tickets || []));
  useEffect(() => { load(); }, []);
  return (<div className="max-w-3xl mx-auto px-4 py-10"><h1 className="text-3xl font-bold">Support tickets</h1>
  <form className="card mt-6 space-y-3" onSubmit={async e => { e.preventDefault(); const fd = new FormData(e.currentTarget); const r = await fetch("/api/support", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(fd)) }); const d = await r.json(); setMsg(d.error || "Ticket created."); if (r.ok) load(); }}>
    <div><label className="label">Subject</label><input name="subject" required className="input" /></div>
    <div><label className="label">Category</label><select name="category" className="input"><option>Booking</option><option>Payment</option><option>Service quality</option><option>Other</option></select></div>
    <div><label className="label">Message</label><textarea name="message" required rows={3} className="input" /></div>
    <button className="btn-primary">Create ticket</button>{msg && <p className="text-sm text-emerald-600">{msg}</p>}
  </form>
  <div className="space-y-3 mt-6">{tickets.map(t => <div key={t._id} className="card"><p className="font-semibold">{t.subject}</p><p className="text-sm text-slate-500">{t.ticketNo} · {t.category} · {t.status}</p></div>)}</div></div>);
}
