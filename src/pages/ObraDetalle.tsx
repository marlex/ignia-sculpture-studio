import { useState, useEffect, useRef, lazy, Suspense } from "react";
import { useParams, Link, useSearchParams } from "react-router-dom";
import { PurchaseModal } from "@/components/ignia/PurchaseModal";
import { Header } from "@/components/ignia/Header";
import { Footer } from "@/components/ignia/Footer";
import { GuidanceBanner } from "@/components/ignia/home/GuidanceBanner";
import NotFound from "@/pages/NotFound";
const GlbViewer = lazy(() => import("@/components/ignia/GlbViewer").then(m => ({ default: m.GlbViewer })));
import { useLang } from "@/i18n/LanguageContext";
import { getWorkBySlug, WORKS } from "@/data/igniaWorks";
import { fetchDbWorkBySlug, fetchDbArtistBySlug, type DbWork, type DbArtistProfile } from "@/lib/dbArtworks";
import { ChevronLeft, ChevronRight, MessageCircle, Link2, Mail, ChevronDown, Info, X } from "lucide-react";
import { ExpandButton } from "@/components/ignia/ExpandButton";
import { AdaptiveImage } from "@/components/ignia/AdaptiveImage";
import { BIOS } from "@/pages/PerfilEscultor";
import { artistSlug } from "@/lib/artistSlug";
import { supabase } from "@/integrations/supabase/client";
import { Seo } from "@/components/Seo";
import { StructuredData } from "@/components/StructuredData";
import { Logo } from "@/components/ignia/Logo";
import { getCertificate, formatRegisteredDate } from "@/lib/certificates";

const T = {
  es: {
    cert: "Ver certificado público →",
    buy: "Comprar", talk: "Hablar con Ignia",
    photos: "Fotos", view3d: "Vista 3D",
    counter: (n: number) => `${n} fotos · Navega por los ángulos`,
    chatGreeting: (title: string) => `Hola, soy Ignia. ¿En qué puedo ayudarte con ${title}?`,
    chatPlaceholder: "Escribe tu mensaje…",
    chatSend: "Enviar",
    chatTyping: "Escribiendo…",
    chatError: "No se pudo enviar el mensaje. Inténtalo de nuevo.",
    chatAskContact: "Para poder acompañarte con una propuesta personalizada, ¿podrías compartirme tu nombre y un email o teléfono de contacto? Un asesor de Ignia se pondrá en contacto contigo a la mayor brevedad.",
    chatThanks: "Gracias. He compartido tus datos con nuestro equipo, un asesor de Ignia se pondrá en contacto contigo muy pronto.",
  },
  en: {
    cert: "View public certificate →",
    buy: "Buy", talk: "Talk to Ignia",
    photos: "Photos", view3d: "3D view",
    counter: (n: number) => `${n} photos · Browse angles`,
    chatGreeting: (title: string) => `Hi, I'm Ignia. How can I help you with ${title}?`,
    chatPlaceholder: "Type your message…",
    chatSend: "Send",
    chatTyping: "Typing…",
    chatError: "Couldn't send the message. Please try again.",
    chatAskContact: "So we can follow up with a personalised proposal, could you share your name and an email or phone number? An Ignia advisor will be in touch shortly.",
    chatThanks: "Thank you. I've passed your details to our team, an Ignia advisor will be in touch with you very soon.",
  },
};

