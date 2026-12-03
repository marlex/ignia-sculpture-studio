-- Free-text reason an admin gives when rejecting a pending artwork, kept so
-- it can be shown in the admin panel and emailed to the artist.
alter table public.artworks
  add column if not exists rejection_reason text;
