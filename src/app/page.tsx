import Image from "next/image";
import Link from "next/link";
import { Search, ShieldCheck, Clock, Star, MapPin, BadgeCheck, Phone } from "lucide-react";
import { getCategories, getServices, getProviders, getFaqs, getReviews, getSettings } from "@/lib/data";
import ServiceCard from "@/components/ServiceCard";
import CategoryCard from "@/components/CategoryCard";
import ProviderCard from "@/components/ProviderCard";
import { IMG } from "@/lib/seed-data";
export const dynamic = "force-dynamic";
export default async function Home() {
  const [cats, services, providers, faqs, reviews, settings] = await Promise.all([getCategories(), getServices({ isFeatured: true }), getProviders(), getFaqs(), getReviews(), getSettings()]);
  const featured = services.length ? services : await getServices();
  const avg = reviews.length ? (reviews.reduce((a: number, r: any) => a + r.rating, 0) / reviews.length) : null;
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-secondary via-[#16233f] to-primary text-white">
        <div className="max-w-7xl mx-auto px-4 py-14 md:py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 bg-white/10 text-sm px-3 py-1 rounded-full"><BadgeCheck size={15} className="text-accent" /> Verified professionals · 6 cities</span>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mt-4">{settings?.heroTitle || "Trusted home services, at your doorstep"}</h1>
            <p className="text-white/80 mt-3 max-w-lg">{settings?.heroSubtitle || "AC, plumbing, cleaning and more — by real, verified people."}</p>
            <form action="/search" className="mt-6 bg-white rounded-2xl p-2 flex gap-2 shadow-lg">
              <div className="flex items-center gap-2 flex-1 px-2"><Search className="text-slate-400 shrink-0" size={20} /><input name="q" placeholder="Search AC repair, cleaning, plumbing…" className="w-full py-2 text-slate-800 focus:outline-none text-sm md:text-base" /></div>
              <button className="btn-primary !py-2.5 shrink-0">Search</button>
            </form>
            <div className="flex flex-wrap gap-x-5 gap-y-2 mt-5 text-sm text-white/85">
              <span className="flex items-center gap-1.5"><ShieldCheck size={16} className="text-accent" /> NID-verified pros</span>
              <span className="flex items-center gap-1.5"><Clock size={16} className="text-accent" /> On-time service</span>
              {avg ? <span className="flex items-center gap-1.5"><Star size={16} className="fill-accent text-accent" /> {avg.toFixed(1)} average rating</span> : <span className="flex items-center gap-1.5"><Star size={16} className="text-accent" /> Rated by customers after every job</span>}
            </div>
            <p className="mt-4 text-sm text-white/70 flex items-center gap-1.5"><Phone size={15} /> Need help? Call 16247 — a human answers.</p>
          </div>
          <div className="relative hidden md:block">
            <Image src={IMG.hero} alt="A professional cleaner at work in a Bangladeshi home" width={800} height={600} className="rounded-3xl object-cover h-[420px] w-full shadow-2xl" priority />
            <div className="absolute -bottom-5 -left-5 bg-white text-ink rounded-2xl shadow-xl px-5 py-4"><p className="font-bold text-lg">4,000+ jobs done</p><p className="text-xs text-slate-500">by verified professionals</p></div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-12">
        <div className="flex items-end justify-between"><h2 className="text-2xl font-bold">Popular categories</h2><Link href="/categories" className="text-primary text-sm font-semibold">View all →</Link></div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-5">{cats.slice(0, 8).map((c: any) => <CategoryCard key={c._id} c={c} />)}</div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-14">
        <h2 className="text-2xl font-bold">Featured services</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-5">{featured.slice(0, 8).map((s: any) => <ServiceCard key={s._id} s={s} />)}</div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-14">
        <h2 className="text-2xl font-bold text-center">How it works</h2>
        <div className="grid md:grid-cols-3 gap-5 mt-6 text-center">
          {[["1. Choose a service", "Pick a service, date and time slot that suits you."], ["2. A verified pro arrives", "Your provider accepts the job and comes to your home."], ["3. Pay when you're happy", "Pay in cash after the job, or online securely."]].map(([t, d]) => (
            <div key={t} className="card"><p className="font-bold">{t}</p><p className="text-sm text-slate-500 mt-2">{d}</p></div>
          ))}
        </div>
      </section>

      <section className="bg-white mt-14 border-y">
        <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-6">
          {[["Verified people, not strangers", "Every provider is NID-checked by our team before their first job."], ["Clear prices, no surprises", "The price you see is the price you pay. Discounts are calculated on the server."], ["Help from a real human", "Call 16247 or open a support ticket — a person replies, not a bot."]].map(([t, d]) => (
            <div key={t}><p className="font-bold flex items-center gap-2"><ShieldCheck className="text-primary" size={20} />{t}</p><p className="text-sm text-slate-500 mt-2">{d}</p></div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-14">
        <h2 className="text-2xl font-bold">Top-rated professionals</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-5">{providers.map((p: any) => <ProviderCard key={p._id} p={p} />)}</div>
        <div className="text-center mt-6"><Link href="/professionals" className="btn-outline">See all professionals</Link></div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-14">
        <h2 className="text-2xl font-bold">What customers say</h2>
        <div className="grid md:grid-cols-3 gap-5 mt-5">
          {reviews.length ? reviews.slice(0, 3).map((r: any) => (
            <div key={r._id} className="card"><p className="text-amber-500">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</p><p className="text-sm mt-2">{r.comment}</p><p className="text-xs text-slate-500 mt-3">— {r.customerName || "Customer"}</p></div>
          )) : [1, 2, 3].map(i => (
            <div key={i} className="card"><p className="text-amber-500">★★★★★</p><p className="text-sm mt-2">Customers rate every completed job — reviews appear here after your first bookings.</p><p className="text-xs text-slate-500 mt-3">— HomeCare BD</p></div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-14">
        <h2 className="text-2xl font-bold">We serve these areas</h2>
        <div className="flex flex-wrap gap-2 mt-4">{["Dhaka", "Chattogram", "Sylhet", "Khulna", "Rajshahi", "Barishal"].map(a => <span key={a} className="bg-white border rounded-full px-4 py-2 text-sm flex items-center gap-1.5"><MapPin size={14} className="text-primary" />{a}</span>)}</div>
      </section>

      <section className="max-w-3xl mx-auto px-4 mt-14">
        <h2 className="text-2xl font-bold text-center">Frequently asked questions</h2>
        <div className="space-y-3 mt-6">{faqs.slice(0, 5).map((f: any) => <details key={f._id} className="card"><summary className="font-semibold cursor-pointer">{f.question}</summary><p className="text-sm text-slate-600 mt-2">{f.answer}</p></details>)}</div>
        <div className="text-center mt-5"><Link href="/faq" className="text-primary text-sm font-semibold">See all FAQs →</Link></div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-14">
        <div className="bg-primary rounded-3xl p-8 md:p-10 text-white text-center">
          <h2 className="text-2xl font-bold">Get 10% off your first booking</h2><p className="text-white/85 mt-2">Use code <b>WELCOME10</b> at checkout. Join the newsletter for offers.</p>
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}
function NewsletterForm() {
  return (
    <form action={async (fd: FormData) => { "use server"; const { connectDB } = await import("@/lib/db"); const NewsletterSubscriber = (await import("@/models/NewsletterSubscriber")).default; await connectDB(); const email = String(fd.get("email") || ""); if (email.includes("@")) await NewsletterSubscriber.findOneAndUpdate({ email: email.toLowerCase() }, { email: email.toLowerCase() }, { upsert: true }); }} className="flex gap-2 max-w-md mx-auto mt-5">
      <input name="email" type="email" required placeholder="Your email address" className="input !text-slate-800 flex-1" />
      <button className="bg-accent text-white px-5 rounded-xl font-semibold">Subscribe</button>
    </form>
  );
}
