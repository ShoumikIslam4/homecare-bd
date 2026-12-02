export const fmtBDT = (n: number) => `৳${Number(n || 0).toLocaleString("en-IN")}`;
export const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
export const TIME_SLOTS = ["08:00–10:00", "10:00–12:00", "12:00–14:00", "14:00–16:00", "16:00–18:00", "18:00–20:00"];
export const PAYMENT_METHODS = ["cash", "bkash", "nagad", "rocket", "card"] as const;
export const BOOKING_STATUSES = ["pending", "confirmed", "assigned", "accepted", "on_the_way", "in_progress", "completed", "cancelled", "rejected"] as const;
export const STATUS_LABEL: Record<string, string> = { pending: "Pending", confirmed: "Confirmed", assigned: "Provider Assigned", accepted: "Accepted", on_the_way: "On the Way", in_progress: "In Progress", completed: "Completed", cancelled: "Cancelled", rejected: "Rejected" };
export function cn(...c: (string | false | null | undefined)[]) { return c.filter(Boolean).join(" "); }
