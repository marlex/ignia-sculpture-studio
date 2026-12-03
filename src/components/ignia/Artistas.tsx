import { Link } from "react-router-dom";
import { useLang } from "@/i18n/LanguageContext";
import { SectionSeparator } from "@/components/ignia/home/SectionSeparator";
import cristina from "@/assets/artist-cristina-iglesias-real.jpg";
import jaume from "@/assets/artist-jaume-plensa-real.jpg";
import barcelo from "@/assets/artist-miquel-barcelo-real.jpg";
import chillida from "@/assets/artist-eduardo-chillida-real.jpg";
import ulmuk from "@/assets/ada-la-cadena-taller.png";
import helena from "@/assets/artist-helena-vazquez-new.png";
import tomasPortrait from "@/assets/artist-tomas-vigo.jpg";

// Maudie and Eric are real registered artists (not the curated static
// catalogue), so there's no hand-picked portrait asset for them yet —
// same fallback as the /escultores roster: use one of their own works.
const maudiePhoto = "https://evgftbzwmlbzeuqbxynu.supabase.co/storage/v1/object/public/artwork-images/035c2e08-3e18-4ab5-95fd-8802b7de0fb6/03671be9-0090-407a-ac4b-03ec3d02ffdd-IMG_3121.JPG";
const ericPhoto = "https://evgftbzwmlbzeuqbxynu.supabase.co/storage/v1/object/public/artwork-images/0469e3cf-9049-481d-9e34-958fb3350c38/37c015f5-3200-4142-8a47-24caa07f86f3-IMG_0781r.JPG";


const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-");

const IGNIA_ARTISTS = {
  es: {
    featured: {
      foto: maudiePhoto,
      nombre: "Maudie Brady",
      esp: "Bronce, figura y anatomía",
      obras: "Estudio académico de la figura",
      titular: "“La incomodidad habla de vulnerabilidad y de lo posible.”",
      extracto:
        "Maudie Brady enseña escultura y anatomía en la Academia de Arte de Florencia, donde el cuerpo es a la vez su tema y su método. Sus figuras se mueven entre la vulnerabilidad y el control, construidas con la misma precisión académica que enseña cada día.",
      tiempo: "8 min de lectura",
    },
    secundarios: [
      { foto: ulmuk, nombre: "Ada La Cadena", esp: "Cerámica, figura y ornamento", extracto: "Jarrones antropomorfos donde el ornamento florece sobre el rostro, llevando la cerámica mediterránea a un territorio íntimo y contemporáneo." },
      { foto: helena, nombre: "Helena Vázquez", esp: "Bronce, figura y materia", extracto: "Figuras en bronce patinado construidas con una economía de gestos, donde la tensión entre el metal y la memoria del cuerpo se vuelve presencia." },
      { foto: ericPhoto, nombre: "Eric VANEL", esp: "Bronce, mito y presencia", extracto: "Bronces figurativos fundidos a la cera perdida, donde el mito antiguo se encuentra con figuras femeninas soberanas e híbridas." },
      { foto: tomasPortrait, nombre: "Tomás Vigo", esp: "Vidrio soplado y luz", extracto: "Piezas de vidrio soplado donde la luz atraviesa la materia y construye volumen." },
    ],
  },
  en: {
    featured: {
      foto: maudiePhoto,
      nombre: "Maudie Brady",
      esp: "Bronze, figure and anatomy",
      obras: "Academic study of the figure",
      titular: "“The discomfort speaks of vulnerability and of what's possible.”",
      extracto:
        "Maudie Brady teaches sculpture and anatomy at the Florence Academy of Art, where the body is both her subject and her method. Her figures move between vulnerability and control, built with the same academic precision she teaches every day.",
      tiempo: "8 min read",
    },
    secundarios: [
      { foto: ulmuk, nombre: "Ada La Cadena", esp: "Ceramic, figure and ornament", extracto: "Anthropomorphic vases where ornament blossoms across the face, bringing Mediterranean ceramics into intimate, contemporary territory." },
      { foto: helena, nombre: "Helena Vázquez", esp: "Bronze, figure and matter", extracto: "Patinated bronze figures built with an economy of gesture, where the tension between metal and the memory of the body becomes presence." },
      { foto: ericPhoto, nombre: "Eric VANEL", esp: "Bronze, myth and presence", extracto: "Figurative bronzes cast in lost-wax editions, where ancient myth meets sovereign, hybrid female forms." },
      { foto: tomasPortrait, nombre: "Tomás Vigo", esp: "Blown glass and light", extracto: "Blown-glass pieces where light passes through matter and builds volume." },
    ],
  },
} as const;


