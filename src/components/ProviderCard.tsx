import Image from "next/image";
import { Star, MapPin, Briefcase } from "lucide-react";
export default function ProviderCard({ p }: { p: any }) {
  return (
    <div className="card text-center">
      {p.photo && <Image src={p.photo} alt={p.fullName} width={96} height={96} className="w-24 h-24 rounded-full object-cover mx-auto" />}
      <p className="font-semibold mt-3">{p.fullName}</p>
      <p className="text-sm text-amber-500 flex items-center justify-center gap-1"><Star size={14} className="fill-amber-400 text-amber-400" />{p.rating || "New"} · {p.reviewCount || 0} reviews</p>
      <p className="text-xs text-slate-500 mt-2 flex items-center justify-center gap-1"><Briefcase size={12} />{p.experienceYears} yrs experience</p>
      <p className="text-xs text-slate-500 flex items-center justify-center gap-1"><MapPin size={12} />{(p.serviceAreas || []).join(", ")}</p>
      <p className="text-xs mt-2 text-slate-600">{(p.skills || []).slice(0, 3).join(" · ")}</p>
    </div>
  );
}
