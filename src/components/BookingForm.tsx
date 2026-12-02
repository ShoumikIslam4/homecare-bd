"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { TIME_SLOTS, fmtBDT } from "@/lib/utils";
export default function BookingForm({ service }: { service: any }) {
  const router = useRouter();
  const [date, setDate] = useState(""); const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [street, setStreet] = useState(""); const [city, setCity] = useState("Dhaka");
  const [instructions, setInstructions] = useState(""); const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0); const [couponMsg, setCouponMsg] = useState("");
  const [method, setMethod] = useState("cash"); const [err, setErr] = useState(""); const [loading, setLoading] = useState(false);
  const total = service.price - discount;
  const applyCoupon = async () => {
    const r = await fetch("/api/coupons/validate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code: coupon, serviceId: service._id }) });
    const d = await r.json();
    if (d.valid) { setDiscount(d.discount); setCouponMsg(`Coupon applied — you save ${fmtBDT(d.discount)}`); } else { setDiscount(0); setCouponMsg(d.error || "Invalid coupon"); }
  };
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setErr(""); setLoading(true);
    const r = await fetch("/api/bookings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ serviceId: service._id, date, timeSlot: slot, address: { street, city }, instructions, couponCode: coupon || undefined, paymentMethod: method }) });
    const d = await r.json(); setLoading(false);
    if (!r.ok) { if (r.status === 401) router.push("/login"); else setErr(d.error || "Booking failed"); return; }
    router.push(`/dashboard/bookings/${d.booking._id}`);
  };
  return (
    <form onSubmit={submit} className="card space-y-4 sticky top-24">
      <p className="text-2xl font-bold text-primary">{fmtBDT(service.price)}</p>
      <div><label className="label">Service date</label><input type="date" required className="input" value={date} onChange={e => setDate(e.target.value)} min={new Date().toISOString().slice(0, 10)} /></div>
      <div><label className="label">Time slot</label><div className="grid grid-cols-2 gap-2">{TIME_SLOTS.map(s => <button type="button" key={s} onClick={() => setSlot(s)} className={`text-xs py-2 rounded-lg border ${slot === s ? "bg-primary text-white border-primary" : "border-slate-300"}`}>{s}</button>)}</div></div>
      <div><label className="label">Street address</label><input required className="input" value={street} onChange={e => setStreet(e.target.value)} placeholder="House, road, area" /></div>
      <div><label className="label">City</label><select className="input" value={city} onChange={e => setCity(e.target.value)}>{["Dhaka", "Chattogram", "Sylhet", "Khulna", "Rajshahi", "Barishal"].map(c => <option key={c}>{c}</option>)}</select></div>
      <div><label className="label">Instructions (optional)</label><textarea className="input" rows={2} value={instructions} onChange={e => setInstructions(e.target.value)} placeholder="Gate code, floor, anything the provider should know" /></div>
      <div><label className="label">Coupon code</label><div className="flex gap-2"><input className="input" value={coupon} onChange={e => setCoupon(e.target.value.toUpperCase())} placeholder="WELCOME10" /><button type="button" onClick={applyCoupon} className="btn-outline !py-2">Apply</button></div>{couponMsg && <p className="text-xs mt-1 text-emerald-600">{couponMsg}</p>}</div>
      <div><label className="label">Payment method</label><div className="grid grid-cols-3 gap-2">{["cash", "bkash", "nagad", "rocket", "card"].map(m => <button type="button" key={m} onClick={() => setMethod(m)} className={`capitalize text-sm py-2 rounded-lg border ${method === m ? "bg-primary text-white border-primary" : "border-slate-300"}`}>{m === "cash" ? "Cash" : m}</button>)}</div>
      {method !== "cash" && <p className="text-xs text-amber-700 bg-amber-50 p-2 rounded-lg mt-2">Online payment is recorded as pending until the official gateway verifies it. We never mark it paid without verification.</p>}</div>
      <div className="border-t pt-3 space-y-1 text-sm"><p className="flex justify-between"><span>Service</span><span>{fmtBDT(service.price)}</span></p><p className="flex justify-between text-emerald-600"><span>Discount</span><span>− {fmtBDT(discount)}</span></p><p className="flex justify-between font-bold text-base"><span>Total</span><span>{fmtBDT(total)}</span></p></div>
      {err && <p className="text-sm text-red-600">{err}</p>}
      <button disabled={loading} className="btn-primary w-full">{loading ? "Booking…" : "Confirm Booking"}</button>
      <p className="text-xs text-slate-500 text-center">Pay in cash after the job, or pay online securely.</p>
    </form>
  );
}
