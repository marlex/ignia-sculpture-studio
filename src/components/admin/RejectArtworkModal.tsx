import { useState } from "react";

type Props = {
  title: string;
  lang: "es" | "en";
  busy?: boolean;
  onCancel: () => void;
  onConfirm: (reason: string) => void;
};

const copy = {
  es: {
    heading: "Rechazar obra",
    body: (title: string) => `Explica por qué se rechaza "${title}". Este texto se enviará al artista por email (siempre en inglés), junto con un enlace para subir una nueva versión.`,
    placeholder: "Ej.: The cover photo shows four overlapping views of the sculpture instead of a single clean shot. Could you upload one clear photo as the main image?",
    hint: "Escríbelo en inglés: se envía tal cual al artista.",
    cancel: "Cancelar",
    confirm: "Rechazar y enviar",
    close: "Cerrar",
  },
  en: {
    heading: "Reject artwork",
    body: (title: string) => `Explain why "${title}" is being rejected. This text will be emailed to the artist, together with a link to submit a new version.`,
    placeholder: "E.g.: The cover photo shows four overlapping views of the sculpture instead of a single clean shot. Could you upload one clear photo as the main image?",
    hint: "Write it in English: it is sent to the artist as-is.",
    cancel: "Cancel",
    confirm: "Reject and send",
    close: "Close",
  },
};

export function RejectArtworkModal({ title, lang, busy, onCancel, onConfirm }: Props) {
  const [reason, setReason] = useState("");
  const t = copy[lang] ?? copy.en;
  const trimmed = reason.trim();

  return (
    <div
      onClick={onCancel}
      style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 1000, padding: 16,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#fff", maxWidth: 520, width: "100%",
          padding: "32px 28px", border: "1px solid #121212",
          position: "relative",
        }}
      >
        <button
          type="button"
          onClick={onCancel}
          aria-label={t.close}
          style={{
            position: "absolute", top: 16, right: 16,
            background: "none", border: "none", cursor: "pointer",
            fontSize: 20, lineHeight: 1, color: "#666", padding: 4,
          }}
        >
          ×
        </button>

        <h2 style={{ fontFamily: "'Albert Sans', sans-serif", fontWeight: 300, color: "#121212", fontSize: 24, lineHeight: 1.2, margin: "0 0 16px" }}>
          {t.heading}
        </h2>
        <p style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: 15, fontWeight: 400, lineHeight: 1.55, color: "#121212", margin: "0 0 16px" }}>
          {t.body(title)}
        </p>
        <textarea
          autoFocus
          rows={5}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder={t.placeholder}
          style={{
            width: "100%", fontFamily: "Hanken Grotesk, sans-serif", fontSize: 15,
            color: "#121212", padding: "10px 12px", border: "1px solid #121212",
            resize: "vertical", marginBottom: 8,
          }}
        />
        <p style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: 13, color: "#666", margin: "0 0 24px" }}>
          {t.hint}
        </p>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            style={{
              fontFamily: "Hanken Grotesk, sans-serif", fontSize: 15, fontWeight: 500,
              letterSpacing: "0.08em", textTransform: "uppercase",
              padding: "10px 18px", border: "1px solid #121212",
              background: "#fff", color: "#121212", cursor: "pointer",
            }}
          >
            {t.cancel}
          </button>
          <button
            type="button"
            disabled={busy || !trimmed}
            onClick={() => onConfirm(trimmed)}
            style={{
              fontFamily: "Hanken Grotesk, sans-serif", fontSize: 15, fontWeight: 500,
              letterSpacing: "0.08em", textTransform: "uppercase",
              padding: "10px 18px", border: "1px solid #121212",
              background: busy || !trimmed ? "#999" : "#121212", color: "#fff",
              cursor: busy || !trimmed ? "default" : "pointer",
            }}
          >
            {t.confirm}
          </button>
        </div>
      </div>
    </div>
  );
}
