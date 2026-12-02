"use client";
import { useEffect, useState } from "react";
import { fmtBDT, STATUS_LABEL } from "@/lib/utils";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
export default function Page() {
  const [stats, setStats] = useState<any>(null); const [tab, setTab] = useState("overview");
  const [users, setUsers] = useState<any[]>([]); const [cats, setCats] = useState<any[]>([]); const [services, setServices] = useState<any[]>([]); const [coupons, setCoupons] = useState<any[]>([]); const [tickets, setTickets] = useState<any[]>([]); const [msg, setMsg] = useState("");
  useEffect(() => {
    fetch("/api/admin/stats").then(r => r.json()).then(d => setStats(d.stats));
    fetch("/api/admin/users").then(r => r.json()).then(d => setUsers(d.users || []));
    fetch("/api/categories").then(r => r.json()).then(d => setCats(d.categories || []));
    fetch("/api/services").then(r => r.json()).then(d => setServices(d.services || []));
    fetch("/api/coupons").then(r => r.json()).then(d => setCoupons(d.coupons || []));
    fetch("/api/support").then(r => r.json()).then(d => setTickets(d.tickets || []));
  }, []);
  if (!stats) return <p className="max-w-7xl mx-auto px-4 py-10">Loading admin dashboard… (sign in as an admin first)</p>;
  const cards = [["Total revenue", fmtBDT(stats.totalRevenue)], ["Total orders", stats.totalOrders], ["Customers", stats.totalCustomers], ["Providers", stats.totalProviders], ["Pending bookings", stats.pendingBookings], ["Completed", stats.completedBookings], ["Cancelled", stats.cancelledBookings]];
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const chart = (stats.monthly || []).map((m: any) => ({ month: months[(m._id || 1) - 1], revenue: m.total }));
  return (<div className="max-w-7xl mx-auto px-4 py-10">
    <h1 className="text-3xl font-bold">Admin dashboard</h1>
    <div className="flex flex-wrap gap-2 mt-5">{["overview","customers","categories","services","coupons","tickets","staff"].map(t => <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 rounded-full text-sm font-semibold capitalize ${tab === t ? "bg-primary text-white" : "bg-white border"}`}>{t}</button>)}</div>
    {tab === "overview" && <>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">{cards.map(([l, v]) => <div key={l as string} className="card"><p className="text-sm text-slate-500">{l}</p><p className="text-2xl font-bold mt-1">{v}</p></div>)}</div>
      <div className="card mt-6"><h2 className="font-bold">Monthly revenue (paid)</h2><div className="h-64 mt-4"><ResponsiveContainer width="100%" height="100%"><BarChart data={chart}><XAxis dataKey="month" /><YAxis /><Tooltip formatter={(v: any) => fmtBDT(Number(v))} /><Bar dataKey="revenue" fill="#2563EB" radius={[6,6,0,0]} /></BarChart></ResponsiveContainer></div></div>
      <h2 className="font-bold text-lg mt-8">Popular services</h2><div className="space-y-2 mt-3">{(stats.popularServices || []).map((s: any) => <p key={s._id} className="card !py-3 flex justify-between"><span>{s.title}</span><span>{s.bookingCount || 0} bookings · {fmtBDT(s.price)}</span></p>)}</div>
      <h2 className="font-bold text-lg mt-8">Recent bookings</h2><div className="space-y-2 mt-3">{(stats.recentBookings || []).map((b: any) => <p key={b._id} className="card !py-3 flex justify-between"><span>{b.serviceTitle} · {b.date}</span><span>{STATUS_LABEL[b.status]} · {fmtBDT(b.total)}</span></p>)}</div>
    </>}
    {tab === "customers" && <div className="space-y-2 mt-6">{users.map(u => <p key={u._id} className="card !py-3 flex justify-between"><span>{u.name} · {u.email}</span><span className="capitalize">{u.role}</span></p>)}</div>}
    {tab === "categories" && <div className="space-y-2 mt-6">{cats.map(c => <p key={c._id} className="card !py-3">{c.name} — {c.description}</p>)}
      <form className="card mt-4 flex flex-wrap gap-2" onSubmit={async e => { e.preventDefault(); const fd = new FormData(e.currentTarget); const r = await fetch("/api/categories", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(fd)) }); const d = await r.json(); setMsg(d.error || "Category created."); if (r.ok) location.reload(); }}>
        <input name="name" required placeholder="New category name" className="input !w-64" /><input name="description" placeholder="Description" className="input !w-64" /><button className="btn-primary">Add category</button>{msg && <span className="text-sm">{msg}</span>}
      </form></div>}
    {tab === "services" && <div className="space-y-2 mt-6">{services.map(s => <p key={s._id} className="card !py-3 flex justify-between"><span>{s.title}</span><span>{fmtBDT(s.price)} · {s.isActive ? "Active" : "Inactive"}</span></p>)}</div>}
    {tab === "coupons" && <div className="mt-6 space-y-2">{coupons.map(c => <p key={c._id} className="card !py-3 flex justify-between"><span><b>{c.code}</b> — {c.type} {c.value}{c.type === "percentage" ? "%" : " ৳"}</span><span>Used {c.usedCount || 0}</span></p>)}
      <form className="card mt-4 flex flex-wrap gap-2" onSubmit={async e => { e.preventDefault(); const fd = new FormData(e.currentTarget); const body: any = Object.fromEntries(fd); body.value = Number(body.value); const r = await fetch("/api/coupons", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); const d = await r.json(); setMsg(d.error || "Coupon created."); if (r.ok) location.reload(); }}>
        <input name="code" required placeholder="CODE" className="input !w-32" /><select name="type" className="input !w-32"><option value="percentage">Percentage</option><option value="fixed">Fixed</option></select><input name="value" type="number" required placeholder="Value" className="input !w-28" /><button className="btn-primary">Add coupon</button>{msg && <span className="text-sm">{msg}</span>}
      </form></div>}
    {tab === "tickets" && <div className="space-y-2 mt-6">{tickets.map(t => <p key={t._id} className="card !py-3 flex justify-between"><span>{t.subject} · {t.ticketNo}</span><span>{t.status}</span></p>)}</div>}
    {tab === "staff" && <div className="card mt-6"><h2 className="font-bold">Create staff (admin) — super admin only</h2><form className="flex flex-wrap gap-2 mt-3" onSubmit={async e => { e.preventDefault(); const fd = new FormData(e.currentTarget); const body: any = Object.fromEntries(fd); body.role = "admin"; const r = await fetch("/api/admin/users", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); const d = await r.json(); setMsg(d.error || "Staff account created."); }}>
      <input name="name" required placeholder="Name" className="input !w-40" /><input name="email" type="email" required placeholder="Email" className="input !w-56" /><input name="password" type="password" required placeholder="Password" className="input !w-40" /><button className="btn-primary">Create admin</button>{msg && <span className="text-sm">{msg}</span>}</form>
      <p className="text-xs text-slate-500 mt-3">Provider verification: verify providers from the Providers API — <code>POST /api/providers/:id/verify</code> with <code>{"{ \"isVerified\": true }"}</code>. Payouts &amp; refunds are managed via <code>/api/providers/payouts</code> and <code>/api/admin/refunds</code>.</p></div>}
  </div>);
}
