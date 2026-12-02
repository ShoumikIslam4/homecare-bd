import { getProviders } from "@/lib/data";
import ProviderCard from "@/components/ProviderCard";
export const dynamic = "force-dynamic";
export default async function Page() { const providers = await getProviders(); return (<div className="max-w-7xl mx-auto px-4 py-10"><h1 className="text-3xl font-bold">Top-rated professionals</h1><p className="text-slate-500 mt-1">Every professional here is NID-verified by our admin team.</p><div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-6">{providers.map((p: any) => <ProviderCard key={p._id} p={p} />)}</div></div>); }
