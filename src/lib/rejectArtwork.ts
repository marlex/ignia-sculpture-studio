import { supabase } from "@/integrations/supabase/client";

const RESUBMIT_LINK = "https://igniainstitution.com/publicar";

/**
 * Marks a pending artwork as rejected, stores the reason, and emails the
 * artist that reason (always in English, regardless of their saved
 * language). Throws on failure so callers can surface the error.
 */
export async function rejectArtwork(params: {
  artworkId: string;
  title: string;
  reason: string;
  artistEmail?: string | null;
  artistName?: string | null;
}): Promise<void> {
  const { artworkId, title, reason, artistEmail, artistName } = params;

  const { error: updateErr } = await supabase
    .from("artworks")
    .update({ status: "rechazada", rejection_reason: reason })
    .eq("id", artworkId);
  if (updateErr) throw updateErr;

  if (artistEmail) {
    const { error: emailErr } = await supabase.functions.invoke("send-transactional-email", {
      body: {
        templateName: "artwork-rejected",
        recipientEmail: artistEmail,
        templateData: {
          name: artistName || "",
          title,
          reason,
          link: RESUBMIT_LINK,
        },
      },
    });
    if (emailErr) throw emailErr;
  }
}
