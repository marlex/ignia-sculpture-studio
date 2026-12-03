-- Lets an artist upload their own portrait photo, so their public profile
-- no longer has to fall back to one of their artwork photos.
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS avatar_url TEXT;

-- Storage bucket for artist portraits, one folder per artist (<user_id>/file.jpg),
-- same pattern as the artwork-images bucket.
INSERT INTO storage.buckets (id, name, public)
VALUES ('artist-avatars', 'artist-avatars', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public can view artist avatars" ON storage.objects;
CREATE POLICY "Public can view artist avatars"
  ON storage.objects FOR SELECT TO anon, authenticated
  USING (bucket_id = 'artist-avatars');

DROP POLICY IF EXISTS "Artists manage own avatar" ON storage.objects;
CREATE POLICY "Artists manage own avatar"
  ON storage.objects FOR ALL TO authenticated
  USING (bucket_id = 'artist-avatars' AND (storage.foldername(name))[1] = auth.uid()::text)
  WITH CHECK (bucket_id = 'artist-avatars' AND (storage.foldername(name))[1] = auth.uid()::text);

-- Expose it through the same public view used for name/origin/technique/bio.
CREATE OR REPLACE VIEW public.public_artist_profiles
WITH (security_invoker = false) AS
SELECT p.id, p.name, p.origin, p.technique, p.bio, p.instagram, p.website, p.portfolio_url, p.avatar_url
FROM public.profiles p
WHERE p.role = 'artist'
  AND EXISTS (
    SELECT 1 FROM public.artworks a
    WHERE a.artist_id = p.id AND a.status = 'aprobada'
  );

GRANT SELECT ON public.public_artist_profiles TO anon, authenticated;
