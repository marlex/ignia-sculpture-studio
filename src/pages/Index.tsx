import { useRef, useEffect, useState } from "react";
import { Header } from "@/components/ignia/Header";
import { Coleccion } from "@/components/ignia/Coleccion";
import { Artistas } from "@/components/ignia/Artistas";
import { Colectores } from "@/components/ignia/Colectores";
import { Footer } from "@/components/ignia/Footer";
import { HeroFull } from "@/components/ignia/home/HeroFull";
import { Ticker } from "@/components/ignia/home/Ticker";
import { GalleriesBanner } from "@/components/ignia/home/GalleriesBanner";
import { GuidanceBanner } from "@/components/ignia/home/GuidanceBanner";

import { Reviews } from "@/components/ignia/home/Reviews";
import { Aprende } from "@/components/ignia/Aprende";

import { SectionSeparator } from "@/components/ignia/home/SectionSeparator";


import { useFadeUp } from "@/hooks/useFadeUp";
import { useLang } from "@/i18n/LanguageContext";
import { Seo } from "@/components/Seo";

const SEPARATORS = {
  es: {
    s1: {
      title: "La casa de una institución nueva, con visión moderna.",
      subtitle: "Un lugar hecho para toda la familia de la escultura.",
      cta: "Sobre Ignia",
      href: "/ignia-gallery",
    },
    s2: {
      title: "Cada obra, certificada para siempre.",
      subtitle: "Un certificado que garantiza la autenticidad de cada obra, para siempre.",
      cta: "Unirme a Ignia",
    },
    s3: {
      title: "Solo escultura. Siempre.",
      subtitle: "Un espacio construido enteramente para la escultura, únete a Ignia",
      cta: "Unirme a Ignia",
    },
  },
  en: {
    s1: {
      title: "The house of a new institution, with a modern vision.",
      subtitle: "A place built for the whole family of sculpture.",
      cta: "About Ignia",
      href: "/ignia-gallery",
    },
    s2: {
      title: "Every work, certified forever.",
      subtitle: "A certificate that guarantees the authenticity of every work, forever.",
      cta: "Join Ignia",
    },
    s3: {
      title: "Only sculpture. Always.",
      subtitle: "A space built entirely for sculpture, join Ignia",
      cta: "Join Ignia",
    },
  },
} as const;

const Index = () => {
  const lang = useLang();
  const t = SEPARATORS[lang];
  const coleccionRef = useRef<HTMLDivElement>(null);
  const scrollToColeccion = () => coleccionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  useEffect(() => {
    const scroll = () => scrollToColeccion();
    window.addEventListener("ignia:scroll-to-collection", scroll);
    return () => {
      window.removeEventListener("ignia:scroll-to-collection", scroll);
    };
  }, []);

  const fadeTicker = useFadeUp<HTMLDivElement>();

  // Guidance's banner (home only) matches the Galleries banner's height —
  // Galleries grows with its own content, so we measure it live instead of
  // guessing a fixed px value that would drift whenever that copy changes.
  const galleriesRef = useRef<HTMLDivElement>(null);
  const [galleriesHeight, setGalleriesHeight] = useState<number | undefined>(undefined);
  useEffect(() => {
    const el = galleriesRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setGalleriesHeight(entry.contentRect.height));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const fadeCol = useFadeUp<HTMLDivElement>();
  const fadeArt = useFadeUp<HTMLDivElement>();
  const fadeReviews = useFadeUp<HTMLDivElement>();

  return (
    <main style={{ background: "#FFFFFF" }}>
      <Seo title={"Ignia Institution | The Global Home for Sculpture"} description={"The global institution dedicated exclusively to sculpture. Discover original works in 3D, meet the artists and view each piece in your own space."} path="/" />
      <Header />
      <HeroFull />
      <div ref={fadeTicker}>
        <Ticker />
      </div>

      <div ref={coleccionRef}>
        <div ref={fadeCol}>
          <Coleccion showHeader limit={7} />
        </div>
      </div>
      <SectionSeparator title={t.s1.title} subtitle={t.s1.subtitle} cta={t.s1.cta} href={t.s1.href} />
      <div ref={fadeArt}>
        <Artistas showHeader />
      </div>
      <div ref={galleriesRef}>
        <GalleriesBanner />
      </div>
      <SectionSeparator title={t.s2.title} subtitle={t.s2.subtitle} cta={t.s2.cta} />
      <Colectores />
      <div ref={fadeReviews}>
        <Reviews />
      </div>
      <GuidanceBanner height={galleriesHeight} />
      <Aprende limit={2} />
      <SectionSeparator title={t.s3.title} subtitle={t.s3.subtitle} cta={t.s3.cta} />
      <Footer />
    </main>
  );
};

export default Index;
