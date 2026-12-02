import { connectDB } from "@/lib/db";
import Service from "@/models/Service";
import ServiceCategory from "@/models/ServiceCategory";
import ServiceCard from "@/components/ServiceCard";
export const dynamic = "force-dynamic";
export default async function Page({ searchParams }: { searchParams: { q?: string; category?: string } }) {
  await connectDB();
  const q = searchParams.q || ""; let filter: any = { isActive: true };
  if (searchParams.category) { const cat = await ServiceCategory.findOne({ slug: searchParams.category }); if (cat) filter.categoryId = cat._id; }
  if (q) filter.$or = [{ title: { $regex: q, $options: "i" } }, { description: { $regex: q, $options: "i" } }];
  let services: any[] = [];
  try { services = await Service.find(filter).sort({ createdAt: -1 }).lean(); } catch { services = []; }
  return (<div className="max-w-7xl mx-auto px-4 py-10"><h1 className="text-2xl font-bold">Search results{q ? ` for “${q}”` : ""}</h1><p className="text-slate-500 mt-1">{services.length} found</p><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">{services.map((s: any) => <ServiceCard key={s._id} s={s} />)}</div>{services.length === 0 && <p className="text-slate-500 mt-6">No services found. Try another keyword or browse <a className="text-primary" href="/services">all services</a>.</p>}</div>);
}
