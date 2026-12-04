-- Maudie's case (bronze pieces that need weeks of foundry work before they
-- can ship) showed the flat "ships within 48h" promise only fits works that
-- are already finished. Instead of making exceptions per artist, every work
-- can now be marked "lista" (ready to ship, the existing behaviour) or
-- "bajo_pedido" (made to order), with a free-text lead time the artist
-- declares and that shows on the public work page.
ALTER TABLE public.artworks
  ADD COLUMN IF NOT EXISTS availability text NOT NULL DEFAULT 'lista',
  ADD COLUMN IF NOT EXISTS lead_time text;

ALTER TABLE public.artworks
  ADD CONSTRAINT artworks_availability_check CHECK (availability IN ('lista', 'bajo_pedido'));
