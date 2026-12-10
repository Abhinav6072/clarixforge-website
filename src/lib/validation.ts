import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(150),
  phone: z.string().trim().max(30).optional().default(""),
  company: z.string().trim().max(120).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details (at least 10 characters).")
    .max(2500),
  websiteHoneypot: z.string().max(0, "Spam detected.").optional().default(""),
});

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(150),
  phone: z.string().trim().min(6, "Please provide a phone or WhatsApp number.").max(30),
  company: z.string().trim().max(120).optional().default(""),
  country: z.string().trim().min(2, "Please specify your country or region.").max(80),
  service: z.string().trim().min(2, "Please select a service.").max(100),
  budget: z.string().trim().min(2, "Please select an estimated budget range.").max(80),
  timeline: z.string().trim().max(80).optional().default("Flexible"),
  details: z
    .string()
    .trim()
    .min(15, "Please describe your project goals (at least 15 characters).")
    .max(4000),
  websiteHoneypot: z.string().max(0, "Spam detected.").optional().default(""),
});

export type ContactPayload = z.infer<typeof contactSchema>;
export type InquiryPayload = z.infer<typeof inquirySchema>;
