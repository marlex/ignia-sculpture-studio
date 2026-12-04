import { supabase } from "@/integrations/supabase/client";
import { artistSlug } from "@/lib/artistSlug";
import { localizeDescription } from "@/lib/localizeDescription";

type Lang = "es" | "en";

export type DbWork = {
  slug: string;
  id: string;
  artistId: string;
  artistSlug: string;
  image: string;
  heroImage?: string;
  glbUrl?: string;
  extraImages?: string[];
  title: string;
  artist: string;
  material: string;
  year: string;
  edition: string;
  price: string;
  description: string;
  descriptionEs?: string | null;
  descriptionEn?: string | null;
  authenticity: string;
  dimensions?: string;
  weight?: string;
  availability?: "lista" | "bajo_pedido";
  leadTime?: string;
};

export type DbArtistProfile = {
  id: string;
  name: string | null;
  origin: string | null;
  technique: string | null;
  bio: string | null;
  instagram: string | null;
  website: string | null;
  portfolio_url: string | null;
  avatar_url: string | null;
};

// toLocaleString depends on the runtime having full ICU locale data,
// which isn't guaranteed everywhere — it silently falls back to no
// thousands separator at all ("8800" instead of "8.800"/"8,800").
// The curated catalogue avoids this because its prices are hand-typed
// strings; group digits ourselves here so it can't silently drop out.
const groupThousands = (n: number, separator: string) =>
  Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, separator);

const formatPrice = (price: number | null, lang: Lang) => {
  if (price == null) return lang === "es" ? "Precio a consultar" : "Price on request";
  return `€ ${groupThousands(price, lang === "es" ? "." : ",")}`;
};

type RawArtwork = {
  id: string;
  artist_id: string;
  title: string;
  description: string | null;
  description_es: string | null;
  description_en: string | null;
  price: number | null;
  year: number | null;
  medium: string | null;
  dimensions: string | null;
  weight_kg: number | null;
  image_url: string | null;
  image_urls: string[] | null;
  glb_url: string | null;
  model_status: string | null;
  process_photo_urls: string[] | null;
  availability: string | null;
  lead_time: string | null;
};

const toDbWork = (a: RawArtwork, artist: DbArtistProfile | undefined, lang: Lang): DbWork => {
  const artistName = artist?.name || (lang === "es" ? "Artista Ignia" : "Ignia artist");
  return {
    slug: `db-${a.id}`,
    id: a.id,
    artistId: a.artist_id,
    artistSlug: artistSlug(artistName),
    image: a.image_url || "",
    glbUrl: a.model_status === "ready" && a.glb_url ? a.glb_url : undefined,
    extraImages: a.image_urls && a.image_urls.length > 0 ? a.image_urls : undefined,
    title: a.title,
    artist: artistName,
    material: a.medium || (lang === "es" ? "Técnica mixta" : "Mixed media"),
    year: a.year != null ? String(a.year) : "",
    edition: lang === "es" ? "Pieza única" : "Unique piece",
    price: formatPrice(a.price, lang),
    description: a.description || "",
    descriptionEs: a.description_es,
    descriptionEn: a.description_en,
    authenticity: `#${a.id.slice(0, 8)}`,
    dimensions: a.dimensions?.trim() || undefined,
    weight: a.weight_kg != null ? String(a.weight_kg).replace(".", lang === "es" ? "," : ".") : undefined,
    availability: a.availability === "bajo_pedido" ? "bajo_pedido" : "lista",
    leadTime: a.lead_time?.trim() || undefined,
  };
};

async function fetchApprovedWithProfiles(): Promise<{ artworks: RawArtwork[]; profiles: Record<string, DbArtistProfile> }> {
  const { data: arts } = await supabase
    .from("artworks")
    .select("id, artist_id, title, description, description_es, description_en, price, year, medium, dimensions, weight_kg, image_url, image_urls, glb_url, model_status, process_photo_urls, availability, lead_time")
    .eq("status", "aprobada")
    .not("image_url", "is", null)
    .order("created_at", { ascending: false });
  const list = (arts as RawArtwork[]) || [];
  if (list.length === 0) return { artworks: [], profiles: {} };

  const artistIds = Array.from(new Set(list.map((a) => a.artist_id)));
  const { data: profs } = await supabase
    .from("public_artist_profiles")
    .select("id, name, origin, technique, bio, instagram, website, portfolio_url, avatar_url")
    .in("id", artistIds);
  const map: Record<string, DbArtistProfile> = {};
  (profs as DbArtistProfile[] || []).forEach((p) => { map[p.id] = p; });
  return { artworks: list, profiles: map };
}

export async function fetchApprovedDbWorks(lang: Lang): Promise<DbWork[]> {
  const { artworks, profiles } = await fetchApprovedWithProfiles();
  return artworks.map((a) => toDbWork(a, profiles[a.artist_id], lang));
}

export async function fetchDbWorkBySlug(slug: string, lang: Lang): Promise<DbWork | undefined> {
  if (!slug.startsWith("db-")) return undefined;
  const id = slug.slice(3);
  const { data: a } = await supabase
    .from("artworks")
    .select("id, artist_id, title, description, description_es, description_en, price, year, medium, dimensions, weight_kg, image_url, image_urls, glb_url, model_status, process_photo_urls, availability, lead_time")
    .eq("id", id)
    .eq("status", "aprobada")
    .maybeSingle();
  if (!a) return undefined;
  const { data: prof } = await supabase
    .from("public_artist_profiles")
    .select("id, name, origin, technique, bio, instagram, website, portfolio_url, avatar_url")
    .eq("id", (a as RawArtwork).artist_id)
    .maybeSingle();
  const raw = a as RawArtwork;
  const work = toDbWork(raw, (prof as DbArtistProfile) || undefined, lang);
  work.description = await localizeDescription({
    id: raw.id,
    description: raw.description,
    cached: lang === "es" ? raw.description_es : raw.description_en,
    lang,
  });
  return work;
}

export type DbRosterEntry = {
  slug: string;
  nombre: string;
  technique: string;
  location: string;
  thumbnail: string;
};

export async function fetchDbSculptorRoster(): Promise<DbRosterEntry[]> {
  const { artworks, profiles } = await fetchApprovedWithProfiles();
  return Object.values(profiles)
    .filter((p) => p.name)
    .map((p) => {
      const work = artworks.find((a) => a.artist_id === p.id && a.image_url);
      if (!work) return null;
      return {
        slug: artistSlug(p.name as string),
        nombre: p.name as string,
        technique: p.technique || "",
        location: p.origin || "",
        thumbnail: p.avatar_url || (work.image_url as string),
      };
    })
    .filter((e): e is DbRosterEntry => e !== null);
}

export async function fetchDbArtistBySlug(slug: string, lang: Lang = "en"): Promise<{ profile: DbArtistProfile; works: DbWork[] } | undefined> {
  const { artworks, profiles } = await fetchApprovedWithProfiles();
  const match = Object.values(profiles).find((p) => p.name && artistSlug(p.name) === slug);
  if (!match) return undefined;
  const works = artworks.filter((a) => a.artist_id === match.id).map((a) => toDbWork(a, match, lang));
  return { profile: match, works };
}
