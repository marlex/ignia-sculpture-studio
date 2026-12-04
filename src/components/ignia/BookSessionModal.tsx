import { useEffect, useState } from "react";
import { useLang } from "@/i18n/LanguageContext";

type Advisor = { name: string; specialty: string; price: string; duration: string };
type Props = { open: boolean; onClose: () => void; advisor: Advisor | null };

export const BookSessionModal = ({ open, onClose, advisor }: Props) => {
  const lang = useLang();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const t = lang === "es"
    ? {
        title: "Reservar sesión",
        intro: "Cuéntanos qué necesitas y te contactaremos para confirmar fecha, hora y pago.",
        name: "Nombre completo",
        email: "Email",
        message: "¿Qué obra o decisión quieres consultar? (opcional)",
        messagePh: "Ej. precio de venta de una pieza, autenticidad, qué comprar...",
        cta: "Solicitar reserva",
        sending: "Enviando…",
        below: "Recibirás una respuesta personalizada en menos de 24 horas.",
        successTitle: "Solicitud recibida.",
        successMsg: "Te contactaremos personalmente en menos de 24 horas para confirmar la sesión y el pago.",
        close: "Cerrar",
        errMsg: "Hubo un error al enviar. Inténtalo de nuevo.",
      }
    : {
        title: "Book a session",
        intro: "Tell us what you need and we'll reach out to confirm date, time and payment.",
        name: "Full name",
        email: "Email",
        message: "What work or decision do you want advice on? (optional)",
        messagePh: "E.g. pricing a piece, authenticity, what to buy...",
        cta: "Request booking",
        sending: "Sending…",
        below: "You will receive a personalised response within 24 hours.",
        successTitle: "Request received.",
        successMsg: "We will contact you personally within 24 hours to confirm the session and payment.",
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
    if (!open) { setSubmitted(false); setError(null); }
  }, [open]);

  if (!open || !advisor) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const form = e.currentTarget;
      const get = (name: string) =>
        (form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | null)?.value ?? "";
      const data = {
        form_type: "Guidance session request",
        advisor_name: advisor.name,
        advisor_price: advisor.price,
        idioma: lang,
        nombre: get("nombre"),
        email: get("email"),
        mensaje: get("mensaje"),
      };
      const res = await fetch("https://formspree.io/f/xgobbeyp", {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) setSubmitted(true);
      else {
        const result = await res.json().catch(() => ({}));
        setError(result.error || t.errMsg);
      }
    } catch {
      setError(t.errMsg);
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
        style={{ background: "#FFFFFF", width: "100%", maxWidth: 480, position: "relative", maxHeight: "92vh", overflowY: "auto", padding: "40px 36px" }}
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
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", color: "#666", marginBottom: 6 }}>
                {advisor.name} · {advisor.specialty}
              </div>
              <div style={{ fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 500, fontSize: 18, color: "#121212" }}>
                {advisor.price} <span style={{ fontWeight: 400, color: "#666" }}>· {advisor.duration}</span>
              </div>
            </div>
            <h2 style={{ fontFamily: "'Albert Sans', sans-serif", fontWeight: 300, color: "#121212", fontSize: 26, margin: "0 0 10px" }}>{t.title}</h2>
            <p style={{ fontFamily: "Hanken Grotesk, sans-serif", color: "#555", fontSize: 14, lineHeight: 1.55, margin: "0 0 24px" }}>{t.intro}</p>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: 18 }}>
                <label style={{ display: "block", fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 400, textTransform: "uppercase", letterSpacing: "0.14em", fontSize: 12, color: "#121212", marginBottom: 8 }} htmlFor="bs-nombre">{t.name}</label>
                <input id="bs-nombre" name="nombre" type="text" required style={{ width: "100%", background: "transparent", border: "none", borderBottom: "1px solid #121212", outline: "none", fontFamily: "Hanken Grotesk, sans-serif", fontSize: 16, color: "#121212", padding: "0 0 8px" }} />
              </div>
              <div style={{ marginBottom: 18 }}>
                <label style={{ display: "block", fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 400, textTransform: "uppercase", letterSpacing: "0.14em", fontSize: 12, color: "#121212", marginBottom: 8 }} htmlFor="bs-email">{t.email}</label>
                <input id="bs-email" name="email" type="email" required style={{ width: "100%", background: "transparent", border: "none", borderBottom: "1px solid #121212", outline: "none", fontFamily: "Hanken Grotesk, sans-serif", fontSize: 16, color: "#121212", padding: "0 0 8px" }} />
              </div>
              <div style={{ marginBottom: 18 }}>
                <label style={{ display: "block", fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 400, textTransform: "uppercase", letterSpacing: "0.14em", fontSize: 12, color: "#121212", marginBottom: 8 }} htmlFor="bs-mensaje">{t.message}</label>
                <textarea id="bs-mensaje" name="mensaje" rows={3} placeholder={t.messagePh} style={{ width: "100%", background: "transparent", border: "1px solid #121212", outline: "none", fontFamily: "Hanken Grotesk, sans-serif", fontSize: 14, color: "#121212", padding: "10px 12px", resize: "vertical" }} />
              </div>

              {error && <p style={{ color: "#B00", fontFamily: "Hanken Grotesk, sans-serif", fontSize: 13, marginBottom: 12 }}>{error}</p>}

              <button type="submit" disabled={loading} style={{ width: "100%", background: "#000000", color: "#FFFFFF", border: "1px solid #000000", fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 500, fontSize: 13, letterSpacing: "0.18em", textTransform: "uppercase", padding: "16px 0", cursor: loading ? "default" : "pointer", opacity: loading ? 0.6 : 1 }}>
                {loading ? t.sending : t.cta}
              </button>
              <p style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: 12, color: "#555", margin: "12px 0 0", textAlign: "center" }}>{t.below}</p>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
