import mongoose, { Schema, models, model } from "mongoose";
const s = new Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
  category: { type: String, default: "General" },
  isActive: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
}, { timestamps: true });

export default (((models.Faq as any) || model("Faq", s)) as any);
