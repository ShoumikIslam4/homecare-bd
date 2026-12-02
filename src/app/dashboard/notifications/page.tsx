"use client";
import { useEffect, useState } from "react";
export default function Page() {
  const [n, setN] = useState<any[]>([]);
  const load = () => fetch("/api/notifications").then(r => r.json()).then(d => setN(d.notifications || []));
  useEffect(() => { load(); }, []);
  return (<div className="max-w-3xl mx-auto px-4 py-10"><div className="flex justify-between items-center"><h1 className="text-3xl font-bold">Notifications</h1><button className="btn-outline !py-2" onClick={async () => { await fetch("/api/notifications", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: "{}" }); load(); }}>Mark all read</button></div>
  <div className="space-y-3 mt-6">{n.map(x => <div key={x._id} className={`card ${x.isRead ? "opacity-70" : ""}`}><p className="font-semibold">{x.title}</p><p className="text-sm text-slate-600">{x.message}</p></div>)}</div>{n.length === 0 && <p className="text-slate-500 mt-6">No notifications yet.</p>}</div>);
}
