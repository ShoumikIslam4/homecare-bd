import Link from "next/link";
export default function Footer() {
  return (
    <footer className="bg-secondary text-slate-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 grid gap-8 md:grid-cols-4">
        <div><p className="text-white font-bold text-lg">HomeCare BD</p><p className="text-sm mt-2">Trusted home services across Bangladesh. Verified professionals, clear prices, pay when you are happy.</p></div>
        <div><p className="text-white font-semibold mb-3">Services</p><div className="space-y-2 text-sm"><Link href="/services" className="block">All Services</Link><Link href="/categories" className="block">Categories</Link><Link href="/professionals" className="block">Professionals</Link></div></div>
        <div><p className="text-white font-semibold mb-3">Company</p><div className="space-y-2 text-sm"><Link href="/about" className="block">About Us</Link><Link href="/contact" className="block">Contact</Link><Link href="/faq" className="block">FAQ</Link></div></div>
        <div><p className="text-white font-semibold mb-3">Legal</p><div className="space-y-2 text-sm"><Link href="/privacy" className="block">Privacy Policy</Link><Link href="/terms" className="block">Terms &amp; Conditions</Link><Link href="/login" className="block">Log in</Link></div></div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs">© {new Date().getFullYear()} HomeCare BD. All rights reserved. Helpline: 16247</div>
    </footer>
  );
}
