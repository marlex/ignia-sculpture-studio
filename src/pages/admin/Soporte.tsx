import { useEffect, useState } from "react";
import { useLang } from "@/i18n/LanguageContext";
import { supabase } from "@/integrations/supabase/client";

type SupportMessage = {
  id: string;
  message: string;
  created_at: string;
  artist_id: string;
};

type Profile = { id: string; email: string; name: string | null };

const cellStyle: React.CSSProperties = {
  padding: "16px 10px",
  fontFamily: "Hanken Grotesk, sans-serif",
  fontSize: 15,
  color: "#121212",
  borderBottom: "1px solid #eee",
  verticalAlign: "top",
};
const thStyle: React.CSSProperties = {
  ...cellStyle,
  fontWeight: 500,
  textTransform: "uppercase",
  letterSpacing: "0.12em",
  fontSize: 13,
  color: "#666",
  textAlign: "left",
  borderBottom: "1px solid #121212",
};

export default function AdminSoporte() {
  const lang = useLang();
  const [messages, setMessages] = useState<SupportMessage[]>([]);
  const [profiles, setProfiles] = useState<Record<string, Profile>>({});
  const [loading, setLoading] = useState(true);

  const t = lang === "es"
    ? { title: "Soporte", empty: "No hay mensajes de soporte todavía.", from: "De", message: "Mensaje", date: "Fecha" }
    : { title: "Support", empty: "No support messages yet.", from: "From", message: "Message", date: "Date" };

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data: msgs } = await supabase
        .from("support_messages")
        .select("id, message, created_at, artist_id")
        .order("created_at", { ascending: false });
      const list = (msgs as SupportMessage[]) || [];
      setMessages(list);
      const artistIds = Array.from(new Set(list.map((m) => m.artist_id)));
      if (artistIds.length > 0) {
        const { data: profs } = await supabase
          .from("profiles")
          .select("id, email, name")
          .in("id", artistIds);
        const map: Record<string, Profile> = {};
        (profs as Profile[] || []).forEach((p) => { map[p.id] = p; });
        setProfiles(map);
      }
      setLoading(false);
    })();
  }, []);

  if (loading) return null;

  return (
    <div>
      <h1 style={{
        fontFamily: "'Albert Sans', sans-serif", fontWeight: 300, color: "#121212",
        fontSize: "clamp(28px, 3.4vw, 40px)", lineHeight: 1.1, letterSpacing: "-0.02em",
        margin: "0 0 32px",
      }}>{t.title}</h1>

      {messages.length === 0 ? (
        <p style={{ fontFamily: "Hanken Grotesk, sans-serif", color: "#666" }}>{t.empty}</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={thStyle}>{t.from}</th>
              <th style={thStyle}>{t.message}</th>
              <th style={thStyle}>{t.date}</th>
            </tr>
          </thead>
          <tbody>
            {messages.map((m) => {
              const profile = profiles[m.artist_id];
              return (
                <tr key={m.id}>
                  <td style={cellStyle}>
                    <div style={{ fontWeight: 500 }}>{profile?.name || "—"}</div>
                    {profile?.email && (
                      <a href={`mailto:${profile.email}`} style={{ color: "#666", textDecoration: "underline" }}>
                        {profile.email}
                      </a>
                    )}
                  </td>
                  <td style={{ ...cellStyle, whiteSpace: "pre-wrap", maxWidth: 480 }}>{m.message}</td>
                  <td style={{ ...cellStyle, whiteSpace: "nowrap", color: "#666" }}>
                    {new Date(m.created_at).toLocaleString(lang === "es" ? "es-ES" : "en-US", { dateStyle: "short", timeStyle: "short" })}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}
