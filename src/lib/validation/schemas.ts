import { z } from "zod";

export const contactMessageSchema = z.object({
  sender_name: z.string().trim().min(2, "Name is too short").max(120),
  sender_email: z.string().trim().email("Invalid email address").max(160),
  subject: z.string().trim().min(2, "Subject is too short").max(180),
  message: z.string().trim().min(5, "Message is too short").max(4000),
  website: z.string().max(0).optional(), // Honeypot field
});

export const applicationSchema = z.object({
  name: z.string().trim().min(2).max(120),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens only"),
  short_description: z.string().trim().min(10).max(320),
  full_description: z.string().trim().max(5000).default(""),
  category_id: z.string().uuid().nullable().optional(),
  icon_url: z.string().trim().url().nullable().optional().or(z.literal("")),
  hero_image_url: z.string().trim().url().nullable().optional().or(z.literal("")),
  status: z.enum(["available", "in_development", "unavailable"]),
  platform: z.string().trim().min(2).max(60).default("Android"),
  minimum_os: z.string().trim().max(60).default("Android 8.0+"),
  release_year: z.coerce.number().int().min(2020).max(2050).default(2026),
  store_url: z.string().trim().url().nullable().optional().or(z.literal("")),
  is_featured: z.boolean().default(false),
  is_published: z.boolean().default(false),
  sort_order: z.coerce.number().int().min(0).max(9999).default(0),
  seo_title: z.string().trim().max(120).nullable().optional(),
  seo_description: z.string().trim().max(320).nullable().optional(),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/),
  description: z.string().trim().max(400).default(""),
  icon: z.string().trim().max(60).default("layers"),
  sort_order: z.coerce.number().int().min(0).max(999).default(0),
});

export const versionSchema = z.object({
  application_id: z.string().uuid(),
  version_number: z.string().trim().min(1).max(40),
  changelog: z.string().trim().max(4000).default(""),
  file_path: z.string().trim().max(500).nullable().optional(),
  file_size: z.string().trim().max(40).nullable().optional(),
  release_date: z.string().trim().min(8).max(20),
  is_latest: z.boolean().default(true),
  is_available: z.boolean().default(true),
});

export const siteSettingSchema = z.object({
  eyebrow: z.string().trim().min(2).max(80),
  title: z.string().trim().min(4).max(180),
  subtitle: z.string().trim().min(4).max(320),
  cta_label: z.string().trim().min(2).max(60),
  cta_href: z.string().trim().min(1).max(120),
});