const ObraDetalle = () => {
  const { slug = "" } = useParams();
  const lang = useLang();
  const t = T[lang];
  const staticWork = getWorkBySlug(slug, lang);
  const [dbWork, setDbWork] = useState<DbWork | undefined>(undefined);
  const [dbChecked, setDbChecked] = useState(false);
  const isDbWork = !staticWork && slug.startsWith("db-");

  useEffect(() => {
    if (staticWork || !slug.startsWith("db-")) { setDbChecked(true); return; }
    setDbChecked(false);
    let alive = true;
    fetchDbWorkBySlug(slug, lang).then((w) => { if (alive) { setDbWork(w); setDbChecked(true); } });
    return () => { alive = false; };
  }, [slug, lang, staticWork]);

  const o = staticWork || dbWork;

  const [dbArtist, setDbArtist] = useState<{ profile: DbArtistProfile; works: DbWork[] } | undefined>(undefined);

  useEffect(() => {
    if (!isDbWork || !o) { setDbArtist(undefined); return; }
    let alive = true;
    fetchDbArtistBySlug(artistSlug(o.artist), lang).then((res) => { if (alive) setDbArtist(res); });
    return () => { alive = false; };
  }, [isDbWork, o, lang]);

  const photos = o ? [o.image, ...(o.extraImages || [])] : [];
  const hasGallery = photos.length >= 2;
  const has3d = !!o?.glbUrl;

  // Default mode: 3d if no extra photos, otherwise photos
  const [mode, setMode] = useState<"photos" | "3d">("photos");
  const [idx, setIdx] = useState(0);
  const [chatOpen, setChatOpen] = useState(false);
  type ChatMsg = { role: "user" | "assistant"; content: string };
  const greeting = t.chatGreeting(o?.title ?? "");
  const [chatMessages, setChatMessages] = useState<ChatMsg[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [chatSending, setChatSending] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const [awaitingContact, setAwaitingContact] = useState(false);
  const [notified, setNotified] = useState(false);

  useEffect(() => {
    const el = chatScrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [chatMessages, chatSending, chatOpen]);

  function extractContact(messages: ChatMsg[]) {
    const userText = messages.filter((m) => m.role === "user").map((m) => m.content).join("\n");
    const emailMatch = userText.match(/[\w.+-]+@[\w-]+\.[\w.-]+/);
    const phoneMatch = userText.match(/(\+?\d[\d\s\-().]{6,}\d)/);
    const email = emailMatch?.[0];
    const phone = phoneMatch?.[0]?.trim();
    // Best-effort name: first "Me llamo X" / "My name is X" / "Soy X" / "I'm X"
    const nameRe = /(?:me llamo|mi nombre es|soy|my name is|i am|i'm)\s+([A-ZÁÉÍÓÚÑ][\wÀ-ÿ'’\-]+(?:\s+[A-ZÁÉÍÓÚÑ][\wÀ-ÿ'’\-]+){0,2})/i;
    const nameMatch = userText.match(nameRe);
    const name = nameMatch?.[1]?.trim();
    return { name, email, phone, hasContact: Boolean(email || phone) };
  }

  async function sendChat(e: React.FormEvent) {
    e.preventDefault();
    const text = chatInput.trim();
    if (!text || chatSending) return;
    const history = chatMessages.map((m) => ({ role: m.role, content: m.content }));
    const nextUser: ChatMsg = { role: "user", content: text };
    const conversationAfterUser: ChatMsg[] = [...chatMessages, nextUser];
    setChatMessages(conversationAfterUser);
    setChatInput("");
    setChatSending(true);
    setChatError(null);
    try {
      const { data, error } = await supabase.functions.invoke("ignia-sales-assistant", {
        body: {
          message: text,
          history,
          context: {
            page: typeof window !== "undefined" ? window.location.pathname : undefined,
            locale: lang,
            product: o
              ? {
                  title: o.title,
                  artist: o.artist,
                  material: o.material,
                  year: o.year as any,
                  price: o.price,
                  description: o.description,
                }
              : null,
          },
        },
      });
      if (error) throw error;
      const reply = (data as any)?.reply as string | undefined;
      const escalate = Boolean((data as any)?.escalate);
      if (!reply) throw new Error("empty reply");
      const withAssistant: ChatMsg[] = [...conversationAfterUser, { role: "assistant", content: reply }];
      setChatMessages(withAssistant);

      const productCtx = o
        ? {
            title: o.title,
            artist: o.artist,
            material: o.material,
            year: o.year as any,
            price: o.price,
          }
        : null;
      const contact = extractContact(withAssistant);

      // Notify owner on EVERY visitor message (fire-and-forget)
      supabase.functions
        .invoke("notify-escalation", {
          body: {
            contact: contact.hasContact ? contact : undefined,
            history: withAssistant,
            lastUserMessage: text,
            lastAssistantReply: reply,
            context: {
              page: typeof window !== "undefined" ? window.location.pathname : undefined,
              locale: lang,
              product: productCtx,
            },
          },
        })
        .catch((notifyErr) => console.error("notify-escalation failed", notifyErr));

      // If escalation and contact captured this turn, thank the visitor (once)
      if ((escalate || awaitingContact) && contact.hasContact && !notified) {
        setNotified(true);
        setAwaitingContact(false);
        setChatMessages((prev) => [...prev, { role: "assistant", content: t.chatThanks }]);
      } else if (escalate && !contact.hasContact) {
        setAwaitingContact(true);
      }

    } catch (err) {
      setChatError(t.chatError);
    } finally {
      setChatSending(false);
    }
  }

  const [copied, setCopied] = useState(false);
  const [specsOpen, setSpecsOpen] = useState(true);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  const [shipOpen, setShipOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(true);
  const [priceInfoOpen, setPriceInfoOpen] = useState(false);
  const [buyOpen, setBuyOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    if (searchParams.get("buy") === "1") {
      setBuyOpen(true);
      const next = new URLSearchParams(searchParams);
      next.delete("buy");
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  useEffect(() => { setIdx(0); }, [slug]);

  const seoTitle = o ? `${o.title}, ${o.artist} · Ignia Institution` : "";
  const seoDescription = o
    ? `${(o.description || "").replace(/\s+/g, " ").trim().slice(0, 137)} ${o.material}, ${o.year}. ${o.price}.`
    : "";

  const breadcrumbSchema = o ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Ignia Institution", item: "https://igniainstitution.com/" },
      { "@type": "ListItem", position: 2, name: lang === "es" ? "Colección" : "Collection", item: "https://igniainstitution.com/coleccion" },
      { "@type": "ListItem", position: 3, name: o.title, item: `https://igniainstitution.com/obra/${slug}` },
    ],
  } : null;

  const productSchema = o ? (() => {
    const priceNum = Number(String(o.price).replace(/[^\d]/g, ""));
    const absoluteImage = o.image.startsWith("http") ? o.image : `https://igniainstitution.com${o.image}`;
    return {
      "@context": "https://schema.org",
      "@type": "Product",
      name: o.title,
      image: [absoluteImage],
      description: (o.description || "").replace(/\s+/g, " ").trim(),
      brand: { "@type": "Person", name: o.artist },
      material: o.material,
      ...(priceNum > 0 ? {
        offers: {
          "@type": "Offer",
          url: `https://igniainstitution.com/obra/${slug}`,
          priceCurrency: "EUR",
          price: priceNum,
          availability: "https://schema.org/InStock",
          itemCondition: "https://schema.org/NewCondition",
        },
      } : {}),
    };
  })() : null;


  const next = () => setIdx((idx + 1) % photos.length);
  const prev = () => setIdx((idx + photos.length - 1) % photos.length);

  if (!o) return dbChecked ? <NotFound /> : null;

  return (
    <main className="pt-40 bg-white">
      <Seo title={seoTitle} description={seoDescription} path={`/obra/${slug}`} image={o?.image} type="article" />
      {productSchema && <StructuredData data={[productSchema, breadcrumbSchema]} />}
      <Header theme="light" />

      <section className="px-6 md:px-12 pt-10 pb-20 md:pb-14">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-10">
          <div>
            {/* Mode tabs only when both modes are real */}
            {has3d && (
              <div className="flex gap-1 mb-3">
                {(["photos", "3d"] as const).map(m => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className={`font-body text-[13px] font-medium uppercase tracking-[0.18em] px-4 py-2 border transition-colors ${
                      mode === m ? "bg-ink text-white border-ink" : "border-border text-gray hover:opacity-65 transition-opacity"
                    }`}
                  >
                    {m === "photos" ? t.photos : t.view3d}
                  </button>
                ))}
              </div>
            )}


            <div className="relative w-full aspect-square bg-secondary overflow-hidden">
              {mode === "3d" && has3d ? (
                <Suspense fallback={<div className="absolute inset-0 bg-secondary" />}><GlbViewer url={o.glbUrl!} /></Suspense>
              ) : (
                <>
                  {/* Crossfade stack */}
                  {photos.map((src, i) => (
                    <AdaptiveImage
                      key={i}
                      src={src}
                      alt={`${o.title}, ${i + 1}`}
                      loading={i === 0 ? "eager" : "lazy"}
                      fetchPriority={i === 0 ? "high" : "low"}
                      wrapperClassName="absolute inset-0 transition-opacity duration-200"
                      wrapperStyle={{ opacity: i === idx ? 1 : 0 }}
                    />
                  ))}
                  <ExpandButton onClick={() => setLightbox({ src: photos[idx], alt: `${o.title}, ${idx + 1}` })} />
                  {hasGallery && (
                    <>
                      <button
                        onClick={prev}
                        aria-label={lang === "es" ? "Anterior" : "Previous"}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 border border-border flex items-center justify-center md:opacity-0 md:group-hover:opacity-100 hover:opacity-65 transition-opacity"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={next}
                        aria-label={lang === "es" ? "Siguiente" : "Next"}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 border border-border flex items-center justify-center hover:opacity-65 transition-opacity"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </>
              )}

            </div>

            {/* Thumbnails (photos mode + gallery) */}
            {mode === "photos" && hasGallery && (
              <>
                <div className="flex gap-2 mt-3 overflow-x-auto snap-x">
                  {photos.map((src, i) => (
                    <button
                      key={i}
                      onClick={() => setIdx(i)}
                      className={`shrink-0 w-16 h-16 border-2 overflow-hidden snap-start transition-colors ${
                        i === idx ? "border-ink" : "border-transparent opacity-60 hover:opacity-65"
                      }`}
                      aria-label={`Ángulo ${i + 1}`}
                    >
                      <img src={src} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover object-top" />
                    </button>
                  ))}
                </div>
                <p className="font-body text-[11px] uppercase tracking-[0.18em] text-muted-line mt-3">
                  {t.counter(photos.length)}
                </p>
              </>
            )}
          </div>

          <div>
            <h1 className="font-display font-medium text-[clamp(32px,4vw,56px)] tracking-[-0.02em] text-ink leading-[1.05] mb-3">{o.title}</h1>
            <div className="font-body text-[16px] font-normal text-gray mb-6">
              <Link to={`/perfil/escultor/${artistSlug(o.artist)}`} className="underline-offset-4 hover:underline">{o.artist}</Link> · {o.material} · {o.year} · {o.edition}
            </div>
            <div className="mb-8">
              <div className="font-display font-medium text-[32px] text-ink">{o.price}</div>
              {(o as any).availability === "bajo_pedido" && (
                <div className="flex items-center gap-2 mt-2">
                  <span className="w-[5px] h-[5px] rounded-full bg-ink shrink-0" />
                  <span className="font-body text-[12px] font-medium uppercase tracking-[0.1em] text-ink">
                    {lang === "es" ? "Bajo pedido" : "Made to order"}
                  </span>
                  {(o as any).leadTime && (
                    <span className="font-body text-[12px] text-muted-line">· {(o as any).leadTime}</span>
                  )}
                </div>
              )}
              <button
                type="button"
                onClick={() => setPriceInfoOpen(true)}
                className="font-body text-[12px] text-muted-line underline-offset-4 hover:underline hover:opacity-65 transition-opacity mt-1 block"
              >
                {lang === "es" ? "Cómo se calcula este precio" : "How this price is calculated"}
              </button>
            </div>
            {priceInfoOpen && (
              <div
                className="fixed inset-0 z-[200] bg-black/50 flex items-center justify-center px-4"
                onClick={() => setPriceInfoOpen(false)}
              >
                <div
                  className="bg-white max-w-[480px] w-full p-8 relative"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => setPriceInfoOpen(false)}
                    className="absolute top-3 right-4 text-gray hover:opacity-65 transition-opacity font-body text-[22px] leading-none"
                    aria-label={lang === "es" ? "Cerrar" : "Close"}
                  >
                    ×
                  </button>
                  <h3 className="font-display font-medium text-[20px] text-ink mb-4">
                    {lang === "es" ? "Cómo se calcula este precio" : "How this price is calculated"}
                  </h3>
                  <p className="font-body text-[14px] font-normal text-gray leading-relaxed">
                    {lang === "es"
                      ? "El precio incluye el certificado de autenticidad en blockchain, la gestión logística especializada y la comisión de Ignia Institution. Sin costes ocultos."
                      : "The price includes the blockchain certificate of authenticity, specialised logistics handling and Ignia Institution's commission. No hidden fees."}
                  </p>
                </div>
              </div>
            )}
            <div className="font-body text-[16px] font-normal text-gray leading-relaxed mb-10 space-y-4">
              {o.description.split(/\n\n+/).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>


            {(() => {
              const anyO = o as any;
              // dimensions arrive as a display string ("61 x 27 x 47 cm") from both
              // the admin/DB and the static catalogue; keep the {h,w,d} shape as fallback.
              const dims = typeof anyO.dimensions === "string"
                ? anyO.dimensions
                : anyO.dimensions
                  ? `${anyO.dimensions.h ?? ""} × ${anyO.dimensions.w ?? ""} × ${anyO.dimensions.d ?? ""} cm`
                  : "";
              // weight arrives pre-formatted as `weight` from the DB (dbArtworks.ts)
              // or as a raw number `weightKg` from the static catalogue (igniaWorks.ts).
              const weight = anyO.weight
                ? `${anyO.weight} kg`
                : anyO.weightKg != null
                  ? `${String(anyO.weightKg).replace(".", lang === "es" ? "," : ".")} kg`
                  : "";
              const technique = anyO.technique ?? "";
              const specLabel = lang === "es" ? "Ficha técnica" : "Technical specs";
              const rows: [string, string][] = [
                [lang === "es" ? "Dimensiones" : "Dimensions", dims],
                [lang === "es" ? "Peso" : "Weight", weight],
                [lang === "es" ? "Material" : "Material", o.material],
                [lang === "es" ? "Técnica / acabado" : "Technique / finish", technique],
                [lang === "es" ? "Año" : "Year", o.year],
                [lang === "es" ? "Edición" : "Edition", o.edition],
              ];
              return (
                <div className="border border-border mb-6">
                  <button
                    type="button"
                    onClick={() => setSpecsOpen(v => !v)}
                    aria-expanded={specsOpen}
                    className="w-full flex items-center justify-between px-6 py-4 text-left"
                  >
                    <span className="font-body text-[13px] text-muted-line uppercase tracking-[0.12em]">{specLabel}</span>
                    <ChevronDown
                      size={16}
                      className="text-gray transition-transform duration-200"
                      style={{ transform: specsOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                    />
                  </button>
                  <div
                    className="overflow-hidden transition-[max-height] duration-200 ease-out"
                    style={{ maxHeight: specsOpen ? 600 : 0 }}
                  >
                    <dl className="px-6 pb-5 font-body text-[14px]">
                      {rows.map(([k, v], i) => (
                        <div
                          key={k}
                          className="grid grid-cols-2 gap-x-4 py-2.5"
                          style={{ borderTop: i === 0 ? "none" : "1px solid #F0F0F0" }}
                        >
                          <dt className="text-gray">{k}</dt>
                          <dd className="text-ink">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              );
            })()}


            {(() => {
              const cert = getCertificate(o.slug);
              if (!cert && isDbWork) return null;
              return (
                <div className="border border-border mb-6">
                  <button
                    type="button"
                    onClick={() => setAuthOpen(v => !v)}
                    aria-expanded={authOpen}
                    className="w-full flex items-center justify-between px-6 py-4 text-left"
                  >
                    <span className="font-body text-[13px] text-muted-line uppercase tracking-[0.12em]">Certificate of authenticity</span>
                    <ChevronDown
                      size={16}
                      className="text-gray transition-transform duration-200"
                      style={{ transform: authOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                    />
                  </button>
                  <div
                    className="overflow-hidden transition-[max-height] duration-200 ease-out"
                    style={{ maxHeight: authOpen ? 600 : 0 }}
                  >
                    <div className="px-6 pb-6">
                      <div className="flex items-center justify-between pb-4 mb-4 border-b border-border">
                        <h3
                          style={{
                            fontFamily: "'Albert Sans', sans-serif",
                            fontWeight: 300,
                            fontSize: 22,
                            color: "#121212",
                            margin: 0,
                          }}
                        >
                          Certificate of authenticity
                        </h3>
                        <Logo width={40} />
                      </div>
                      <p className="font-body text-[13px] font-normal text-gray leading-relaxed mb-5">
                        Every work at Ignia is registered under a unique certificate number that stays with the piece.
                      </p>
                      <dl
                        className="grid grid-cols-2 gap-y-3 gap-x-4"
                        style={{ fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 500, fontSize: 13 }}
                      >
                        <dt className="text-muted-line uppercase tracking-[0.12em]">Certificate No.</dt>
                        <dd className="text-ink">{cert?.number}</dd>
                        <dt className="text-muted-line uppercase tracking-[0.12em]">Registered</dt>
                        <dd className="text-ink">{cert ? formatRegisteredDate(cert.registered) : ""}</dd>
                        <dt className="text-muted-line uppercase tracking-[0.12em]">Artist</dt>
                        <dd className="text-ink">{o.artist}</dd>
                        <dt className="text-muted-line uppercase tracking-[0.12em]">Edition</dt>
                        <dd className="text-ink">{o.edition}</dd>
                      </dl>
                    </div>
                  </div>
                </div>
              );
            })()}


            {(() => {
              const isEs = lang === "es";
              const shipLabel = isEs ? "Envío y logística" : "Shipping & logistics";
              const policyText = isEs ? "Ver política completa →" : "View full policy →";
              const rows: [string, string][] = isEs ? [
                ["Recogida", "Nuestro socio logístico coordina la recogida directamente con el artista. El artista solo debe dar acceso a la obra."],
                ["Embalaje", "Embalaje especializado para escultura a cargo del equipo logístico, incluido en el proceso."],
                ["Plazo estimado", "5–15 días hábiles según destino y disponibilidad del artista."],
                ["Seguro", "Cada envío incluye cobertura de seguro durante todo el tránsito."],
                ["Devoluciones", "Dispones de 14 días desde la entrega confirmada para ejercer tu derecho de devolución. Consulta nuestra Política de Envíos y Devoluciones para más detalles."],
              ] : [
                ["Pickup", "Our logistics partner coordinates pickup directly with the artist. The artist only needs to grant access to the work."],
                ["Packaging", "Specialised sculpture packaging handled by the logistics team, included in the process."],
                ["Estimated time", "5–15 business days depending on destination and artist availability."],
                ["Insurance", "Every shipment includes insurance coverage throughout transit."],
                ["Returns", "You have 14 days from confirmed delivery to exercise your right of return. See our Shipping & Returns Policy for details."],
              ];
              return (
                <div className="border border-border mb-6">
                  <button
                    type="button"
                    onClick={() => setShipOpen(v => !v)}
                    aria-expanded={shipOpen}
                    className="w-full flex items-center justify-between px-6 py-4 text-left"
                  >
                    <span className="font-body text-[13px] text-muted-line uppercase tracking-[0.12em]">{shipLabel}</span>
                    <ChevronDown
                      size={16}
                      className="text-gray transition-transform duration-200"
                      style={{ transform: shipOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                    />
                  </button>
                  <div
                    className="overflow-hidden transition-[max-height] duration-200 ease-out"
                    style={{ maxHeight: shipOpen ? 900 : 0 }}
                  >
                    <div className="px-6 pb-5 font-body text-[14px] space-y-3">
                      {rows.map(([k, v]) => (
                        <p key={k} className="text-gray font-normal leading-relaxed">
                          <span className="text-ink font-normal">{k}:</span> {v}
                        </p>
                      ))}
                      <Link
                        to="/legal/envios-y-devoluciones"
                        className="inline-block text-ink underline-offset-4 hover:underline pt-1"
                      >
                        {policyText}
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })()}


            <div className="flex gap-2 mb-4">
              <button
                type="button"
                onClick={() => {
                  const priceNum = String(o.price).replace(/[^\d.,]/g, "");
                  const text = `${o.title} · ${o.artist} · €${priceNum}\n${window.location.href}`;
                  const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
                  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
                  if (isMobile) window.location.href = url;
                  else window.open(url, "_blank", "noopener,noreferrer");
                }}
                aria-label="Compartir por WhatsApp"
className="flex-1 flex flex-col items-center gap-1 bg-white border border-ink rounded-[4px] px-3 py-2 hover:opacity-65 transition-opacity"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#1A1A1A" aria-hidden>
                  <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 0 1 8.413 3.488 11.82 11.82 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/>
                </svg>
                <span className="font-body text-[10px] text-gray">WhatsApp</span>
              </button>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(window.location.href);
                  } catch {}
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                aria-label="Copiar enlace"
className="flex-1 flex flex-col items-center gap-1 bg-white border border-ink rounded-[4px] px-3 py-2 hover:opacity-65 transition-opacity"
              >
                <Link2 size={18} className="text-ink" />
                <span className="font-body text-[10px] text-gray">{copied ? "¡Copiado!" : "Copiar enlace"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const priceNum = String(o.price).replace(/[^\d.,]/g, "");
                  const subject = `${o.title}, Ignia Institution`;
                  const body = `Te comparto esta obra de ${o.artist}:\n\n${window.location.href}\n\n${o.title}\n${o.artist} · ${o.material} · ${o.year}\n€${priceNum}`;
                  window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                }}
                aria-label="Enviar por email"
                className="flex-1 flex flex-col items-center gap-1 bg-white border border-ink rounded-[4px] px-3 py-2 hover:opacity-65 transition-opacity"
              >
                <Mail size={18} className="text-ink" />
                <span className="font-body text-[10px] text-gray">Enviar por email</span>
              </button>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setBuyOpen(true)} className="flex-1 font-body text-[16px] tracking-[0.16em] uppercase py-5 transition-colors" style={{ background: "#000000", color: "#FFFFFF", border: "1px solid #000000" }} onMouseEnter={(e) => { e.currentTarget.style.background = "#222222"; e.currentTarget.style.borderColor = "#222222"; }} onMouseLeave={(e) => { e.currentTarget.style.background = "#000000"; e.currentTarget.style.borderColor = "#000000"; }}>{t.buy}</button>
              <button
                onClick={() => setChatOpen(true)}
                aria-label={t.talk}
                className="shrink-0 w-14 border border-ink text-ink flex items-center justify-center hover:opacity-65 transition-opacity"
              >
                <MessageCircle className="w-5 h-5" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {(() => {
        const slug = artistSlug(o.artist);
        const bio = BIOS[slug];
        const dbProfile = isDbWork ? dbArtist?.profile : undefined;
        if (!bio && !dbProfile) return null;
        const bioText = bio ? (lang === "es" ? bio.bioEs : bio.bioEn) : (dbProfile?.bio || "");
        const firstDot = bioText.indexOf(". ");
        const location = bio
          ? (firstDot > 0 && firstDot < 60 ? bioText.slice(0, firstDot) : "")
          : (dbProfile?.origin || "");
        const rest = bio && location ? bioText.slice(firstDot + 2) : bioText;
        const short = rest.length > 260 ? rest.slice(0, 260).trimEnd().replace(/[.,;:]?$/, "") + "…" : rest;
        const portrait = bio?.retrato || dbProfile?.avatar_url || undefined;
        const initialsArr = o.artist.split(/\s+/).slice(0, 2).map(s => s[0]?.toUpperCase() || "");
        const female = /a$/i.test(o.artist.split(/\s+/)[0] || "");
        const header = lang === "es"
          ? (female ? "SOBRE LA ARTISTA" : "SOBRE EL ARTISTA")
          : "ABOUT THE ARTIST";
        const viewProfile = lang === "es" ? "Ver perfil completo →" : "View full profile →";
        return (
          <section className="bg-surface px-6 md:px-12 py-16 md:py-24">
            <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-[300px_1fr] gap-10 md:gap-20 items-center">
              <Link to={`/perfil/escultor/${slug}`} className="group block w-full max-w-[280px] md:max-w-none mx-auto md:mx-0">
                <div className="aspect-square w-full overflow-hidden bg-secondary">
                  {portrait ? (
                    <img src={portrait} alt={o.artist} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                  ) : (
                    <div
                      className="relative w-full h-full"
                      style={{ background: "linear-gradient(145deg, #1f1f1f 0%, #0a0a0a 55%, #000000 100%)" }}
                    >
                      {initialsArr.map((ch, i) => (
                        <span
                          key={i}
                          className="absolute font-display font-light leading-none select-none"
                          style={{
                            fontSize: "clamp(200px, 28vw, 340px)",
                            color: "#F2EEE4",
                            textShadow: "0 2px 50px rgba(0,0,0,0.55)",
                            top: i === 0 ? "-10%" : "32%",
                            left: i === 0 ? "-14%" : "20%",
                            transform: `rotate(${i === 0 ? -26 : -26}deg)`,
                            opacity: i === 0 ? 0.55 : 1,
                            zIndex: i,
                          }}
                        >
                          {ch}
                        </span>
                      ))}
                      <div className="absolute inset-0" style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08)" }} />
                    </div>
                  )}
                </div>
              </Link>
              <div>
                <p className="eyebrow mb-4">{header}</p>
                <Link to={`/perfil/escultor/${slug}`} className="inline-block hover:opacity-70 transition-opacity">
                  <h2 className="font-display font-medium text-[clamp(32px,4vw,52px)] tracking-[-0.02em] text-ink leading-[1.05] mb-2">{o.artist}</h2>
                </Link>
                {location && <div className="font-body text-[13px] uppercase tracking-[0.14em] text-muted-line mb-6">{location}</div>}
                {short && <p className="font-body text-[17px] font-normal text-gray leading-relaxed max-w-[620px] mb-8">{short}</p>}
                <Link to={`/perfil/escultor/${slug}`} className="link-arrow">{viewProfile}</Link>
              </div>
            </div>
          </section>
        );
      })()}

      {(() => {
        type RelatedWork = { key: string; slug: string; title: string; price: string; image: string };
        const others: RelatedWork[] = isDbWork
          ? (dbArtist?.works || [])
              .filter(w => w.id !== (o as DbWork).id)
              .map(w => ({ key: w.id, slug: w.slug, title: w.title, price: w.price, image: w.image }))
          : WORKS
              .filter(w => w.slug !== o.slug && w[lang].artist === o.artist)
              .map(w => getWorkBySlug(w.slug, lang))
              .filter((w): w is NonNullable<typeof w> => Boolean(w))
              .map(w => ({ key: w.slug, slug: w.slug, title: w.title, price: w.price, image: w.image }));
        if (others.length < 1) return null;
        const heading = lang === "es" ? "Más obras de" : "More works by";
        const artistProfileSlug = artistSlug(o.artist);
        const viewProfile = lang === "es" ? "Ver perfil completo →" : "View full profile →";
        return (
          <section className="bg-white px-6 md:px-12 py-16 md:py-24 overflow-hidden">
            <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8 md:gap-12">
              <div>
                <p className="eyebrow mb-4">{heading}</p>
                <h2 className="font-display font-medium text-[clamp(26px,2.8vw,36px)] tracking-[-0.02em] text-ink leading-tight mb-6">{o.artist}</h2>
                <Link to={`/perfil/escultor/${artistProfileSlug}`} className="link-arrow">{viewProfile}</Link>
              </div>
              <div className="flex gap-6 md:gap-8 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 -mx-6 px-6 md:mx-0 md:px-0">
                {others.map(w => (
                  <Link
                    key={w.key}
                    to={`/obra/${w.slug}`}
                    className={`group shrink-0 snap-start block ${others.length === 1 ? "w-full sm:w-[480px] md:w-[620px]" : "w-[260px] sm:w-[300px] md:w-[360px]"}`}
                  >
                    <div className={`${others.length === 1 ? "aspect-[16/10]" : "aspect-[4/5]"} bg-secondary overflow-hidden mb-4`}>
                      <img src={w.image} alt={w.title} loading="lazy" decoding="async" className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
                    </div>
                    <div className="font-display font-medium text-[18px] text-ink leading-tight mb-1">{w.title}</div>
                    <div className="font-body text-[14px] text-gray">{w.price}</div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );
      })()}


      {chatOpen && (
        <div key={lang} className="fixed inset-0 z-[200] bg-black/50 flex items-end md:items-center md:justify-end" onClick={() => setChatOpen(false)}>
          <div
            className="w-full md:w-[420px] h-[80vh] md:h-full bg-white flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-center justify-between px-5 h-14 border-b border-border">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-ink" />
                <span className="font-display font-medium text-[25px] text-ink">{t.talk}</span>
              </div>
              <button onClick={() => setChatOpen(false)} className="text-gray hover:opacity-65 transition-opacity font-body text-[28px] leading-none w-11 h-11 flex items-center justify-center">×</button>
            </header>
            <div ref={chatScrollRef} className="flex-1 overflow-y-auto p-5 space-y-3">
              <div className="bg-secondary px-4 py-3 font-body text-[14px] text-ink max-w-[85%] whitespace-pre-wrap">
                {greeting}
              </div>
              {chatMessages.map((m, i) => (
                <div
                  key={i}
                  className={
                    m.role === "user"
                      ? "bg-ink text-white px-4 py-3 font-body text-[14px] max-w-[85%] ml-auto whitespace-pre-wrap"
                      : "bg-secondary px-4 py-3 font-body text-[14px] text-ink max-w-[85%] whitespace-pre-wrap"
                  }
                >
                  {m.content}
                </div>
              ))}
              {chatSending && (
                <div className="bg-secondary px-4 py-3 font-body text-[14px] text-gray max-w-[85%]">
                  {t.chatTyping}
                </div>
              )}
              {chatError && (
                <div className="px-4 py-2 font-body text-[13px] text-red-600">{chatError}</div>
              )}
            </div>
            <form
              onSubmit={sendChat}
              className="border-t border-border p-3 flex gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                disabled={chatSending}
                placeholder={t.chatPlaceholder}
                className="flex-1 border border-border px-3 py-2.5 font-body text-[14px] outline-none focus:border-ink disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={chatSending || !chatInput.trim()}
                className="bg-transparent text-ink border border-ink font-body text-[12px] uppercase tracking-[0.14em] px-4 hover:opacity-65 transition-opacity disabled:opacity-40"
              >
                {t.chatSend}
              </button>
            </form>

          </div>
        </div>
      )}


      {lightbox && (
        <div className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-6" onClick={() => setLightbox(null)}>
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label={lang === "es" ? "Cerrar" : "Close"}
            className="absolute top-4 right-4 z-10 w-12 h-12 bg-white/90 border border-border flex items-center justify-center hover:opacity-65 transition-opacity"
          >
            <X className="w-7 h-7" />
          </button>
          <img src={lightbox.src} alt={lightbox.alt} className="max-w-full max-h-full object-contain" />
        </div>
      )}

      <GuidanceBanner />
      <Footer />
      <PurchaseModal
        open={buyOpen}
        onClose={() => setBuyOpen(false)}
        obra={o ? { id: (o as any).id, slug: o.slug, title: o.title, artist: o.artist, material: o.material, year: o.year as any, price: o.price, image: o.image } : null}
      />
    </main>
  );
};

export default ObraDetalle;
