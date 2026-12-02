"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { fmtBDT, STATUS_LABEL } from "@/lib/utils";
export default function Page() {
  const [bookings, setBookings] = useState<any[]>([]);
  useEffect(() => { fetch("/api/bookings").then(r => r.json()).then(d => setBookings(d.bookings || [])); }, []);
  return (<div className="max-w-5xl mx-auto px-4 py-10"><h1 className="text-3xl font-bold">My bookings</h1><div className="space-y-3 mt-6">{bookings.map(b => <Link key={b._id} href={`/dashboard/bookings/${b._id}`} className="card !py-4 flex justify-between items-center"><span><b>{b.serviceTitle}</b><span className="text-sm text-slate-500 block">{b.bookingNo} · {b.date} · {b.timeSlot} · {b.paymentMethod}</span></span><span className="font-semibold">{STATUS_LABEL[b.status] || b.status} · {fmtBDT(b.total)}</span></Link>)}</div>{bookings.length === 0 && <p className="text-slate-500 mt-6">No bookings yet.</p>}</div>);
}
