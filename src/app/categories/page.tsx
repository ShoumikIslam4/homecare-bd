import { getCategories } from "@/lib/data";
import CategoryCard from "@/components/CategoryCard";
export const dynamic = "force-dynamic";
export default async function Page() { const cats = await getCategories(); return (<div className="max-w-7xl mx-auto px-4 py-10"><h1 className="text-3xl font-bold">All categories</h1><div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">{cats.map((c: any) => <CategoryCard key={c._id} c={c} />)}</div>{cats.length === 0 && <p className="text-slate-500 mt-6">No categories yet — run <code>npm run seed</code> to populate the database.</p>}</div>); }
