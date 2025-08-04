import { z } from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_FILE_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export const leadFormSchema = z.object({
  firstName: z
    .string()
    .min(1, "First name is required")
    .max(50, "First name is too long"),
  lastName: z
    .string()
    .min(1, "Last name is required")
    .max(50, "Last name is too long"),
  email: z.email("Invalid email address"),
  linkedin: z
    .url("Invalid LinkedIn URL")
    .refine((url) => url.includes("linkedin.com"), "Must be a LinkedIn URL"),
  interestedVisas: z.array(z.string()).min(1, "Select at least one visa type"),
  resume: z
    .instanceof(File, { message: "Resume is required" })
    .refine(
      (file) => file.size <= MAX_FILE_SIZE,
      "File size must be less than 5MB"
    )
    .refine(
      (file) => ACCEPTED_FILE_TYPES.includes(file.type),
      "Only PDF and Word documents are accepted"
    ),
  additionalInfo: z.string().max(1000, "Maximum 1000 characters allowed"),
});

export type LeadFormData = z.infer<typeof leadFormSchema>;
