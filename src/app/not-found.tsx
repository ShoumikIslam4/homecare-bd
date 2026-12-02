import Link from "next/link";
export default function NotFound() { return (<div className="max-w-xl mx-auto px-4 py-20 text-center"><h1 className="text-4xl font-bold">Page not found</h1><p className="text-slate-500 mt-2">This page does not exist or was moved.</p><Link href="/" className="btn-primary inline-block mt-6">Go home</Link></div>); }
