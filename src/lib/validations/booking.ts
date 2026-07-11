import { z } from "zod";

export const bookingSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(60, "Name is too long"),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[\d\s-]{8,15}$/, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email address"),
  date: z
    .string()
    .min(1, "Please select a date")
    .refine((value) => {
      const selected = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return selected >= today;
    }, "Date cannot be in the past"),
  time: z.string().min(1, "Please select a time"),
  roomType: z.string().min(1, "Please select a room type"),
  guests: z
    .number({ message: "Enter the number of guests" })
    .int()
    .min(1, "At least 1 guest is required")
    .max(30, "Max 30 guests per room"),
  specialRequest: z.string().max(500, "Max 500 characters").optional(),
});

export type BookingSchema = z.infer<typeof bookingSchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
});

export type NewsletterSchema = z.infer<typeof newsletterSchema>;
