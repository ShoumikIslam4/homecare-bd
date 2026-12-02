import mongoose, { Schema, models, model } from "mongoose";
const s = new Schema({
  adminId: { type: Schema.Types.ObjectId, ref: "User" },
  action: { type: String, required: true },
  details: { type: String, default: "" },
}, { timestamps: true });

export default (((models.AuditLog as any) || model("AuditLog", s)) as any);
