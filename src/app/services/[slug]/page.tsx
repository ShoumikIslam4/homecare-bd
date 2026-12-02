import { notFound } from "next/navigation";
import Image from "next/image";
import { Star, Clock, Check, MapPin } from "lucide-react";
import { getServiceBySlug, getServices } from "@/lib/data";
import ServiceCard from "@/components/ServiceCard";
import BookingForm from "@/components/BookingForm";
import { fmtBDT } from "@/lib/utils";
export const dynamic = "force-dynamic";
export default async function Page({ params }: { params: { slug: string } }) {
  const s = await getServiceBySlug(params.slug);
  if (!s) notFound();
  const related = (await getServices({ categoryId: s.categoryId })).filter((x: any) => String(x._id) !== String(s._id)).slice(0, 4);
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        {s.images?.[0] && <Image src={s.images[0]} alt={s.title} width={900} height={500} className="rounded-3xl object-cover w-full h-72 md:h-96" />}
        <h1 className="text-3xl font-bold mt-6">{s.title}</h1>
        <p className="flex items-center gap-3 text-sm text-slate-500 mt-2"><span className="flex items-center gap-1"><Star size={15} className="fill-accent text-accent" />{s.rating || "New"} ({s.reviewCount || 0} reviews)</span><span className="flex items-center gap-1"><Clock size={15} />{s.durationMinutes} min</span><span className="flex items-center gap-1"><MapPin size={15} />{(s.locations || []).slice(0, 3).join(", ")}</span></p>
        <p className="text-slate-600 mt-4">{s.description}</p>
        <h2 className="font-bold text-lg mt-8">What&apos;s included</h2>
        <ul className="grid sm:grid-cols-2 gap-2 mt-3">{(s.inclusions || []).map((i: string) => <li key={i} className="flex gap-2 text-sm bg-white border rounded-xl px-3 py-2"><Check size={16} className="text-emerald-600 shrink-0 mt-0.5" />{i}</li>)}</ul>
        {related.length > 0 && <><h2 className="font-bold text-lg mt-10">Related services</h2><div className="grid sm:grid-cols-2 gap-5 mt-4">{related.map((x: any) => <ServiceCard key={x._id} s={x} />)}</div></>}
      </div>
      <BookingForm service={JSON.parse(JSON.stringify(s))} />
    </div>
  );
}
