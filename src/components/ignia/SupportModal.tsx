import { useEffect, useState } from "react";
import { useLang } from "@/i18n/LanguageContext";
import { useAuth } from "@/auth/AuthContext";
import { supabase } from "@/integrations/supabase/client";

type Props = { open: boolean; onClose: () => void };

export const SupportModal = ({ open, onClose }: Props) => {
  const lang = useLang();
  const { user } = useAuth();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const t = lang === "es"
    ? {
        title: "Contactar a Ignia",
        intro: "Cuéntanos en qué podemos ayudarte. Te responderemos por email.",
        placeholder: "Escribe tu mensaje...",
        cta: "Enviar mensaje",
        sending: "Enviando…",
        successTitle: "Mensaje enviado.",
        successMsg: "Te responderemos por email lo antes posible.",
        close: "Cerrar",
        errMsg: "Hubo un error al enviar. Inténtalo de nuevo.",
      }
    : {
        title: "Contact Ignia",
        intro: "Tell us what you need help with. We'll reply by email.",
        placeholder: "Write your message...",
        cta: "Send message",
        sending: "Sending…",
        successTitle: "Message sent.",
        successMsg: "We'll get back to you by email as soon as possible.",
        close: "Close",
        errMsg: "There was an error sending. Please try again.",
      };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) { setSubmitted(false); setError(null); setMessage(""); }
  }, [open]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      const { error: insertErr } = await supabase.from("support_messages").insert({
        artist_id: user.id,
        message,
      });
      if (insertErr) throw insertErr;
      setSubmitted(true);
    } catch (err: any) {
      setError(err?.message || t.errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
      onClick={onClose}
    >
      <div
        style={{ background: "#FFFFFF", width: "100%", maxWidth: 440, position: "relative", padding: "40px 36px" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label={t.close}
          style={{ position: "absolute", top: 10, right: 14, background: "transparent", border: "none", cursor: "pointer", fontFamily: "'Albert Sans', sans-serif", fontWeight: 400, color: "#121212", fontSize: 28, lineHeight: 1 }}
        >
          ×
        </button>

        {submitted ? (
          <div>
            <h2 style={{ fontFamily: "'Albert Sans', sans-serif", fontWeight: 300, color: "#121212", fontSize: 26, marginBottom: 12 }}>{t.successTitle}</h2>
            <p style={{ fontFamily: "Hanken Grotesk, sans-serif", color: "#666", fontSize: 15, lineHeight: 1.6 }}>{t.successMsg}</p>
          </div>
        ) : (
          <>
            <h2 style={{ fontFamily: "'Albert Sans', sans-serif", fontWeight: 300, color: "#121212", fontSize: 26, margin: "0 0 10px" }}>{t.title}</h2>
            <p style={{ fontFamily: "Hanken Grotesk, sans-serif", color: "#555", fontSize: 14, lineHeight: 1.55, margin: "0 0 24px" }}>{t.intro}</p>

            <form onSubmit={handleSubmit}>
              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.placeholder}
                style={{ width: "100%", background: "transparent", border: "1px solid #121212", outline: "none", fontFamily: "Hanken Grotesk, sans-serif", fontSize: 14, color: "#121212", padding: "10px 12px", resize: "vertical", marginBottom: 18 }}
              />

              {error && <p style={{ color: "#B00", fontFamily: "Hanken Grotesk, sans-serif", fontSize: 13, marginBottom: 12 }}>{error}</p>}

              <button type="submit" disabled={loading} style={{ width: "100%", background: "#000000", color: "#FFFFFF", border: "1px solid #000000", fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 500, fontSize: 13, letterSpacing: "0.18em", textTransform: "uppercase", padding: "16px 0", cursor: loading ? "default" : "pointer", opacity: loading ? 0.6 : 1 }}>
                {loading ? t.sending : t.cta}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
