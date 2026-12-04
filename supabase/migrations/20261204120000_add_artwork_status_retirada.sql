-- Adds a "retirada" (withdrawn) status so artists can unpublish a work
-- without losing its history (orders, analytics, past public links),
-- as opposed to deleting the row outright.
ALTER TYPE public.artwork_status ADD VALUE IF NOT EXISTS 'retirada';
