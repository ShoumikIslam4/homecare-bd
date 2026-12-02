import mongoose from "mongoose";
const MONGODB_URI = process.env.MONGODB_URI || "";
// Fail fast (no 10s buffering) when no database is configured.
mongoose.set("bufferCommands", false);
mongoose.set("bufferTimeoutMS", 2000);
// Cache the connection across hot reloads / serverless invocations (Vercel).
declare global { var __mongoose: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } | undefined; }
const cached = global.__mongoose || (global.__mongoose = { conn: null, promise: null });
export async function connectDB(): Promise<typeof mongoose | null> {
  if (cached.conn) return cached.conn;
  if (!MONGODB_URI) { console.warn("MONGODB_URI is not set — database features will return empty data."); return null; }
  if (!cached.promise) cached.promise = mongoose.connect(MONGODB_URI, { bufferCommands: false });
  try { cached.conn = await cached.promise; return cached.conn; }
  catch (e) { cached.promise = null; console.error("MongoDB connection failed:", e); return null; }
}
export async function dbOrNull() { return connectDB(); }
