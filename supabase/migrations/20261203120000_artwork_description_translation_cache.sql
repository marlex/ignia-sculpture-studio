-- Cache for the auto-translated artist description, so each artwork's
-- free-text description is only sent to the AI translator once per
-- language, not on every visitor's page view.
alter table public.artworks
  add column if not exists description_es text,
  add column if not exists description_en text;
