import Link from "next/link";
import Image from "next/image";
import { Star, Clock } from "lucide-react";
import { fmtBDT } from "@/lib/utils";
export default function ServiceCard({ s }: { s: any }) {
  return (
    <Link href={`/services/${s.slug}`} className="card !p-0 overflow-hidden hover:shadow-md transition group">
      <div className="relative h-44 bg-slate-100">
        {s.images?.[0] && <Image src={s.images[0]} alt={s.title} fill className="object-cover group-hover:scale-105 transition" sizes="(max-width:768px) 100vw, 33vw" />}
        {s.originalPrice && <span className="absolute top-3 left-3 bg-accent text-white text-xs font-bold px-2 py-1 rounded-full">Save {fmtBDT(s.originalPrice - s.price)}</span>}
      </div>
      <div className="p-4">
        <h3 className="font-semibold line-clamp-2">{s.title}</h3>
        <p className="text-sm text-slate-500 line-clamp-2 mt-1">{s.description}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="font-bold text-primary text-lg">{fmtBDT(s.price)}{s.pricingType === "variable" ? " onwards" : ""}</span>
          <span className="flex items-center gap-1 text-sm"><Star size={14} className="fill-accent text-accent" />{s.rating || "New"} <span className="text-slate-400">({s.reviewCount || 0})</span></span>
        </div>
        <p className="flex items-center gap-1 text-xs text-slate-500 mt-2"><Clock size={13} />{s.durationMinutes || 60} min</p>
      </div>
    </Link>
  );
}
