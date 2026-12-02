"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Phone, Bell, User, LogOut, Home, Wrench } from "lucide-react";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [unread, setUnread] = useState(0);
  useEffect(() => {
    fetch("/api/auth/me").then(r => r.json()).then(d => setUser(d.user));
    fetch("/api/notifications").then(r => r.json()).then(d => setUnread((d.notifications || []).filter((n: any) => !n.isRead).length)).catch(() => {});
  }, []);
  const logout = async () => { await fetch("/api/auth/logout", { method: "POST" }); location.href = "/"; };
  const dash = user?.role === "admin" || user?.role === "super-admin" ? "/admin" : user?.role === "provider" ? "/provider" : "/dashboard";
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-secondary"><span className="w-9 h-9 rounded-xl bg-primary text-white grid place-items-center"><Home size={20} /></span>HomeCare <span className="text-primary">BD</span></Link>
        <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
          <Link href="/services">Services</Link><Link href="/categories">Categories</Link><Link href="/professionals">Professionals</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link>
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <a href="tel:16247" className="flex items-center gap-1.5 text-sm font-semibold text-secondary"><Phone size={16} className="text-primary" />16247</a>
          {user ? (<>
            <Link href="/dashboard/notifications" className="relative p-2 rounded-full hover:bg-slate-100"><Bell size={18} />{unread > 0 && <span className="absolute -top-0.5 -right-0.5 bg-accent text-white text-[10px] w-4 h-4 rounded-full grid place-items-center">{unread}</span>}</Link>
            <Link href={dash} className="flex items-center gap-1.5 text-sm font-semibold"><User size={18} />{user.name.split(" ")[0]}</Link>
            <button onClick={logout} className="p-2 rounded-full hover:bg-slate-100" title="Log out"><LogOut size={18} /></button>
          </>) : (<><Link href="/login" className="btn-outline !py-2">Log in</Link><Link href="/register" className="btn-primary !py-2">Sign up</Link></>)}
        </div>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="md:hidden border-t px-4 py-4 space-y-3 bg-white">
          <Link href="/services" className="block font-medium">Services</Link>
          <Link href="/categories" className="block font-medium">Categories</Link>
          <Link href="/professionals" className="block font-medium">Professionals</Link>
          <Link href="/about" className="block font-medium">About</Link>
          <Link href="/contact" className="block font-medium">Contact</Link>
          {user ? <Link href={dash} className="btn-primary block text-center">My Dashboard</Link> : <Link href="/login" className="btn-primary block text-center">Log in / Sign up</Link>}
        </div>
      )}
      {/* Mobile bottom navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-2 z-50 text-[11px] font-medium text-slate-600">
        <Link href="/" className="flex flex-col items-center gap-0.5"><Home size={20} className="text-primary" />Home</Link>
        <Link href="/services" className="flex flex-col items-center gap-0.5"><Wrench size={20} />Services</Link>
        <Link href="/categories" className="flex flex-col items-center gap-0.5"><Menu size={20} />Categories</Link>
        <Link href={user ? dash : "/login"} className="flex flex-col items-center gap-0.5"><User size={20} />Account</Link>
      </nav>
    </header>
  );
}
