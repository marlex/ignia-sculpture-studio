// Translates an artwork's artist-written description into the site's
// other language, and caches the result on the row so it's only
// translated once (description_es / description_en columns) — every
// later visitor reads the cached text instead of paying for another
// AI call.
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
    const SERVICE_ROLE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const apiKey = Deno.env.get("ANTHROPIC_API_KEY")?.trim();
    if (!apiKey) {
      return new Response(JSON.stringify({ error: "ANTHROPIC_API_KEY is not configured" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { id, targetLang } = await req.json();
    if (!id || (targetLang !== "es" && targetLang !== "en")) {
      return new Response(JSON.stringify({ error: "id and targetLang ('es'|'en') are required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const column = targetLang === "es" ? "description_es" : "description_en";
    const admin = createClient(SUPABASE_URL, SERVICE_ROLE);

    // Only translate real, public artworks — never an arbitrary id, and
    // never a pending/rejected one still being reviewed.
    const { data: artwork, error: fetchErr } = await admin
      .from("artworks")
      .select(`id, description, ${column}`)
      .eq("id", id)
      .eq("status", "aprobada")
      .maybeSingle();
    if (fetchErr || !artwork) {
      return new Response(JSON.stringify({ error: "Artwork not found" }), {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const cached = (artwork as Record<string, string | null>)[column];
    if (cached) {
      return new Response(JSON.stringify({ text: cached, cached: true }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const source = (artwork.description || "").trim();
    if (!source) {
      return new Response(JSON.stringify({ text: "" }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const targetName = targetLang === "es" ? "Spanish" : "English";
    const aiRes = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-5",
        max_tokens: 1024,
        system:
          `You translate artist statements for a sculpture gallery website. Translate the user's text into ${targetName}. ` +
          `Preserve tone, meaning and paragraph breaks. If the text is already in ${targetName}, return it unchanged. ` +
          `Reply with ONLY the translated text, no quotes, no preamble, no explanation.`,
        messages: [{ role: "user", content: source }],
      }),
    });

    if (!aiRes.ok) {
      const errText = await aiRes.text();
      console.error("Anthropic translate error", errText);
      return new Response(JSON.stringify({ error: "Translation service error" }), {
        status: 502,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const aiJson = await aiRes.json();
    const text = (aiJson?.content?.[0]?.text || "").trim();
    if (!text) {
      return new Response(JSON.stringify({ error: "Empty translation" }), {
        status: 502,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    await admin.from("artworks").update({ [column]: text }).eq("id", id);

    return new Response(JSON.stringify({ text, cached: false }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("translate-artwork-text error", err);
    return new Response(JSON.stringify({ error: "Unexpected error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
