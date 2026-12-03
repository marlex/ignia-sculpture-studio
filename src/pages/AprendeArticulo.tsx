import type { CSSProperties } from "react";
import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/ignia/Header";
import { Footer } from "@/components/ignia/Footer";
import { useLang } from "@/i18n/LanguageContext";
import { APRENDE_ARTICLES, getAprendeArticleBySlug } from "@/data/aprendeArticles";
import { WorksConversionBlock, ArtistsConversionBlock } from "@/components/ignia/ConversionBlocks";
import NotFound from "@/pages/NotFound";
import { Seo } from "@/components/Seo";

const SITE_BASE = "https://igniagallery.com";
const INTERNAL_ORIGIN = "https://igniainstitution.com";

// Parses lightweight "[label](url)" markdown links inside plain body text.
// Links to igniainstitution.com stay in-app (react-router Link); anything
// else opens in a new tab without nofollow, per editorial policy.
const renderRich = (text: string) => {
  const parts: (string | JSX.Element)[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = re.exec(text))) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
    const [, label, href] = match;
    if (href.startsWith(INTERNAL_ORIGIN)) {
      const to = href.slice(INTERNAL_ORIGIN.length) || "/";
      parts.push(
        <Link key={key++} to={to} className="underline hover:opacity-65 transition-opacity">
          {label}
        </Link>
      );
    } else {
      parts.push(
        <a key={key++} href={href} target="_blank" rel="noopener" className="underline hover:opacity-65 transition-opacity">
          {label}
        </a>
      );
    }
    lastIndex = re.lastIndex;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
};

const IMAGE_CREDIT_STYLE: CSSProperties = {
  fontFamily: "Hanken Grotesk, sans-serif",
  fontWeight: 500,
  fontSize: 11,
  color: "#FFFFFF",
  background: "rgba(0,0,0,0.55)",
  padding: "4px 8px",
  borderRadius: 0,
  boxShadow: "none",
};

