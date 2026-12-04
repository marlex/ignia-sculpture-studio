import { useState } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/ignia/Header";
import { Footer } from "@/components/ignia/Footer";
import { CrossSellBlock } from "@/components/ignia/CrossSellBlock";
import { BookSessionModal } from "@/components/ignia/BookSessionModal";
import { useLang } from "@/i18n/LanguageContext";
import { Seo } from "@/components/Seo";
import heroMacro from "@/assets/guidance-hero-macro.jpg";
import heroOpen from "@/assets/guidance-hero-open.jpg";

const OUTLINE_BTN_DARK: React.CSSProperties = {
  fontFamily: "Hanken Grotesk, sans-serif",
  fontWeight: 500,
  fontSize: 13,
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  padding: "16px 32px",
  background: "transparent",
  color: "#121212",
  border: "1px solid #121212",
  borderRadius: 0,
  cursor: "pointer",
  transition: "opacity 250ms",
  display: "inline-block",
  textDecoration: "none",
};

const OUTLINE_BTN_LIGHT: React.CSSProperties = {
  ...OUTLINE_BTN_DARK,
  color: "#FFFFFF",
  border: "1px solid #FFFFFF",
};

const hoverIn = (e: React.MouseEvent<HTMLElement>) => { e.currentTarget.style.opacity = "0.65"; };
const hoverOut = (e: React.MouseEvent<HTMLElement>) => { e.currentTarget.style.opacity = "1"; };

const H2_STYLE: React.CSSProperties = {
  fontFamily: "'Albert Sans', sans-serif",
  fontWeight: 300,
  color: "#121212",
  fontSize: "clamp(28px, 3.4vw, 40px)",
  lineHeight: 1.05,
  letterSpacing: "-0.02em",
  margin: 0,
};

const BODY_STYLE: React.CSSProperties = {
  fontFamily: "Hanken Grotesk, sans-serif",
  fontWeight: 400,
  color: "#121212",
  fontSize: 16,
  lineHeight: 1.7,
};

