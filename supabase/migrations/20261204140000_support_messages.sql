-- Lets an artist send a support message from "My Studio" without leaving
-- the app, and gives admin a real inbox for it instead of only a mailto
-- link. Also notifies hello@igniainstitution.com by email with the
-- artist's own address set as reply-to, so replying from that inbox goes
-- straight back to them.
CREATE TABLE public.support_messages (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  artist_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.support_messages TO authenticated;
GRANT ALL ON public.support_messages TO service_role;

ALTER TABLE public.support_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Artists send and view own support messages" ON public.support_messages
  FOR ALL TO authenticated
  USING (artist_id = auth.uid())
  WITH CHECK (artist_id = auth.uid());

CREATE POLICY "Admins view all support messages" ON public.support_messages
  FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'admin'));

CREATE INDEX support_messages_artist_id_idx ON public.support_messages(artist_id);
CREATE INDEX support_messages_created_at_idx ON public.support_messages(created_at DESC);

CREATE OR REPLACE FUNCTION public.notify_support_message()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_artist_email text;
  v_artist_name text;
BEGIN
  SELECT email, name INTO v_artist_email, v_artist_name
  FROM public.profiles WHERE id = NEW.artist_id;

  PERFORM net.http_post(
    url := 'https://evgftbzwmlbzeuqbxynu.supabase.co/functions/v1/send-transactional-email',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || (SELECT decrypted_secret FROM vault.decrypted_secrets WHERE name = 'email_queue_service_role_key')
    ),
    body := jsonb_build_object(
      'templateName', 'admin-new-support-message',
      'replyTo', v_artist_email,
      'templateData', jsonb_build_object('artistName', v_artist_name, 'artistEmail', v_artist_email, 'message', NEW.message)
    )
  );

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS support_messages_notify ON public.support_messages;
CREATE TRIGGER support_messages_notify
AFTER INSERT ON public.support_messages
FOR EACH ROW EXECUTE FUNCTION public.notify_support_message();
