import { z } from "zod";

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const TemplateCreateSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters"),
  slug: z
    .string()
    .min(2, "Slug must be at least 2 characters")
    .regex(slugRegex, "Slug must be URL-safe (lowercase, numbers, dashes)"),
  category: z.string().min(2, "Category is required"),
  summary: z.string().min(20, "Summary must be at least 20 characters"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  thumbnailUrl: z
    .string()
    .url("Thumbnail must be a valid URL")
    .optional()
    .or(z.literal("")),
  previewImages: z.array(z.string().url("Preview images must be valid URLs")).default([]),
  demoUrl: z.string().url("Demo URL must be a valid URL").optional().or(z.literal("")),
  liveUrl: z.string().url("Live URL must be a valid URL").optional().or(z.literal("")),
  features: z.array(z.string().min(1)).default([]),
  techStack: z.array(z.string().min(1)).default([]),
  priceFrom: z.coerce.number().int().nonnegative().optional(),
  currency: z.string().default("EUR"),
  isFeatured: z.boolean().optional(),
  isPublished: z.boolean().optional(),
  sortOrder: z.coerce.number().int().nonnegative().optional(),
});

export const TemplateUpdateSchema = TemplateCreateSchema.partial();

export type TemplateFormState = {
  status: "idle" | "error" | "success";
  message?: string;
  fieldErrors?: Record<string, string>;
};
