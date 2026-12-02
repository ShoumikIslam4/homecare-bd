import mongoose, { Schema, models, model } from "mongoose";
const s = new Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export default (((models.NewsletterSubscriber as any) || model("NewsletterSubscriber", s)) as any);
