import mongoose, { Schema, models, model } from "mongoose";
const s = new Schema({
  providerId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
  amount: { type: Number, required: true },
  method: { type: String, default: "bkash" },
  account: { type: String, default: "" },
  status: { type: String, enum: ["requested","approved","paid","rejected"], default: "requested", index: true },
}, { timestamps: true });

export default (((models.ProviderPayout as any) || model("ProviderPayout", s)) as any);
