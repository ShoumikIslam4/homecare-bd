import { connectDB } from "./db";
import { CATEGORIES, SERVICES, PROVIDERS, COUPONS, FAQS, BANNERS } from "./seed-data";
import { slugify } from "./utils";
import { hashPassword } from "./auth";
import ServiceCategory from "@/models/ServiceCategory";
import Service from "@/models/Service";
import User from "@/models/User";
import ProviderProfile from "@/models/ProviderProfile";
import Coupon from "@/models/Coupon";
import Faq from "@/models/Faq";
import Banner from "@/models/Banner";
import WebsiteSettings from "@/models/WebsiteSettings";

export async function seedCatalog() {
  await connectDB();
  const catMap = new Map<string, any>();
  for (let i = 0; i < CATEGORIES.length; i++) {
    const [name, description, icon, image] = CATEGORIES[i];
    const cat = await ServiceCategory.findOneAndUpdate({ slug: slugify(name) },
      { name, slug: slugify(name), description, icon, image, isActive: true, order: i }, { upsert: true, new: true });
    catMap.set(name, cat);
  }
  for (const s of SERVICES) {
    const cat = catMap.get(s.cat); if (!cat) continue;
    await Service.findOneAndUpdate({ slug: slugify(s.title) },
      { title: s.title, slug: slugify(s.title), categoryId: cat._id, description: s.desc, price: s.price, originalPrice: s.originalPrice, durationMinutes: s.mins, images: [s.img], inclusions: s.inclusions, locations: ["Dhaka","Chattogram","Sylhet","Khulna","Rajshahi","Barishal"], isActive: true, isFeatured: ["AC General Service & Cleaning","Full Home Cleaning (2 BHK)","Deep Cleaning (Full Flat)","House Shifting (1 BHK, Within City)"].includes(s.title) },
      { upsert: true, new: true });
  }
  for (const p of PROVIDERS) {
    const existing = await User.findOne({ email: p.email });
    const user = existing || await User.create({ name: p.name, email: p.email, phone: p.phone, passwordHash: await hashPassword("Provider123"), role: "provider" });
    const catIds = (await ServiceCategory.find({ name: { $in: p.cats } })).map((c: any) => c._id);
    await ProviderProfile.findOneAndUpdate({ userId: user._id },
      { userId: user._id, fullName: p.name, phone: p.phone, nidNumber: "NID-VERIFIED", nidVerified: true, isVerified: true, isActive: true, categories: catIds, experienceYears: p.exp, skills: p.skills, serviceAreas: p.areas, address: "Dhaka, Bangladesh", rating: 4.8, reviewCount: 12, photo: p.photo },
      { upsert: true, new: true });
  }
  for (const c of COUPONS) await Coupon.findOneAndUpdate({ code: c.code }, { ...c, isActive: true }, { upsert: true });
  await Faq.deleteMany({}); for (let i = 0; i < FAQS.length; i++) await Faq.create({ question: FAQS[i][0], answer: FAQS[i][1], order: i, isActive: true });
  await Banner.deleteMany({}); for (let i = 0; i < BANNERS.length; i++) await Banner.create({ ...BANNERS[i], order: i, isActive: true });
  await WebsiteSettings.findOneAndUpdate({}, { siteName: "HomeCare BD" }, { upsert: true });
  return { categories: CATEGORIES.length, services: SERVICES.length, providers: PROVIDERS.length };
}
/** Creates the FIRST super admin ONLY from env vars — never hardcoded. */
export async function createSuperAdmin() {
  const email = process.env.SEED_ADMIN_EMAIL, password = process.env.SEED_ADMIN_PASSWORD, name = process.env.SEED_ADMIN_NAME || "Admin";
  if (!email || !password) return null;
  await connectDB();
  const existing = await User.findOne({ email });
  if (existing) return existing;
  return User.create({ name, email, phone: "01700000000", passwordHash: await hashPassword(password), role: "super-admin" });
}
