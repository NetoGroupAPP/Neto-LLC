import { z } from "zod";
// Avoid Zod’s dynamic code probe under the production script policy.
if (typeof window !== "undefined") z.config({ jitless: true });

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.email("Please enter a valid email address.").max(254),
  organization: z
    .string()
    .trim()
    .min(2, "Please enter your organization.")
    .max(160),
  phone: z
    .string()
    .trim()
    .max(30)
    .refine(
      (v) => !v || /^[+\d\s().-]{5,30}$/.test(v),
      "Please enter a valid phone number.",
    ),
  interest: z.enum(
    ["technology", "digital marketing", "app", "partnership", "general"],
    { error: "Please choose an interest." },
  ),
  message: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters about your idea.")
    .max(5000, "Please keep your message under 5,000 characters."),
  website: z.string().max(200).default(""),
  startedAt: z.number().int().positive(),
});
export type ContactInput = z.infer<typeof contactSchema>;