const Guidance = () => {
  const lang = useLang();
  const [bookOpen, setBookOpen] = useState(false);

  const t = lang === "es" ? {
    title: "Guidance.",
    subtitle: "Un ojo experto sobre tu obra, antes de vender, comprar o decidir cuánto vale: sesiones privadas con curadores y advisors de Ignia.",
    whyTitle: "Por qué existe Guidance",
    whyBody: "Una decisión mal informada puede costarte miles de euros: el material cambia el precio, la técnica cambia el valor, y la procedencia (quién la hizo, dónde ha estado) puede cambiarlo todo. Antes, ese ojo entrenado solo estaba en los museos y las grandes casas de subastas. Guidance lo pone en una videollamada de 45 minutos, con el rigor de una institución y la cercanía de un aliado que está de tu lado, no del de nadie más.",
    bookTitle: "Reserva una sesión",
    bookSubtitle: "Ya puedes reservar con nuestra primera advisor mientras incorporamos al resto.",
    advisorBio: "Fundadora de Ignia. Criterio curatorial y de mercado de escultura, de primera mano.",
    advisorSpecialty: "Mercado y valoración de escultura",
    sessionDuration: "45 min",
    bookCta: "Reservar sesión →",
    morAdvisorsSoon: "Más advisors uniéndose próximamente.",
    wallStatement: "Ojos expertos sobre tu obra.",
    benefitsTitle: "Por qué Guidance",
    benefits: [
      { t: "Criterio de mercado real", d: "No un generalista de arte: alguien que conoce el mercado específico de la escultura, sus materiales y su valoración." },
      { t: "Respuesta en 24 horas", d: "Confirmamos fecha, hora y pago en menos de un día — sin esperas indefinidas." },
      { t: "Precio fijo, sin sorpresas", d: "150€ por sesión. Sin comisión oculta, sin suscripción, sin letra pequeña." },
      { t: "100% privado", d: "La sesión queda solo entre tú y tu advisor. Tu obra y tu decisión no se exponen a nadie más." },
    ],
    howTitle: "Cómo funciona",
    steps: [
      { label: "Paso 1", desc: "Elige tu sesión y reserva." },
      { label: "Paso 2", desc: "Confirmamos fecha, hora y pago contigo." },
      { label: "Paso 3", desc: "Tienes tu lectura experta, en privado." },
    ],
    recruitTitle: "¿Eres curador/a o advisor?",
    recruitBody: "Buscamos aliados con criterio de institución: su trayectoria, su forma de trabajar, el cuidado que ponen en cada pieza.",
    applyCurator: "Aplicar como Curador →",
    applyAdvisor: "Aplicar como Advisor →",
  } : {
    title: "Guidance.",
    subtitle: "An expert eye on your work, before you sell, buy, or decide what it's worth: private sessions with Ignia curators and advisors.",
    whyTitle: "Why Guidance exists",
    whyBody: "A poorly informed decision can cost you thousands of euros: material changes the price, technique changes the value, and provenance (who made it, where it has been) can change everything. That trained eye used to live only in museums and major auction houses. Guidance puts it on a 45-minute call, with the rigor of an institution and the closeness of an ally who is on your side, no one else’s.",
    bookTitle: "Book a session",
    bookSubtitle: "You can already book with our first advisor while we bring on more.",
    advisorBio: "Ignia's founder. Firsthand curatorial judgement and sculpture-market experience.",
    advisorSpecialty: "Sculpture market and valuation",
    sessionDuration: "45 min",
    bookCta: "Book session →",
    morAdvisorsSoon: "More advisors joining soon.",
    wallStatement: "Expert eyes on your work.",
    benefitsTitle: "Why Guidance",
    benefits: [
      { t: "Real market judgement", d: "Not a generalist art advisor: someone who knows the specific sculpture market, its materials and its valuation." },
      { t: "24-hour response", d: "We confirm date, time and payment in under a day — no indefinite waiting." },
      { t: "Fixed price, no surprises", d: "150€ per session. No hidden commission, no subscription, no fine print." },
      { t: "100% private", d: "The session stays between you and your advisor. Your work and your decision aren't exposed to anyone else." },
    ],
    howTitle: "How it works",
    steps: [
      { label: "Step 1", desc: "Choose your session and book it." },
      { label: "Step 2", desc: "We confirm date, time and payment with you." },
      { label: "Step 3", desc: "You get your expert read, in private." },
    ],
    recruitTitle: "Are you a curator or advisor?",
    recruitBody: "We're looking for allies with institutional-level judgement: their trajectory, their way of working, the care they put into each piece.",
    applyCurator: "Apply as Curator →",
    applyAdvisor: "Apply as Advisor →",
  };

  return (
    <div style={{ background: "#FFFFFF" }}>
      <Seo
        title={lang === "es" ? "Guidance, sesiones privadas con curadores y advisors | Ignia Institution" : "Guidance, private sessions with curators and advisors | Ignia Institution"}
        description={lang === "es" ? "Reserva una sesión privada con un curador o advisor de Ignia antes de vender, comprar o fijar el precio de una escultura." : "Book a private session with an Ignia curator or advisor before you sell, buy, or price a sculpture."}
        path="/guidance"
      />
      <Header />

      {/* 1. HERO DÍPTICO */}
      <section style={{ position: "relative", width: "100%", height: "calc(100vh - 56px)", minHeight: 560, overflow: "hidden", background: "#121212" }}>
        <div
          className="guidance-diptych"
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
          }}
        >
          <div style={{ position: "relative", overflow: "hidden", height: "100%" }}>
            <img
              src={heroMacro}
              alt="Macro detail of sculpture texture"
              loading="eager"
              width={1024}
              height={1536}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "grayscale(100%)" }}
            />
          </div>
          <div style={{ position: "relative", overflow: "hidden", height: "100%" }}>
            <img
              src={heroOpen}
              alt="Open panoramic view of empty studio space"
              loading="eager"
              width={1024}
              height={1536}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "grayscale(100%)" }}
            />
          </div>
        </div>
        {/* Línea vertical central */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: "50%",
            width: 1,
            background: "rgba(255,255,255,0.35)",
            transform: "translateX(-50%)",
            zIndex: 2,
            pointerEvents: "none",
          }}
        />
        {/* Overlay oscuro para accesibilidad, contraste y legibilidad */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.52)",
            zIndex: 3,
            pointerEvents: "none",
          }}
        />
        {/* Texto centrado */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "0 24px",
          }}
        >
          <h1
            style={{
              fontFamily: "'Albert Sans', sans-serif",
              fontWeight: 300,
              color: "#FFFFFF",
              fontSize: "clamp(64px, 12vw, 160px)",
              lineHeight: 0.9,
              letterSpacing: "-0.03em",
              margin: 0,
            }}
          >
            {t.title}
          </h1>
          <p
            style={{
              fontFamily: "Hanken Grotesk, sans-serif",
              fontWeight: 400,
              color: "#FFFFFF",
              fontSize: "clamp(15px, 1.6vw, 18px)",
              lineHeight: 1.7,
              maxWidth: 600,
              margin: "28px 0 0",
            }}
          >
            {t.subtitle}
          </p>
        </div>
      </section>

      {/* 2. POR QUÉ EXISTE GUIDANCE */}
      <section style={{ padding: "120px 24px", background: "#FFFFFF" }}>
        <div style={{ maxWidth: 780, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ ...H2_STYLE, marginBottom: 28 }}>{t.whyTitle}</h2>
          <p style={{ ...BODY_STYLE, margin: "0 auto" }}>{t.whyBody}</p>
        </div>
      </section>

      {/* 4. BLOQUE TIPOGRÁFICO A SANGRE */}
      <section
        style={{
          background: "#121212",
          width: "100%",
          overflow: "hidden",
          padding: "clamp(80px, 14vw, 160px) 0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <h2
          style={{
            fontFamily: "'Albert Sans', sans-serif",
            fontWeight: 300,
            color: "#FFFFFF",
            fontSize: "clamp(42px, 8.5vw, 118px)",
            lineHeight: 1.0,
            letterSpacing: "-0.03em",
            margin: 0,
            textAlign: "center",
            padding: "0 24px",
            textWrap: "balance",
            overflowWrap: "break-word",
            maxWidth: "100%",
          }}
        >
          {t.wallStatement}
        </h2>
      </section>

      {/* 4b. POR QUÉ GUIDANCE — BENEFICIOS */}
      <section style={{ padding: "120px 24px", background: "#FFFFFF" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <h2 style={{ ...H2_STYLE, marginBottom: 56, textAlign: "center" }}>{t.benefitsTitle}</h2>
          <div className="guidance-benefits" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", columnGap: 64, rowGap: 48 }}>
            {t.benefits.map((b, i) => (
              <div key={i}>
                <h3 style={{ fontFamily: "'Albert Sans', sans-serif", fontWeight: 300, color: "#121212", fontSize: 22, lineHeight: 1.2, margin: "0 0 12px" }}>
                  {b.t}
                </h3>
                <p style={{ fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 400, color: "#666666", fontSize: 15, lineHeight: 1.6, margin: 0 }}>
                  {b.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4c. RESERVA UNA SESIÓN — la acción principal, dark mode para contraste */}
      <section style={{ padding: "120px 24px", background: "#0a0a0a" }}>
        <div style={{ maxWidth: 780, margin: "0 auto" }}>
          <h2 style={{ ...H2_STYLE, color: "#FFFFFF", marginBottom: 12, textAlign: "center" }}>{t.bookTitle}</h2>
          <p style={{ fontFamily: "Hanken Grotesk, sans-serif", color: "rgba(255,255,255,0.65)", fontSize: 16, lineHeight: 1.6, textAlign: "center", margin: "0 0 48px" }}>
            {t.bookSubtitle}
          </p>
          <div style={{ border: "1px solid rgba(255,255,255,0.2)", padding: "36px 32px", display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
            <div
              style={{
                width: 84, height: 84, flexShrink: 0, position: "relative", overflow: "hidden",
                background: "linear-gradient(145deg, #3a3a38 0%, #19191a 55%, #000000 100%)",
                boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.12)",
              }}
            >
              <span style={{
                position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "'Albert Sans', sans-serif", fontWeight: 300, fontSize: 60, color: "#F2EEE4",
                transform: "rotate(-10deg) scale(1.3) translate(-2%, 4%)",
              }}>
                MB
              </span>
            </div>
            <div style={{ flex: "1 1 280px", minWidth: 220 }}>
              <div style={{ fontFamily: "'Albert Sans', sans-serif", fontWeight: 300, color: "#FFFFFF", fontSize: 22, marginBottom: 4 }}>
                Mariana Bolívar
              </div>
              <div style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginBottom: 10 }}>
                {t.advisorSpecialty}
              </div>
              <p style={{ fontFamily: "Hanken Grotesk, sans-serif", color: "rgba(255,255,255,0.65)", fontSize: 14, lineHeight: 1.6, margin: 0 }}>
                {t.advisorBio}
              </p>
            </div>
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <div style={{ fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 500, fontSize: 20, color: "#FFFFFF" }}>150€</div>
              <div style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: 13, color: "rgba(255,255,255,0.55)", marginBottom: 14 }}>{t.sessionDuration}</div>
              <button
                type="button"
                onClick={() => setBookOpen(true)}
                style={OUTLINE_BTN_LIGHT}
                onMouseEnter={hoverIn}
                onMouseLeave={hoverOut}
              >
                {t.bookCta}
              </button>
            </div>
          </div>
          <p style={{ fontFamily: "Hanken Grotesk, sans-serif", color: "rgba(255,255,255,0.45)", fontSize: 13, textAlign: "center", marginTop: 20 }}>
            {t.morAdvisorsSoon}
          </p>
        </div>
      </section>

      <BookSessionModal
        open={bookOpen}
        onClose={() => setBookOpen(false)}
        advisor={{ name: "Mariana Bolívar", specialty: t.advisorSpecialty, price: "150€", duration: t.sessionDuration }}
      />

      {/* 5. HOW IT WORKS, centrado en reservar */}
      <section style={{ padding: "120px 24px", background: "#FAFAFA" }}>
        <div style={{ maxWidth: 780, margin: "0 auto" }}>
          <h2 style={{ ...H2_STYLE, marginBottom: 56, textAlign: "center" }}>{t.howTitle}</h2>
          <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "Hanken Grotesk, sans-serif", color: "#121212" }}>
            <tbody>
              {t.steps.map((step, i) => (
                <tr key={i} style={{ borderTop: "1px solid #121212", borderBottom: "1px solid #121212" }}>
                  <td style={{ padding: "24px 8px", fontWeight: 300, fontSize: 26, fontFamily: "'Albert Sans', sans-serif" }}>{step.label}</td>
                  <td style={{ padding: "24px 8px", fontWeight: 400, fontSize: 16, textAlign: "right" }}>{step.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 6. RECLUTAMIENTO DE CURADORES/ADVISORS, discreto, al final */}
      <section style={{ padding: "80px 24px", background: "#FFFFFF", borderTop: "1px solid #E5E5E5" }}>
        <div style={{ maxWidth: 780, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ ...H2_STYLE, marginBottom: 20 }}>
            {t.recruitTitle}
          </h2>
          <p style={{ fontFamily: "Hanken Grotesk, sans-serif", color: "#666666", fontSize: 16, lineHeight: 1.6, margin: "0 0 28px" }}>
            {t.recruitBody}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
            <Link to="/join/curadores" style={OUTLINE_BTN_DARK} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
              {t.applyCurator}
            </Link>
            <Link to="/join/advisors" style={OUTLINE_BTN_DARK} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
              {t.applyAdvisor}
            </Link>
          </div>
        </div>
      </section>

      {/* CROSS-SELL */}
      <CrossSellBlock exclude={["curators", "advisors"]} />

      <Footer />

      <style>{`
        @media (max-width: 768px) {
          .guidance-diptych { grid-template-columns: 1fr !important; grid-template-rows: 1fr 1fr !important; }
          .guidance-benefits { grid-template-columns: 1fr !important; }
        }
        a:focus-visible,
        button:focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 2px;
        }
      `}</style>
    </div>
  );
};

export default Guidance;
