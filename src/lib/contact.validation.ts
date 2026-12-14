import { z } from "zod";

export const contactSubmissionInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name.")
    .max(100, "Name must be 100 characters or fewer.")
    .regex(/^[^\u0000-\u001f\u007f]*$/, "Name contains unsupported characters."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(254, "Email must be 254 characters or fewer."),
  subject: z
    .string()
    .trim()
    .min(5, "Subject must be at least 5 characters.")
    .max(120, "Subject must be 120 characters or fewer.")
    .regex(/^[^\u0000-\u001f\u007f]*$/, "Subject contains unsupported characters."),
  message: z
    .string()
    .trim()
    .min(20, "Message must be at least 20 characters.")
    .max(5000, "Message must be 5,000 characters or fewer."),
  website: z.string().max(255).optional(),
});

export type ContactSubmissionInput = z.infer<typeof contactSubmissionInputSchema>;