import { supabase } from "@/integrations/supabase/client";

type Lang = "es" | "en";

/**
 * Returns an artwork's description in the requested language. Artists
 * write this as free text in whatever language they chose, so when the
 * site is viewed in the other language it needs translating. Reuses a
 * cached translation (description_es / description_en) when one exists;
 * otherwise asks the translate-artwork-text edge function to translate
 * and cache it, falling back to the original text if that fails.
 */
export async function localizeDescription(params: {
  id: string;
  description?: string | null;
  cached?: string | null;
  lang: Lang;
}): Promise<string> {
  const { id, description, cached, lang } = params;
  const raw = (description || "").trim();
  if (!raw) return "";
  if (cached) return cached;

  try {
    const { data, error } = await supabase.functions.invoke("translate-artwork-text", {
      body: { id, targetLang: lang },
    });
    if (error) throw error;
    return (data as { text?: string })?.text || raw;
  } catch {
    return raw;
  }
}
