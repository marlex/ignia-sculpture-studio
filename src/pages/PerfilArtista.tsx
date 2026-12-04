import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppBrand } from "@/components/ignia/AppBrand";
import { useLang } from "@/i18n/LanguageContext";
import { useAuth } from "@/auth/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Seo } from "@/components/Seo";

const labelStyle: React.CSSProperties = {
  display: "block",
  fontFamily: "Hanken Grotesk, sans-serif",
  fontWeight: 500,
  textTransform: "uppercase",
  letterSpacing: "0.14em",
  fontSize: 14,
  color: "#121212",
  marginBottom: 12,
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "transparent",
  border: "none",
  borderBottom: "1px solid #121212",
  outline: "none",
  fontFamily: "Hanken Grotesk, sans-serif",
  fontWeight: 400,
  color: "#121212",
  fontSize: 16,
  padding: "0 0 8px",
  borderRadius: 0,
};

export default function PerfilArtista() {
  const lang = useLang();
  const navigate = useNavigate();
  const { user, profile, loading: authLoading, refreshProfile } = useAuth();
  const [origin, setOrigin] = useState("");
  const [technique, setTechnique] = useState("");
  const [bio, setBio] = useState("");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const t = lang === "es"
    ? {
        title: "Completa tu perfil de artista",
        subtitle: "Esta información aparece en tu perfil público, junto a tus obras.",
        fOrigin: "Origen (ciudad, país)",
        fTechnique: "Técnica o materiales principales",
        fBio: "Biografía corta",
        fAvatar: "Foto de perfil (opcional)",
        avatarHint: "Se usa en tu perfil público y en el listado de escultores.",
        submit: "Guardar y continuar",
        sending: "Guardando…",
        savedTitle: "Perfil guardado.",
        savedMsg: "Ya puedes publicar tu primera obra.",
        goPublish: "Publicar una obra",
        backToDashboard: "Volver a mi panel",
        errMsg: "Hubo un error al guardar. Inténtalo de nuevo.",
        help: "¿Tienes dudas? Escríbenos a",
      }
    : {
        title: "Complete your artist profile",
        subtitle: "This shows on your public profile, next to your works.",
        fOrigin: "Origin (city, country)",
        fTechnique: "Main technique or materials",
        fBio: "Short biography",
        fAvatar: "Profile photo (optional)",
        avatarHint: "Used on your public profile and the sculptors list.",
        submit: "Save and continue",
        sending: "Saving…",
        savedTitle: "Profile saved.",
        savedMsg: "You can now publish your first work.",
        goPublish: "Publish a work",
        backToDashboard: "Back to my dashboard",
        errMsg: "There was an error saving. Please try again.",
        help: "Questions? Write to us at",
      };

  useEffect(() => {
    const prev = document.title;
    document.title = t.title;
    return () => { document.title = prev; };
  }, [lang]);

  useEffect(() => {
    if (authLoading) return;
    if (!user) { navigate("/login?redirect=/perfil-artista"); return; }
    if (profile?.role !== "artist") { navigate("/dashboard"); return; }
    setOrigin(profile.origin ?? "");
    setTechnique(profile.technique ?? "");
    setBio(profile.bio ?? "");
    setAvatarUrl(profile.avatar_url ?? null);
  }, [authLoading, user, profile, navigate]);

  useEffect(() => {
    if (!avatarFile) return;
    const url = URL.createObjectURL(avatarFile);
    setAvatarPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [avatarFile]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;
    setError(null);
    setLoading(true);
    try {
      let nextAvatarUrl = avatarUrl;
      if (avatarFile) {
        const path = `${user.id}/${crypto.randomUUID()}-${avatarFile.name}`;
        const { error: uploadErr } = await supabase.storage.from("artist-avatars").upload(path, avatarFile);
        if (uploadErr) throw uploadErr;
        nextAvatarUrl = supabase.storage.from("artist-avatars").getPublicUrl(path).data.publicUrl;
      }
      const { error: updErr } = await supabase
        .from("profiles")
        .update({ origin, technique, bio, avatar_url: nextAvatarUrl })
        .eq("id", user.id);
      if (updErr) throw updErr;
      await refreshProfile();
      setSaved(true);
    } catch (err: any) {
      setError(err?.message || t.errMsg);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || !user || profile?.role !== "artist") return null;

  return (
    <div style={{ background: "#FFFFFF", minHeight: "100vh" }}>
      <Seo title={"Artist Profile | Ignia Institution"} description={"Complete your Ignia Institution artist profile."} path="/perfil-artista" />
      <header style={{ borderBottom: "1px solid #E5E5E5", padding: "20px 40px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <AppBrand to="/dashboard" label="My Studio" />
        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          aria-label="Cerrar"
          style={{ background: "none", border: "none", cursor: "pointer", color: "#121212", fontSize: 24, lineHeight: 1, padding: 4 }}
        >
          ✕
        </button>
      </header>
      <main>
        <section style={{ maxWidth: 460, margin: "0 auto", padding: "80px 24px 120px" }}>
          <div style={{ textAlign: "center" }}>
            <h1 style={{
              fontFamily: "'Albert Sans', sans-serif",
              fontWeight: 300,
              color: "#121212",
              fontSize: "clamp(32px, 4vw, 44px)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              margin: "0 0 16px",
            }}>{t.title}</h1>
            <p style={{
              fontFamily: "Hanken Grotesk, sans-serif",
              fontWeight: 400,
              color: "#666666",
              fontSize: 16,
              lineHeight: 1.6,
              marginBottom: 48,
            }}>{t.subtitle}</p>
          </div>

          {saved ? (
            <div style={{ textAlign: "center" }}>
              <h2 style={{ fontFamily: "'Albert Sans', sans-serif", fontWeight: 300, color: "#121212", fontSize: 24, marginBottom: 16 }}>
                {t.savedTitle}
              </h2>
              <p style={{ fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 400, color: "#666666", fontSize: 16, lineHeight: 1.6, marginBottom: 32 }}>
                {t.savedMsg}
              </p>
              <button
                onClick={() => navigate("/publicar")}
                style={{
                  padding: "16px 32px",
                  background: "#121212",
                  color: "#FFFFFF",
                  border: "1px solid #121212",
                  fontFamily: "Hanken Grotesk, sans-serif",
                  fontWeight: 500,
                  fontSize: 13,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                }}
              >
                {t.goPublish}
              </button>
              <div style={{ marginTop: 20 }}>
                <button
                  onClick={() => navigate("/dashboard")}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "Hanken Grotesk, sans-serif",
                    fontWeight: 400,
                    fontSize: 14,
                    color: "#666666",
                    textDecoration: "underline",
                  }}
                >
                  {t.backToDashboard}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: 28 }}>
                <label style={labelStyle} htmlFor="avatar">{t.fAvatar}</label>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  {(avatarPreview || avatarUrl) && (
                    <img
                      src={avatarPreview || avatarUrl || undefined}
                      alt=""
                      style={{ width: 64, height: 64, borderRadius: "50%", objectFit: "cover", flexShrink: 0 }}
                    />
                  )}
                  <div>
                    <input
                      id="avatar"
                      type="file"
                      accept="image/*"
                      onChange={(e) => setAvatarFile(e.target.files?.[0] || null)}
                      style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: 14 }}
                    />
                    <p style={{ fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 400, fontSize: 13, color: "#666", marginTop: 8 }}>
                      {t.avatarHint}
                    </p>
                  </div>
                </div>
              </div>
              <div style={{ marginBottom: 28 }}>
                <label style={labelStyle} htmlFor="origin">{t.fOrigin}</label>
                <input id="origin" required value={origin} onChange={(e) => setOrigin(e.target.value)} style={inputStyle} />
              </div>
              <div style={{ marginBottom: 28 }}>
                <label style={labelStyle} htmlFor="technique">{t.fTechnique}</label>
                <input id="technique" required value={technique} onChange={(e) => setTechnique(e.target.value)} style={inputStyle} />
              </div>
              <div style={{ marginBottom: 40 }}>
                <label style={labelStyle} htmlFor="bio">{t.fBio}</label>
                <textarea id="bio" required rows={5} value={bio} onChange={(e) => setBio(e.target.value)} style={{ ...inputStyle, resize: "vertical" }} />
              </div>

              {error && <p style={{ color: "#b00020", fontFamily: "Hanken Grotesk, sans-serif", fontSize: 14, marginBottom: 16 }}>{error}</p>}
              <button
                type="submit"
                disabled={loading}
                style={{
                  width: "100%",
                  padding: "16px 24px",
                  background: "#121212",
                  color: "#FFFFFF",
                  border: "1px solid #121212",
                  fontFamily: "Hanken Grotesk, sans-serif",
                  fontWeight: 500,
                  fontSize: 13,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  cursor: loading ? "default" : "pointer",
                  opacity: loading ? 0.6 : 1,
                  transition: "opacity 0.2s",
                }}
              >
                {loading ? t.sending : t.submit}
              </button>
              <p style={{ fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 400, fontSize: 13, color: "#999", marginTop: 16, textAlign: "center" }}>
                {t.help}{" "}
                <a href="mailto:hello@igniainstitution.com" style={{ color: "#999", textDecoration: "underline" }}>
                  hello@igniainstitution.com
                </a>
              </p>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
