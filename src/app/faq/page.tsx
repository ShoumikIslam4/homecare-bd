import { getFaqs } from "@/lib/data";
export const dynamic = "force-dynamic";
export default async function Page() { const faqs = await getFaqs(); return (<div className="max-w-3xl mx-auto px-4 py-10"><h1 className="text-3xl font-bold">FAQ</h1><div className="space-y-3 mt-6">{faqs.map((f: any) => <details key={f._id} className="card"><summary className="font-semibold cursor-pointer">{f.question}</summary><p className="text-sm text-slate-600 mt-2">{f.answer}</p></details>)}</div></div>); }
