import mongoose, { Schema, models, model } from "mongoose";
const s = new Schema({
  siteName: { type: String, default: "HomeCare BD" },
  tagline: { type: String, default: "Trusted home services across Bangladesh" },
  phone: { type: String, default: "16247" },
  email: { type: String, default: "hello@homecarebd.com" },
  address: { type: String, default: "Dhaka, Bangladesh" },
  commissionPercent: { type: Number, default: 10 },
  heroTitle: { type: String, default: "Trusted home services, at your doorstep" },
  heroSubtitle: { type: String, default: "Verified professionals for AC, plumbing, cleaning and more — across Dhaka, Chattogram, Sylhet and Khulna." },
}, { timestamps: true });

export default (((models.WebsiteSettings as any) || model("WebsiteSettings", s)) as any);