const INSPIRATION = {
  es: [
    { foto: cristina, nombre: "Cristina Iglesias", esp: "Espacio, agua y bronce", obras: "Obra pública y museística" },
    { foto: jaume, nombre: "Jaume Plensa", esp: "Figura, palabra y escala", obras: "Instalaciones internacionales" },
    { foto: barcelo, nombre: "Miquel Barceló", esp: "Materia, barro y pigmento", obras: "Escultura y obra cerámica" },
    { foto: chillida, nombre: "Eduardo Chillida", esp: "Hierro, espacio y vacío", obras: "Esculturas monumentales en acero" },
  ],
  en: [
    { foto: cristina, nombre: "Cristina Iglesias", esp: "Space, water and bronze", obras: "Public and museum work" },
    { foto: jaume, nombre: "Jaume Plensa", esp: "Figure, word and scale", obras: "International installations" },
    { foto: barcelo, nombre: "Miquel Barceló", esp: "Matter, clay and pigment", obras: "Sculpture and ceramic work" },
    { foto: chillida, nombre: "Eduardo Chillida", esp: "Iron, space and void", obras: "Monumental steel sculptures" },
  ],
};

interface ArtistasProps {
  showHeader?: boolean;
}

export const Artistas = ({ showHeader = false }: ArtistasProps) => {
  const lang = useLang();
  const { featured, secundarios } = IGNIA_ARTISTS[lang];
  const inspiration = INSPIRATION[lang];
  const t = lang === "es"
    ? { label: "Escultores", all: "Ver todos →", view: "Ver artista →",
        inspiration: "Referentes que nos inspiran",
        inspirationKicker: "INSPIRACIÓN",
        inspirationLead: "Maestros contemporáneos cuya obra marca el camino que IGNIA quiere recorrer: una escultura que dialoga con el espacio, la materia y la memoria.",
        closing: "Escultores, tu obra sigue siendo tuya. Sigue mostrándola y vendiéndola donde ya lo hacías." }
    : { label: "Sculptors", all: "View all →", view: "View artist →",
        inspiration: "References that inspire us",
        inspirationKicker: "INSPIRATION",
        inspirationLead: "Contemporary masters whose work charts the path IGNIA wants to follow: sculpture in dialogue with space, matter and memory.",
        closing: "Sculptors, your work stays yours. Keep showing and selling wherever else you already do." };


  return (
    <>
      <section className="px-6 md:px-12 py-[60px]" style={{ background: "#f5f5f5" }}>
        {showHeader && (
          <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
            <h2 className="font-display font-medium text-[clamp(28px,3.4vw,40px)] max-md:text-[30px] tracking-[-0.02em] text-ink">{t.label}</h2>
            <Link to="/escultores" className="link-arrow">{t.all}</Link>
          </div>
        )}

        <article className="grid grid-cols-1 md:grid-cols-[13fr_7fr] gap-8 md:gap-14 md:items-stretch mb-16">
          <Link to={`/perfil/escultor/${slugify(featured.nombre)}`} aria-label={featured.nombre} className="relative block aspect-square md:aspect-auto overflow-hidden bg-secondary group">
            <img src={featured.foto} alt={featured.nombre} loading="lazy" width={1600} height={900} className="w-full h-full object-cover object-center md:absolute md:inset-0" />
          </Link>
          <div>
            <Link to={`/perfil/escultor/${slugify(featured.nombre)}`} className="block group">
              <h3 className="font-display text-[28px] max-md:text-[25px] font-medium text-ink mb-4 leading-tight">{featured.nombre}</h3>
              <h4 className="font-display font-medium text-[28px] tracking-[-0.02em] text-ink mb-5 leading-[1.15] group-hover:opacity-70 transition-opacity">
                {featured.titular}
              </h4>
              <p className="font-body text-[16px] font-normal text-gray leading-relaxed mb-6">{featured.extracto}</p>
              <div className="font-body text-[13px] font-normal text-muted-line uppercase tracking-[0.14em] mb-6">
                {featured.esp} · {featured.obras}
              </div>
              <span className="link-arrow">{t.view}</span>
            </Link>
          </div>
        </article>

        <div className="border-t border-border pt-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {secundarios.map((a) => (
              <article key={a.nombre} className="group grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-5 items-start">
                <Link to={`/perfil/escultor/${slugify(a.nombre)}`} aria-label={a.nombre} className="block aspect-square overflow-hidden bg-secondary">
                  <img src={a.foto} alt={a.nombre} loading="lazy" width={800} height={800} className="w-full h-full object-cover object-center transition-transform duration-[700ms] group-hover:scale-[1.03]" />
                </Link>
                <div>
                  <Link to={`/perfil/escultor/${slugify(a.nombre)}`} className="block hover:opacity-65 transition-opacity">
                    <h3 className="font-display font-medium text-[28px] max-md:text-[25px] text-ink mb-1.5 leading-tight">{a.nombre}</h3>
                    <div className="font-body text-[13px] font-normal text-muted-line uppercase tracking-[0.14em] mb-3">{a.esp}</div>
                    <p className="font-body text-[16px] font-normal text-gray leading-relaxed mb-3">{a.extracto}</p>
                    <span className="link-arrow text-[12px]">{t.view}</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        <p className="font-body text-[16px] font-normal text-gray leading-relaxed mt-12 max-w-[720px]">
          {t.closing}
        </p>

        {showHeader && (
          <div className="md:hidden mt-8 flex justify-end">
            <Link to="/escultores" className="link-arrow">{t.all}</Link>
          </div>
        )}
      </section>

    </>

  );
};
