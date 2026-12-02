"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { fmtBDT, STATUS_LABEL } from "@/lib/utils";
import Stars from "@/components/Stars";
export default function Page() {
  const { id } = useParams(); const [data, setData] = useState<any>(null); const [rating, setRating] = useState(5); const [comment, setComment] = useState(""); const [msg, setMsg] = useState("");
  const load = () => fetch(`/api/bookings/${id}`).then(r => r.json()).then(setData);
  useEffect(() => { load(); }, [id]);
  if (!data?.booking) return <p className="max-w-3xl mx-auto px-4 py-10">Loading…</p>;
  const b = data.booking;
  const act = async (status: string) => { const r = await fetch(`/api/bookings/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) }); const d = await r.json(); if (!r.ok) setMsg(d.error); else load(); };
  const invoice = () => { const w = window.open("", "_blank"); if (!w) return; w.document.write(`<h1>HomeCare BD — Invoice ${b.bookingNo}</h1><p>Service: ${b.serviceTitle}</p><p>Date: ${b.date} ${b.timeSlot}</p><p>Subtotal: ${fmtBDT(b.subtotal)}</p><p>Discount: ${fmtBDT(b.discount)}</p><p><b>Total: ${fmtBDT(b.total)}</b></p><p>Payment: ${b.paymentMethod} (${data.payment?.status || "pending"})</p>`); w.document.close(); w.print(); };
  return (<div className="max-w-3xl mx-auto px-4 py-10">
    <h1 className="text-2xl font-bold">{b.serviceTitle}</h1><p className="text-slate-500">{b.bookingNo} · {b.date} · {b.timeSlot}</p>
    <div className="card mt-5 space-y-2 text-sm"><p>Status: <b>{STATUS_LABEL[b.status]}</b></p><p>Address: {b.address?.street}, {b.address?.city}</p><p>Payment: {b.paymentMethod} — {data.payment?.status || "pending"}</p><p>Subtotal {fmtBDT(b.subtotal)} · Discount {fmtBDT(b.discount)} · <b>Total {fmtBDT(b.total)}</b></p></div>
    <h2 className="font-bold mt-6">Status history</h2><div className="space-y-2 mt-2">{(data.history || []).map((h: any) => <p key={h._id} className="text-sm bg-white border rounded-xl px-3 py-2">{STATUS_LABEL[h.status] || h.status} {h.note ? `— ${h.note}` : ""}</p>)}</div>
    <div className="flex flex-wrap gap-3 mt-6">
      {["pending", "confirmed", "assigned", "accepted"].includes(b.status) && <button onClick={() => act("cancelled")} className="btn-outline">Cancel booking</button>}
      <button onClick={invoice} className="btn-outline">Download invoice</button>
    </div>
    {b.status === "completed" && <div className="card mt-6"><h2 className="font-bold">Rate this service</h2><div className="mt-3"><Stars value={rating} onChange={setRating} /></div><textarea className="input mt-3" rows={3} value={comment} onChange={e => setComment(e.target.value)} placeholder="How was the service?" /><button className="btn-primary mt-3" onClick={async () => { const r = await fetch("/api/reviews", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ bookingId: b._id, rating, comment }) }); const d = await r.json(); setMsg(d.error || "Thank you! Your review was saved."); }}>Submit review</button></div>}
    {msg && <p className="text-sm mt-4 text-red-600">{msg}</p>}
  </div>);
}
