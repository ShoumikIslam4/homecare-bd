import { getServices, getCategories } from "@/lib/data";
import ServiceCard from "@/components/ServiceCard";
export const dynamic = "force-dynamic";
export default async function Page({ searchParams }: { searchParams: { category?: string } }) {
  const cats = await getCategories();
  const cat = cats.find((c: any) => c.slug === searchParams.category);
  const services = await getServices(cat ? { categoryId: cat._id } : {});
  return (<div className="max-w-7xl mx-auto px-4 py-10"><h1 className="text-3xl font-bold">{cat ? cat.name : "All services"}</h1><p className="text-slate-500 mt-1">{services.length} services · prices in BDT</p><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">{services.map((s: any) => <ServiceCard key={s._id} s={s} />)}</div>{services.length === 0 && <p className="text-slate-500 mt-6">No services yet — run <code>npm run seed</code>.</p>}</div>);
}
