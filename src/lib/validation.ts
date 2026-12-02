import { z } from "zod";
export const registerSchema = z.object({ name: z.string().min(2), email: z.string().email(), phone: z.string().min(11).max(15), password: z.string().min(6), role: z.enum(["customer", "provider"]).default("customer") });
export const loginSchema = z.object({ email: z.string().email(), password: z.string().min(1) });
export const bookingSchema = z.object({
  serviceId: z.string().min(1), date: z.string().min(1), timeSlot: z.string().min(1),
  address: z.object({ label: z.string().optional(), street: z.string().min(3), city: z.string().min(2), area: z.string().optional() }),
  instructions: z.string().optional(), couponCode: z.string().optional(), paymentMethod: z.enum(["cash", "bkash", "nagad", "rocket", "card"]),
  providerId: z.string().optional(),
});
export const reviewSchema = z.object({ bookingId: z.string(), rating: z.number().min(1).max(5), comment: z.string().min(3), serviceRating: z.number().min(1).max(5).optional(), providerRating: z.number().min(1).max(5).optional() });
export const categorySchema = z.object({ name: z.string().min(2), description: z.string().optional(), image: z.string().url().optional().or(z.literal("")), icon: z.string().optional(), isActive: z.boolean().optional(), order: z.number().optional() });
export const serviceSchema = z.object({ title: z.string().min(3), categoryId: z.string().min(1), description: z.string().min(10), price: z.number().min(0), originalPrice: z.number().optional(), durationMinutes: z.number().optional(), images: z.array(z.string()).optional(), inclusions: z.array(z.string()).optional(), locations: z.array(z.string()).optional(), isActive: z.boolean().optional(), isFeatured: z.boolean().optional() });
export const couponSchema = z.object({ code: z.string().min(3), type: z.enum(["percentage", "fixed"]), value: z.number().min(0), minOrder: z.number().optional(), maxDiscount: z.number().optional(), usageLimit: z.number().optional(), startDate: z.string().optional(), expiryDate: z.string().optional(), isActive: z.boolean().optional() });
export const ticketSchema = z.object({ subject: z.string().min(3), category: z.string().min(2), message: z.string().min(5) });
