import mongoose, { Schema, models, model } from "mongoose";
const s = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
  label: { type: String, default: "Home" },
  street: { type: String, required: true },
  area: { type: String, default: "" },
  city: { type: String, required: true },
  isDefault: { type: Boolean, default: false },
}, { timestamps: true });

export default (((models.Address as any) || model("Address", s)) as any);
