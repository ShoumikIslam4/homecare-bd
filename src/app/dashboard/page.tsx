"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { fmtBDT, STATUS_LABEL } from "@/lib/utils";
export default function Page() {
  const [bookings, setBookings] = useState<any[]>([]); const [notifs, setNotifs] = useState<any[]>([]);
  useEffect(() => { fetch("/api/bookings").then(r => r.json()).then(d => setBookings(d.bookings || [])); fetch("/api/notifications").then(r => r.json()).then(d => setNotifs(d.notifications || [])); }, []);
  const total = bookings.length, pending = bookings.filter(b => ["pending", "assigned", "confirmed"].includes(b.status)).length;
  const done = bookings.filter(b => b.status === "completed").length, cancelled = bookings.filter(b => b.status === "cancelled").length;
  const spent = bookings.filter(b => b.status === "completed").reduce((a, b) => a + b.total, 0);
  return (<div className="max-w-7xl mx-auto px-4 py-10">
    <h1 className="text-3xl font-bold">My dashboard</h1>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
      {[["Total bookings", total], ["Pending", pending], ["Completed", done], ["Cancelled", cancelled]].map(([l, v]) => <div key={l as string} className="card"><p className="text-sm text-slate-500">{l}</p><p className="text-3xl font-bold mt-1">{v}</p></div>)}
    </div>
    <p className="mt-4 text-slate-600">Total spent on completed jobs: <b>{fmtBDT(spent)}</b> · Unread notifications: <b>{notifs.filter(n => !n.isRead).length}</b></p>
    <div className="flex flex-wrap gap-3 mt-4"><Link href="/dashboard/bookings" className="btn-primary">My bookings</Link><Link href="/dashboard/support" className="btn-outline">Support tickets</Link><Link href="/dashboard/notifications" className="btn-outline">Notifications</Link><Link href="/services" className="btn-outline">Book a service</Link></div>
    <h2 className="font-bold text-lg mt-8">Recent bookings</h2>
    <div className="space-y-3 mt-3">{bookings.slice(0, 6).map(b => <Link key={b._id} href={`/dashboard/bookings/${b._id}`} className="card !py-3 flex justify-between items-center"><span><b>{b.serviceTitle}</b><span className="text-sm text-slate-500 block">{b.date} · {b.timeSlot}</span></span><span className="text-sm font-semibold">{STATUS_LABEL[b.status] || b.status} · {fmtBDT(b.total)}</span></Link>)}</div>
    {bookings.length === 0 && <p className="text-slate-500 mt-4">No bookings yet. <Link href="/services" className="text-primary font-semibold">Book your first service →</Link></p>}
  </div>);
}
