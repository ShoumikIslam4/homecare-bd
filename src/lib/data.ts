import { connectDB } from "./db";
import ServiceCategory from "@/models/ServiceCategory";
import Service from "@/models/Service";
import ProviderProfile from "@/models/ProviderProfile";
import Faq from "@/models/Faq";
import Banner from "@/models/Banner";
import Review from "@/models/Review";
import WebsiteSettings from "@/models/WebsiteSettings";
// Server-side data access used by public pages. Returns [] when the DB is
// not configured/connected (e.g. during `next build` with no env), never mock UI data.
export async function getCategories() { try { if (!(await connectDB())) return []; return await ServiceCategory.find({ isActive: true }).sort({ order: 1 }).lean(); } catch { return []; } }
export async function getServices(filter: Record<string, unknown> = {}) { try { if (!(await connectDB())) return []; return await Service.find({ isActive: true, ...filter }).sort({ createdAt: -1 }).lean(); } catch { return []; } }
export async function getServiceBySlug(slug: string) { try { if (!(await connectDB())) return null; return await Service.findOne({ slug, isActive: true }).lean(); } catch { return null; } }
export async function getProviders() { try { if (!(await connectDB())) return []; return await ProviderProfile.find({ isVerified: true, isActive: true }).sort({ rating: -1 }).limit(8).lean(); } catch { return []; } }
export async function getFaqs() { try { if (!(await connectDB())) return []; return await Faq.find({ isActive: true }).sort({ order: 1 }).lean(); } catch { return []; } }
export async function getBanners() { try { if (!(await connectDB())) return []; return await Banner.find({ isActive: true }).sort({ order: 1 }).lean(); } catch { return []; } }
export async function getReviews(limit = 6) { try { if (!(await connectDB())) return []; return await Review.find({ isApproved: true }).sort({ createdAt: -1 }).limit(limit).lean(); } catch { return []; } }
export async function getSettings() { try { if (!(await connectDB())) return null; return await WebsiteSettings.findOne().lean(); } catch { return null; } }
