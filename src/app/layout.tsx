import "./globals.css";
import type { Metadata } from "next";
import { Inter, Hind_Siliguri } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const hind = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-hind" });
export const metadata: Metadata = {
  title: "HomeCare BD — Trusted Home Services in Bangladesh",
  description: "Verified professionals for AC, plumbing, electrical, cleaning, painting and more — across Bangladesh.",
  openGraph: { title: "HomeCare BD", description: "Trusted home services, at your doorstep.", type: "website" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${hind.variable}`}>
        <Navbar />
        <main className="min-h-[70vh] pb-20 md:pb-0">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
