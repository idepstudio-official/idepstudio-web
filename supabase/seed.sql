-- IDEP Studio — Initial Seed Data (Blueprint Section 25)
-- Strictly real initial categories and products only.

insert into public.categories (name, slug, description, icon, sort_order)
values
  ('Productivity', 'productivity', 'Tools engineered for focused writing, communication, and everyday digital workflows.', 'keyboard', 1),
  ('Entertainment', 'entertainment', 'Media applications crafted around clarity, compact design, and comfortable viewing.', 'clapperboard', 2),
  ('Utilities', 'utilities', 'Lightweight everyday utilities focused on reliability and speed.', 'wrench', 3),
  ('Tools', 'tools', 'Practical tools that make specific tasks faster and simpler.', 'hammer', 4),
  ('Experimental', 'experimental', 'Early concepts and explorations of new ideas and technologies.', 'flask-conical', 5),
  ('Other', 'other', 'Cross-disciplinary digital products that do not fit elsewhere.', 'layers', 6)
on conflict (slug) do nothing;

insert into public.applications (
  name, slug, short_description, full_description, category_id,
  status, platform, release_year, is_featured, is_published, sort_order,
  seo_title, seo_description
)
select
  'Nex Keyboard',
  'nex-keyboard',
  'A keyboard application designed to make everyday communication more flexible through translation and customizable communication styles.',
  'Nex Keyboard is an independent productivity application built by IDEP Studio to make everyday typing more adaptable—combining built-in translation with customizable communication styles in a clean, responsive Android keyboard.',
  c.id,
  'available',
  'Android',
  2026,
  true,
  true,
  1,
  'Nex Keyboard — IDEP Studio',
  'A keyboard application designed to make everyday communication more flexible through translation and customizable communication styles.'
from public.categories c
where c.slug = 'productivity'
on conflict (slug) do nothing;

insert into public.applications (
  name, slug, short_description, full_description, category_id,
  status, platform, release_year, is_featured, is_published, sort_order,
  seo_title, seo_description
)
select
  'Nextube',
  'nextube',
  'A modern video application focused on simplicity, compact design, and a comfortable viewing experience.',
  'Nextube is a modern Android video application in active development at IDEP Studio—crafted around visual simplicity, a compact interface footprint, and distraction-free viewing comfort.',
  c.id,
  'in_development',
  'Android',
  2026,
  true,
  true,
  2,
  'Nextube — IDEP Studio',
  'A modern video application focused on simplicity, compact design, and a comfortable viewing experience.'
from public.categories c
where c.slug = 'entertainment'
on conflict (slug) do nothing;

insert into public.site_settings (setting_key, setting_value)
values
  ('homepage_hero', '{"eyebrow":"INDEPENDENT DIGITAL STUDIO","title":"Building useful things for the digital world.","subtitle":"An independent digital studio by Indra Dwiky Ekamay Putra.","cta_label":"Explore Applications","cta_href":"/applications"}'::jsonb)
on conflict (setting_key) do nothing;