const AprendeArticuloPage = () => {
  const { slug = "" } = useParams();
  const lang = useLang();
  const article = getAprendeArticleBySlug(slug);

  const t = lang === "es"
    ? {
        by: "Por",
        back: "← Volver a Ignia aprende",
        worksTitle: "Explora la colección",
        worksCta: "Ver toda la colección →",
        artistsTitle: "Conoce a los escultores",
        artistsCta: "Ver todos los escultores →",
        readMoreTitle: "Seguir leyendo",
        relatedList: "Listado de artículos relacionados",
      }
    : {
        by: "By",
        back: "← Back to Ignia learn",
        worksTitle: "Explore the collection",
        worksCta: "See the full collection →",
        artistsTitle: "Meet the sculptors",
        artistsCta: "See all sculptors →",
        readMoreTitle: "Keep reading",
        relatedList: "Related articles list",
      };

  const content = article ? article[lang] : null;
  const plainText = content ? content.body.filter((b) => b.type === "p").map((b) => b.text).join(" ") : "";
  const description = content?.metaDescription ?? plainText.slice(0, 150);
  const title = content ? `${content.titulo} · Ignia Institution` : "";
  const url = `${SITE_BASE}/aprende/${slug}`;
  const image = article ? (article.img.startsWith("http") ? article.img : `${SITE_BASE}${article.img}`) : "";

  if (!article || !content) return <NotFound />;

  return (
    <main className="pt-40">
      <Seo title={title} description={description} path={`/aprende/${slug}`} image={image} type="article" />
      <Header theme="light" />
      <article className="px-6 md:px-12 pt-16 pb-12 bg-white max-w-[820px] mx-auto">
        <div className="eyebrow mb-3">{content.tag}</div>
        <h1 className="font-display font-medium text-[clamp(32px,4.5vw,56px)] tracking-[-0.02em] text-ink leading-[1.05] mb-6">
          {content.titulo}
        </h1>
        <div className="font-body text-[14px] uppercase tracking-[0.14em] text-muted-line mb-8">
          {t.by} {article.autor} · <time dateTime={article.fecha}>{content.fechaLabel}</time> · {content.tiempo}
        </div>
        <div className="aspect-[16/10] overflow-hidden bg-secondary mb-10 relative">
          <img
            src={article.img}
            alt={article.imageAlt ?? content.titulo}
            loading="eager"
            fetchpriority="high"
            decoding="async"
            className="w-full h-full object-cover"
          />
          {article.imageCredit && (
            article.imageCreditUrl ? (
              <a
                href={article.imageCreditUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="absolute bottom-2 right-2 max-w-[40%] truncate"
                style={IMAGE_CREDIT_STYLE}
              >
                {article.imageCredit}
              </a>
            ) : (
              <span className="absolute bottom-2 right-2 max-w-[40%] truncate" style={IMAGE_CREDIT_STYLE}>
                {article.imageCredit}
              </span>
            )
          )}
        </div>
        <div className="flex flex-col gap-6">
          {content.body.map((b, i) =>
            b.type === "h2" ? (
              <h2 key={i} className="font-display font-medium text-[clamp(22px,2.6vw,30px)] tracking-[-0.02em] text-ink leading-tight mt-4">
                {b.text}
              </h2>
            ) : b.type === "link" ? (
              <Link key={i} to={b.to} className="link-arrow self-start">
                {b.label}
              </Link>
            ) : b.type === "ol" ? (
              <ol key={i} className="list-decimal pl-5 flex flex-col gap-3 font-body text-[17px] font-normal text-ink leading-relaxed">
                {b.items.map((item, j) => <li key={j}>{renderRich(item)}</li>)}
              </ol>
            ) : b.type === "ul" ? (
              <ul key={i} className="list-disc pl-5 flex flex-col gap-2 font-body text-[14px] font-normal text-gray leading-relaxed">
                {b.items.map((item, j) => <li key={j}>{renderRich(item)}</li>)}
              </ul>
            ) : b.type === "small" ? (
              <p key={i} className="font-body text-[13px] font-normal text-muted-line leading-relaxed italic">
                {b.text}
              </p>
            ) : (
              <p key={i} className="font-body text-[17px] font-normal text-ink leading-relaxed">
                {renderRich(b.text)}
              </p>
            )
          )}
        </div>
        <div className="mt-14">
          <Link to="/aprende" className="link-arrow">{t.back}</Link>
        </div>
      </article>

      <section className="bg-surface px-6 md:px-12 py-16 md:py-20" aria-labelledby="aprende-related-title">
        <h2 id="aprende-related-title" className="font-display font-medium text-[clamp(24px,2.8vw,34px)] tracking-[-0.02em] text-ink mb-8 max-w-[1280px] mx-auto">{t.readMoreTitle}</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 max-w-[1280px] mx-auto" aria-label={t.relatedList}>
          {APRENDE_ARTICLES.filter((a) => a.slug !== slug).slice(0, 2).map((a) => {
            const c = a[lang];
            return (
              <li key={a.slug} className="h-full">
                <Link to={`/aprende/${a.slug}`} className="group flex flex-col h-full gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4">
                  <div className="flex flex-col flex-1">
                    <div className="font-body text-[14px] font-normal text-muted-line uppercase tracking-[0.14em] mb-2">{c.tag}</div>
                    <h3 className="font-display font-medium text-[clamp(22px,2.6vw,32px)] tracking-[-0.02em] text-ink mb-2 leading-tight">{c.titulo}</h3>
                    <p className="font-body text-[16px] font-normal text-gray mb-3 leading-snug">{c.extracto}</p>
                    <div className="font-body text-[16px] font-normal text-gray">{c.tiempo}</div>
                  </div>
                  <div className="w-full overflow-hidden bg-secondary aspect-[16/9]">
                    <img
                      src={a.img}
                      alt={c.titulo}
                      loading="lazy"
                      width={1600}
                      height={1000}
                      className={`w-full h-full object-cover ${a.imgPosition ?? "object-bottom"} transition-transform duration-500 group-hover:scale-[1.03]`}
                    />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <WorksConversionBlock
        slugs={article.featuredWorks}
        lang={lang}
        heading={t.worksTitle}
        cta={{ label: t.worksCta, to: "/coleccion" }}
      />

      <ArtistsConversionBlock
        names={article.featuredArtists}
        lang={lang}
        heading={t.artistsTitle}
        cta={{ label: t.artistsCta, to: "/escultores" }}
      />

      <Footer />
    </main>
  );
};

export default AprendeArticuloPage;
