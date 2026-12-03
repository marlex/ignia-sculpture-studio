import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { useAuth } from "@/auth/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { AppBrand } from "@/components/ignia/AppBrand";
import { FileDropzone } from "@/components/ignia/FileDropzone";

const fieldLabel: React.CSSProperties = {
  display: "block", fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 400,
  textTransform: "uppercase", letterSpacing: "0.14em", fontSize: 14,
  color: "#121212", marginBottom: 12,
};
const fieldInput: React.CSSProperties = {
  width: "100%", background: "transparent", border: "none",
  borderBottom: "1px solid #121212", outline: "none",
  fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 400, color: "#121212",
  fontSize: 16, padding: "0 0 8px", borderRadius: 0,
};
const fieldWrap: React.CSSProperties = { marginBottom: 28 };

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div style={fieldWrap}>
    <label style={fieldLabel}>{label}</label>
    {children}
  </div>
);

export default function Publicar() {
  const navigate = useNavigate();
  const { user, profile, loading: authLoading } = useAuth();
  const [title, setTitle] = useState("");
  const [yearVal, setYearVal] = useState("");
  const [medium, setMedium] = useState("");
  const [alto, setAlto] = useState("");
  const [ancho, setAncho] = useState("");
  const [profundo, setProfundo] = useState("");
  const [peso, setPeso] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [photos, setPhotos] = useState<File[]>([]);
  const [mainPhotoIndex, setMainPhotoIndex] = useState(0);
  const [photoPreviews, setPhotoPreviews] = useState<string[]>([]);

  useEffect(() => {
    const urls = photos.map((f) => URL.createObjectURL(f));
    setPhotoPreviews(urls);
    setMainPhotoIndex((i) => (i < photos.length ? i : 0));
    return () => { urls.forEach((u) => URL.revokeObjectURL(u)); };
  }, [photos]);
  const [video, setVideo] = useState<File | null>(null);
  const [show3dSteps, setShow3dSteps] = useState(false);
  const [processStory, setProcessStory] = useState("");
  const [processPhotos, setProcessPhotos] = useState<File[]>([]);
  const [tab, setTab] = useState<"detalles" | "3d" | "proceso">("detalles");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const dirty = !submitted && !!(title || yearVal || medium || alto || ancho || profundo || price || description || photos.length || video || processStory || processPhotos.length);

  useEffect(() => {
    if (authLoading) return;
    if (!user) { navigate("/login?redirect=/publicar"); return; }
    if (profile?.role !== "artist") { navigate("/dashboard"); return; }
    if (!profile.origin || !profile.technique || !profile.bio) {
      navigate("/perfil-artista");
    }
  }, [authLoading, user, profile, navigate]);

  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (!dirty) return;
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);

  const handleBrandClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (dirty && !window.confirm("Tienes cambios sin guardar en esta obra. ¿Seguro que quieres salir?")) return;
    navigate("/dashboard");
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;
    setError(null);
    setLoading(true);
    try {
      const orderedPhotos = [
        ...(photos[mainPhotoIndex] ? [photos[mainPhotoIndex]] : []),
        ...photos.filter((_, i) => i !== mainPhotoIndex),
      ];
      const photoUrls: string[] = [];
      for (const file of orderedPhotos) {
        const path = `${user.id}/${crypto.randomUUID()}-${file.name}`;
        const { error: uploadErr } = await supabase.storage.from("artwork-images").upload(path, file);
        if (uploadErr) throw uploadErr;
        photoUrls.push(supabase.storage.from("artwork-images").getPublicUrl(path).data.publicUrl);
      }
      const imageUrl = photoUrls[0] || null;
      const extraImageUrls = photoUrls.slice(1);

      let videoUrl: string | null = null;
      if (video) {
        const path = `${user.id}/${crypto.randomUUID()}-${video.name}`;
        const { error: uploadErr } = await supabase.storage.from("artwork-media").upload(path, video);
        if (uploadErr) throw uploadErr;
        videoUrl = supabase.storage.from("artwork-media").getPublicUrl(path).data.publicUrl;
      }

      const dimensions = [alto, ancho, profundo].filter(Boolean).length
        ? `${alto || "?"} x ${ancho || "?"} x ${profundo || "?"} cm`
        : null;

      const processPhotoUrls: string[] = [];
      for (const file of processPhotos) {
        const path = `${user.id}/${crypto.randomUUID()}-${file.name}`;
        const { error: uploadErr } = await supabase.storage.from("artwork-images").upload(path, file);
        if (uploadErr) throw uploadErr;
        processPhotoUrls.push(supabase.storage.from("artwork-images").getPublicUrl(path).data.publicUrl);
      }

      const { error: insertErr } = await supabase.from("artworks").insert({
        artist_id: user.id,
        title,
        description: description || null,
        image_url: imageUrl,
        image_urls: extraImageUrls,
        price: price ? Number(price) : null,
        year: yearVal ? Number(yearVal) : null,
        medium: medium || null,
        dimensions,
        weight_kg: peso ? Number(peso.replace(",", ".")) : null,
        video_url: videoUrl,
        model_status: videoUrl ? "processing" : "none",
        process_story: processStory || null,
        process_photo_urls: processPhotoUrls,
      });
      if (insertErr) throw insertErr;
      setSubmitted(true);
    } catch (err: any) {
      setError(err?.message || "There was an error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || !user || profile?.role !== "artist" || !profile.origin || !profile.technique || !profile.bio) {
    return null;
  }

  return (
    <main style={{ background: "#FFFFFF", minHeight: "100vh" }}>
      <header style={{ borderBottom: "1px solid #E5E5E5", padding: "20px 40px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <AppBrand to="/dashboard" label="My Studio" onClick={handleBrandClick} />
        <button
          type="button"
          onClick={handleBrandClick}
          aria-label="Cerrar"
          style={{ background: "none", border: "none", cursor: "pointer", color: "#121212", fontSize: 24, lineHeight: 1, padding: 4 }}
        >
          ✕
        </button>
      </header>
      <section style={{ maxWidth: 720, margin: "0 auto", padding: "80px 24px 120px" }}>
        <h1 style={{ fontFamily: "'Albert Sans', sans-serif", fontWeight: 300, color: "#121212", fontSize: 40, lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: 16 }}>
          Publicar una obra
        </h1>
        <p style={{ fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 400, color: "#666666", fontSize: 17, lineHeight: 1.5, marginBottom: 56 }}>
          Completa los campos. Tu obra queda en revisión hasta que la aprobemos.
        </p>

        {submitted ? (
          <div>
            <h2 style={{ fontFamily: "'Albert Sans', sans-serif", fontWeight: 300, color: "#121212", fontSize: 28, marginBottom: 16 }}>
              Obra recibida.
            </h2>
            <p style={{ fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 400, color: "#666666", fontSize: 16, lineHeight: 1.6, marginBottom: 32 }}>
              Queda en revisión. Puedes ver su estado en tu panel.
            </p>
            <Link to="/dashboard" style={{ color: "#121212", textDecoration: "underline", fontFamily: "Hanken Grotesk, sans-serif" }}>
              Ir a mi panel
            </Link>
          </div>
        ) : (
        <form onSubmit={onSubmit}>
          <div style={{ display: "flex", gap: 32, borderBottom: "1px solid #E5E5E5", marginBottom: 40 }}>
            {([
              { key: "detalles", label: "Detalles" },
              { key: "3d", label: "3D / AR" },
              { key: "proceso", label: "Proceso" },
            ] as const).map((t) => (
              <button
                type="button"
                key={t.key}
                onClick={() => setTab(t.key)}
                style={{
                  background: "transparent", border: "none", cursor: "pointer",
                  fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 400,
                  textTransform: "uppercase", letterSpacing: "0.1em", fontSize: 13,
                  color: tab === t.key ? "#121212" : "#999",
                  padding: "0 0 14px", borderBottom: tab === t.key ? "2px solid #121212" : "2px solid transparent",
                  marginBottom: -1,
                }}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div style={{ display: tab === "detalles" ? "block" : "none" }}>
            <Field label="Título de la obra"><input required value={title} onChange={(e) => setTitle(e.target.value)} style={fieldInput} /></Field>
            <Field label="Año"><input value={yearVal} onChange={(e) => setYearVal(e.target.value)} style={fieldInput} /></Field>
            <Field label="Materiales / técnica"><input value={medium} onChange={(e) => setMedium(e.target.value)} style={fieldInput} /></Field>
            <div style={fieldWrap}>
              <label style={fieldLabel}>Dimensiones (cm)</label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
                <input placeholder="Alto" value={alto} onChange={(e) => setAlto(e.target.value)} style={fieldInput} />
                <input placeholder="Ancho" value={ancho} onChange={(e) => setAncho(e.target.value)} style={fieldInput} />
                <input placeholder="Profundo" value={profundo} onChange={(e) => setProfundo(e.target.value)} style={fieldInput} />
              </div>
            </div>
            <Field label="Peso (kg), con base o peana">
              <input
                required
                inputMode="decimal"
                pattern="[0-9]+([.,][0-9]+)?"
                placeholder="Ej. 12,5"
                value={peso}
                onChange={(e) => setPeso(e.target.value)}
                style={fieldInput}
              />
              <p style={{ fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 400, fontSize: 14, color: "#666", marginTop: 8 }}>
                Lo necesitamos para calcular el envío. Si no tienes báscula, indica una estimación.
              </p>
            </Field>
            <Field label="Precio (€)">
              <input value={price} onChange={(e) => setPrice(e.target.value)} style={fieldInput} />
              {Number(price) > 0 && (() => {
                const commissionRate = profile?.founding_artist ? 0.15 : 0.18;
                const net = Number(price) * (1 - commissionRate);
                return (
                  <p style={{ fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 400, fontSize: 14, color: "#666", marginTop: 8 }}>
                    El comprador pagará €{Number(price).toLocaleString("es-ES")}. Recibirás aproximadamente{" "}
                    <strong style={{ color: "#121212" }}>€{net.toLocaleString("es-ES", { maximumFractionDigits: 0 })}</strong>
                    {" "}(comisión del {Math.round(commissionRate * 100)}%{profile?.founding_artist ? " como artista fundador" : ""}).
                  </p>
                );
              })()}
            </Field>
            <Field label="Descripción"><textarea rows={4} value={description} onChange={(e) => setDescription(e.target.value)} style={{ ...fieldInput, resize: "vertical" }} /></Field>
            <Field label="Fotos de la obra (jpg/png)">
              <FileDropzone
                accept="image/jpeg,image/png"
                multiple
                label="Arrastra tus fotos aquí, o haz clic para elegirlas"
                hint="Puedes seleccionar o arrastrar varias a la vez"
                onFiles={(newFiles) => setPhotos((prev) => [...prev, ...newFiles])}
              />
              {photos.length > 0 && (
                <>
                  <p style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: 14, color: "#666", marginTop: 8, marginBottom: 12 }}>
                    {photos.length} {photos.length === 1 ? "foto seleccionada" : "fotos seleccionadas"}. Puedes seguir añadiendo más y elegir cuál usar como foto principal.
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                    {photoPreviews.map((src, i) => (
                      <div key={i} style={{ position: "relative", width: 84, height: 84 }}>
                        <button
                          type="button"
                          onClick={() => setMainPhotoIndex(i)}
                          style={{
                            position: "relative", width: 84, height: 84, padding: 0,
                            border: i === mainPhotoIndex ? "2px solid #121212" : "1px solid #ccc",
                            background: "none", cursor: "pointer",
                          }}
                          aria-label={i === mainPhotoIndex ? "Foto principal" : "Hacer foto principal"}
                        >
                          <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                          {i === mainPhotoIndex && (
                            <span style={{
                              position: "absolute", bottom: 0, left: 0, right: 0,
                              background: "#121212", color: "#fff",
                              fontFamily: "Hanken Grotesk, sans-serif", fontSize: 10,
                              textTransform: "uppercase", letterSpacing: "0.08em",
                              padding: "2px 0", textAlign: "center",
                            }}>
                              Principal
                            </span>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => setPhotos((prev) => prev.filter((_, idx) => idx !== i))}
                          aria-label="Quitar foto"
                          style={{
                            position: "absolute", top: -8, right: -8, width: 22, height: 22, borderRadius: "50%",
                            background: "#121212", color: "#fff", border: "1px solid #fff",
                            fontSize: 13, lineHeight: 1, cursor: "pointer", display: "flex",
                            alignItems: "center", justifyContent: "center", padding: 0,
                          }}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </Field>
          </div>

          <div style={{ display: tab === "3d" ? "block" : "none" }}>
            <div style={fieldWrap}>
              <label style={fieldLabel}>
                Video para 3D / AR{" "}
                <span style={{ textTransform: "none", letterSpacing: 0, fontWeight: 400, color: "#999" }}>
                  (opcional)
                </span>
              </label>
              <FileDropzone
                accept="video/mp4,video/quicktime,video/webm"
                label={video ? video.name : "Arrastra tu vídeo aquí, o haz clic para elegirlo"}
                hint={video ? "Haz clic para elegir otro vídeo" : "Un único vídeo, en formato MP4, MOV o WebM"}
                onFiles={(files) => setVideo(files[0] ?? null)}
              />
              <p style={{ fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 400, color: "#666", fontSize: 14, lineHeight: 1.6, marginTop: 10 }}>
                Graba una vuelta completa de 360° alrededor de la pieza, con movimiento lento y constante. Con eso preparamos el modelo 3D y la vista en AR — puede tardar unos días en estar listo.
              </p>

              <button
                type="button"
                onClick={() => setShow3dSteps((v) => !v)}
                aria-expanded={show3dSteps}
                style={{
                  display: "flex", alignItems: "center", gap: 4,
                  fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 400, fontSize: 14,
                  color: "#666", textDecoration: "underline", textUnderlineOffset: 2,
                  background: "none", border: "none", padding: 0, marginTop: 10, cursor: "pointer",
                }}
              >
                Pasos para un buen vídeo 3D
                <ChevronDown
                  size={14}
                  style={{ transition: "transform 0.2s", transform: show3dSteps ? "rotate(180deg)" : "rotate(0deg)" }}
                />
              </button>

              <div
                style={{
                  overflow: "hidden",
                  maxHeight: show3dSteps ? 600 : 0,
                  transition: "max-height 0.25s ease",
                }}
              >
                <ul
                  style={{
                    fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 400, color: "#666",
                    fontSize: 14, lineHeight: 1.7, marginTop: 14, paddingLeft: 18,
                    display: "flex", flexDirection: "column", gap: 10,
                  }}
                >
                  <li>Graba dos vueltas: una a la altura de la pieza y otra un poco más alta (y una tercera más baja si puedes), así captamos bien tanto la parte de arriba como la base.</li>
                  <li>Si tu pieza es de bronce o brilla, usa luz difusa en vez de luz directa de ventana o foco, así evitamos reflejos que se muevan mientras grabas.</li>
                  <li>Coloca la obra sobre un fondo liso que no cambie durante la grabación — una pared lisa o una tela sin arrugas funciona genial.</li>
                  <li>Si tu móvil lo permite, mantén el dedo pulsado sobre la pieza en pantalla para fijar el enfoque y la exposición antes de grabar, así la imagen no "respira" ni reenfoca a mitad de vuelta.</li>
                  <li>No hagas zoom mientras grabas y evita movimientos bruscos o paradas.</li>
                  <li>Con que el vídeo dure entre 30 y 60 segundos y esté en la mejor calidad que tenga tu móvil (idealmente 1080p o más) es más que suficiente.</li>
                </ul>
              </div>
            </div>
          </div>

          <div style={{ display: tab === "proceso" ? "block" : "none" }}>
            <Field label="El proceso de esta obra (opcional)">
              <textarea
                rows={5}
                placeholder="Cuenta cómo surgió esta pieza, las técnicas o materiales que usaste, los retos del proceso..."
                value={processStory}
                onChange={(e) => setProcessStory(e.target.value)}
                style={{ ...fieldInput, resize: "vertical" }}
              />
            </Field>
            <div style={fieldWrap}>
              <label style={fieldLabel}>
                Fotos del proceso{" "}
                <span style={{ textTransform: "none", letterSpacing: 0, fontWeight: 400, color: "#999" }}>
                  (opcional, varias)
                </span>
              </label>
              <FileDropzone
                accept="image/jpeg,image/png"
                multiple
                label="Arrastra tus fotos aquí, o haz clic para elegirlas"
                hint="Puedes seleccionar o arrastrar varias a la vez"
                onFiles={(newFiles) => setProcessPhotos((prev) => [...prev, ...newFiles])}
              />
              {processPhotos.length > 0 && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 12 }}>
                  {processPhotos.map((file, i) => (
                    <div key={i} style={{ position: "relative", width: 84, height: 84 }}>
                      <img src={URL.createObjectURL(file)} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", border: "1px solid #ccc" }} />
                      <button
                        type="button"
                        onClick={() => setProcessPhotos((prev) => prev.filter((_, idx) => idx !== i))}
                        aria-label="Quitar foto"
                        style={{
                          position: "absolute", top: -8, right: -8, width: 22, height: 22, borderRadius: "50%",
                          background: "#121212", color: "#fff", border: "1px solid #fff",
                          fontSize: 13, lineHeight: 1, cursor: "pointer", display: "flex",
                          alignItems: "center", justifyContent: "center", padding: 0,
                        }}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {error && <p style={{ color: "#b00020", fontFamily: "Hanken Grotesk, sans-serif", fontSize: 14, marginBottom: 16 }}>{error}</p>}
          <button
            type="submit"
            disabled={loading}
            style={{ width: "100%", background: "#121212", color: "#FFFFFF", fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.18em", fontSize: 13, padding: 18, border: "1px solid #121212", borderRadius: 0, cursor: loading ? "default" : "pointer", marginTop: 24, transition: "opacity 250ms", opacity: loading ? 0.6 : 1 }}
          >
            {loading ? "Enviando…" : "Enviar obra"}
          </button>
          <p style={{ fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 400, fontSize: 13, color: "#999", marginTop: 16, textAlign: "center" }}>
            ¿Tienes dudas con la subida? Escríbenos a{" "}
            <a href="mailto:hello@igniainstitution.com" style={{ color: "#999", textDecoration: "underline" }}>
              hello@igniainstitution.com
            </a>
          </p>
        </form>
        )}
      </section>
    </main>
  );
}
