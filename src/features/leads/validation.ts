import { z } from "zod";

export const leadStatuses = ["NEW", "CONTACTED", "QUALIFIED", "WON", "LOST"] as const;
export const leadSources = ["WEBSITE", "REFERRAL", "SOCIAL", "OUTBOUND", "OTHER"] as const;
export const leadPriorities = ["LOW", "MEDIUM", "HIGH"] as const;

const optionalText = (limit: number) => z.string().trim().max(limit).optional();

export const leadInputSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  company: optionalText(160),
  email: z.union([z.literal(""), z.string().trim().max(254).email("Enter a valid email")]).optional(),
  phone: z.string().trim().max(32).refine(
    (value) => value === "" || (/^\+?[\d\s().-]+$/.test(value) && value.replace(/\D/g, "").length >= 7 && value.replace(/\D/g, "").length <= 15),
    "Enter a valid phone number",
  ).optional(),
  source: z.enum(leadSources).default("OTHER"),
  status: z.enum(leadStatuses).default("NEW"),
  priority: z.enum(leadPriorities).default("MEDIUM"),
  notes: optionalText(4000),
});

export type LeadInput = z.infer<typeof leadInputSchema>;
