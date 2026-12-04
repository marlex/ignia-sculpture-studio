import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Logo } from "./Logo";
import { useLang, useSetLang, type Lang } from "@/i18n/LanguageContext";
import { useAuth } from "@/auth/AuthContext";
import { SHOW_PUBLIC_AUTH } from "@/config/featureFlags";

type NavItem = { label: string; to?: string; action?: "partners" };

// Left nav (desktop): Sculptors, Community, Learn, Sobre Ignia
const NAV_LEFT: Record<"es" | "en", NavItem[]> = {
  es: [
    { label: "Escultores", to: "/escultores" },
    { label: "Comunidad", to: "/editorial" },
    { label: "Aprende", to: "/aprende" },
    { label: "Sobre Ignia", to: "/ignia-gallery" },
  ],
  en: [
    { label: "Sculptors", to: "/escultores" },
    { label: "Community", to: "/editorial" },
    { label: "Learn", to: "/learn" },
    { label: "About Ignia", to: "/ignia-gallery" },
  ],
};

// Right nav (desktop): Sculptures, Galleries
const NAV_RIGHT: Record<"es" | "en", NavItem[]> = {
  es: [
    { label: "Esculturas", to: "/coleccion" },
    { label: "Galerías", to: "/galleries" },
  ],
  en: [
    { label: "Sculptures", to: "/coleccion" },
    { label: "Galleries", to: "/galleries" },
  ],
};

// Full nav order for mobile drawer: Sculptures always first, then the
// rest of the left nav, then the remaining right-nav items.
const NAV_ALL: Record<"es" | "en", NavItem[]> = {
  es: [NAV_RIGHT.es[0], ...NAV_LEFT.es, ...NAV_RIGHT.es.slice(1)],
  en: [NAV_RIGHT.en[0], ...NAV_LEFT.en, ...NAV_RIGHT.en.slice(1)],
};

export const Header = ({ theme = "dark" }: { theme?: "dark" | "light" }) => {
  const lang = useLang();
  const setLang = useSetLang();
  const leftItems = NAV_LEFT[lang];
  const rightItems = NAV_RIGHT[lang];
  const allItems = NAV_ALL[lang];
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Mobile floating header on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openInvite = () => {
    window.dispatchEvent(new CustomEvent("ignia:open-invite", { detail: { source: "header" } }));
  };


  const openPartners = () => {
    window.dispatchEvent(new CustomEvent("ignia:open-invite", { detail: { variant: "partners" } }));
  };

  const renderNavItem = (item: NavItem) =>
    item.action === "partners" ? (
      <button key={item.label} type="button" onClick={openPartners} className={navLinkClass}>
        {item.label}
      </button>
    ) : (
      <Link key={item.label} to={item.to!} className={navLinkClass}>
        {item.label}
      </Link>
    );

  const isAdmin = profile?.role === "admin";

  const handleSbLogout = async () => {
    await signOut();
    navigate("/");
  };

  const t = lang === "es"
    ? { publish: "Únete a Ignia", joinMobile: "ÚNETE", login: "Entrar", signin: "Entrar", signout: "Salir", dashboard: "Mi panel", adminPanel: "Panel admin" }
    : { publish: "Join Ignia", joinMobile: "JOIN", login: "Login", signin: "Sign in", signout: "Sign out", dashboard: "Dashboard", adminPanel: "Admin panel" };




  // At rest the header renders light text over a permanent dark scrim,
  // guaranteeing contrast against photo heroes (dark or bright alike).
  // Pages whose content directly under the header is a plain light
  // background (no hero photo) pass theme="light" to get dark text and
  // no scrim instead. Scrolling always switches to the same frosted
  // white pill with dark text, regardless of theme.
  const dark = scrolled || theme === "light";
  const navColor = dark ? "text-gray" : "text-white";
  const navLinkClass = `font-body text-[16px] font-normal ${navColor} hover:opacity-65 transition-opacity`;
  const logoVariant: "dark" | "light" = dark ? "dark" : "light";
  const hamburgerColor = dark ? "#121212" : "#FFFFFF";
  const mobileInviteColor = dark ? "#121212" : "#FFFFFF";

  return (
    <header
      className={`ignia-header fixed top-0 left-0 right-0 z-[100] border-transparent flex items-center pt-[30px] pb-[30px] px-6 md:px-12 ${scrolled ? "is-scrolled" : ""} ${theme === "light" ? "is-light" : ""}`}
    >
      <style>{`
        @media (max-width: 1279px) {
          .header-nav-links { display: none !important; }
          .header-user-links { display: none !important; }
          .header-invite-btn { display: none !important; }
          .header-signin-link { display: none !important; }
          .header-lang { display: none !important; }
          .header-gallery-link { display: none !important; }
          .header-right-cluster { justify-content: flex-end !important; }
          /* Floating semi-transparent pill on scroll (mobile + tablet) */
          .ignia-header.is-scrolled {
            top: 12px !important;
            left: 12px !important;
            right: 12px !important;
            height: 52px !important;
            border-radius: 9999px !important;
            border: 0.5px solid rgba(0,0,0,0.06) !important;
            background: rgba(255,255,255,0.72) !important;
            -webkit-backdrop-filter: saturate(180%) blur(14px) !important;
            backdrop-filter: saturate(180%) blur(14px) !important;
            box-shadow: 0 8px 24px rgba(0,0,0,0.08) !important;
            padding-left: 14px !important;
            padding-right: 14px !important;
            transition: all 240ms cubic-bezier(0.16, 1, 0.3, 1) !important;
          }
        }
        @media (min-width: 1280px) {
          .header-hamburger,
          .header-invite-icon-mobile { display: none !important; }
          /* Floating semi-transparent pill on scroll (desktop) */
          .ignia-header.is-scrolled {
            top: 12px !important;
            left: 12px !important;
            right: 12px !important;
            height: 52px !important;
            border-radius: 0 !important;
            border: 0.5px solid rgba(0,0,0,0.06) !important;
            background: rgba(255,255,255,0.72) !important;
            -webkit-backdrop-filter: saturate(180%) blur(14px) !important;
            backdrop-filter: saturate(180%) blur(14px) !important;
            box-shadow: 0 8px 24px rgba(0,0,0,0.08) !important;
            padding-left: 14px !important;
            padding-right: 14px !important;
            transition: all 240ms cubic-bezier(0.16, 1, 0.3, 1) !important;
          }
        }
        .ignia-header { transition: all 240ms cubic-bezier(0.16, 1, 0.3, 1); }
        /* Permanent scrim at rest: guarantees the white logo/nav stay legible
           over any background — plain white section, bright photo, dark photo.
           Skipped for theme="light" pages, which already use dark text. */
        .ignia-header:not(.is-scrolled):not(.is-light) {
          background: linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.22) 65%, rgba(0,0,0,0) 100%);
        }
      `}</style>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center w-full gap-9">
        {/* LEFT: desktop nav + mobile hamburger */}
        <div className="col-start-1 flex items-center gap-9 justify-start">
          <button
            type="button"
            aria-label={lang === "es" ? "Abrir menú" : "Open menu"}
            onClick={() => setMobileOpen(true)}
            className="header-hamburger"
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 4,
              padding: 6,
              background: "transparent",
              border: "none",
              cursor: "pointer",
            }}
          >
            <span style={{ width: 18, height: 1, background: hamburgerColor, display: "block" }} />
            <span style={{ width: 18, height: 1, background: hamburgerColor, display: "block" }} />
            <span style={{ width: 18, height: 1, background: hamburgerColor, display: "block" }} />
          </button>
          <nav className="header-nav-links hidden xl:flex items-center gap-9">
            {leftItems.map(renderNavItem)}
          </nav>
        </div>

        {/* CENTER: logo */}
        <Link to="/" className="col-start-2 flex items-center justify-center" aria-label="Ignia Institution">
          <span style={{ display: "inline-block", transform: "scaleX(1.05)", transformOrigin: "center" }}>
            <Logo variant={logoVariant} />
          </span>
        </Link>

        {/* RIGHT: desktop cluster + mobile invite icon */}
        <div className="header-right-cluster col-start-3 flex items-center justify-end gap-9">
          <nav className="header-nav-links hidden xl:flex items-center gap-9">
            {rightItems.map(renderNavItem)}
          </nav>
          <div className="header-lang hidden xl:flex">
            <LangDropdown lang={lang} setLang={setLang} variant={logoVariant} />
          </div>
          {SHOW_PUBLIC_AUTH && (user ? (
            <div className="header-user-links hidden xl:flex items-center gap-9">
              <Link to="/dashboard" className={`font-body text-[16px] font-normal ${navColor} hover:opacity-65 transition-opacity`}>
                {t.dashboard}
              </Link>
              <button onClick={() => { signOut(); navigate("/"); }} className={`font-body text-[16px] font-normal ${navColor} hover:opacity-65 transition-opacity`}>
                {t.signout}
              </button>
            </div>
          ) : (
            <Link to={`/login?redirect=${encodeURIComponent(location.pathname)}`} className={`header-signin-link font-body text-[16px] font-normal ${navColor} hover:opacity-65 transition-opacity`}>
              {t.signin}
            </Link>
          ))}
          <div className="hidden xl:flex items-center gap-3">
            {user && isAdmin ? (
              <>
                <Link
                  to="/admin/dashboard"
                  className={`header-invite-btn inline-flex btn-primary !py-2 !px-4 text-[13px] font-medium ${!dark ? "btn-primary-inverse" : ""}`}
                >
                  {t.adminPanel}
                </Link>
                <button
                  onClick={handleSbLogout}
                  className="header-invite-btn inline-flex !py-2 !px-4 text-[13px] font-medium"
                  style={{
                    background: "#121212",
                    color: "#FFFFFF",
                    border: "1px solid #121212",
                    fontFamily: "var(--f-body)",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    transition: "opacity 0.2s",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  {t.signout}
                </button>
              </>
            ) : user ? (
              <>
                <Link
                  to="/dashboard"
                  className={`header-invite-btn inline-flex btn-primary !py-2 !px-4 text-[13px] font-medium ${!dark ? "btn-primary-inverse" : ""}`}
                >
                  My Studio
                </Link>
                <button
                  onClick={handleSbLogout}
                  className="header-invite-btn inline-flex !py-2 !px-4 text-[13px] font-medium"
                  style={{
                    background: "#121212",
                    color: "#FFFFFF",
                    border: "1px solid #121212",
                    fontFamily: "var(--f-body)",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    transition: "opacity 0.2s",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  {t.signout}
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className={`header-invite-btn inline-flex btn-primary !py-2 !px-4 text-[13px] font-medium ${!dark ? "btn-primary-inverse" : ""}`}
                >
                  {t.login}
                </Link>
                <button
                  type="button"
                  onClick={openInvite}
                  className="header-invite-btn inline-flex !py-2 !px-4 text-[13px] font-medium"
                  style={{
                    background: "#121212",
                    color: "#FFFFFF",
                    border: "1px solid #121212",
                    fontFamily: "var(--f-body)",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    transition: "opacity 0.2s",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  {t.publish}
                </button>
              </>
            )}
          </div>
          {/* Mobile-only invitation text */}
          <button
            type="button"
            onClick={openInvite}
            aria-label={t.publish}
            className="header-invite-icon-mobile font-body text-[13px] font-medium tracking-[0.18em] uppercase"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "transparent",
              border: "none",
              padding: "0 2px",
              cursor: "pointer",
              color: mobileInviteColor,
              textDecoration: "none",
            }}
          >
            {t.joinMobile}
          </button>


        </div>
      </div>

      {mobileOpen && createPortal(
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "#000000",
            zIndex: 9999,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
          }}
        >
          <button
            type="button"
            aria-label={lang === "es" ? "Cerrar menú" : "Close menu"}
            onClick={() => setMobileOpen(false)}
            style={{
              position: "absolute",
              top: 18,
              right: 22,
              background: "transparent",
              border: "none",
              color: "#FFFFFF",
              fontSize: 28,
              lineHeight: 1,
              cursor: "pointer",
              fontFamily: "'Albert Sans', sans-serif",
              fontWeight: 300,
            }}
          >
            ×
          </button>
          {allItems.map((item) => {
            const style = {
              fontFamily: "'Albert Sans', sans-serif",
              fontWeight: 300,
              fontSize: 32,
              color: "#FFFFFF",
              textAlign: "center" as const,
              textDecoration: "none",
              background: "transparent",
              border: "none",
              cursor: "pointer",
            };
            return item.action === "partners" ? (
              <button key={item.label} type="button" onClick={() => { setMobileOpen(false); openPartners(); }} style={style}>
                {item.label}
              </button>
            ) : (
              <Link key={item.label} to={item.to!} onClick={() => setMobileOpen(false)} style={style}>
                {item.label}
              </Link>
            );
          })}
          {/* Language switch inside mobile drawer */}
          <div style={{ display: "flex", gap: 18 }}>
            {LANGS.map((l) => {
              const active = l.code === lang;
              return (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => { setLang(l.code); }}
                  style={{
                    fontFamily: "Hanken Grotesk, sans-serif",
                    fontSize: 13,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: active ? "#FFFFFF" : "rgba(255,255,255,0.5)",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    padding: 4,
                  }}
                  aria-pressed={active}
                >
                  {l.label}
                </button>
              );
            })}
          </div>
          <Link
            to="/login"
            onClick={() => setMobileOpen(false)}
            style={{
              fontFamily: "'Albert Sans', sans-serif",
              fontWeight: 300,
              fontSize: 26,
              color: "rgba(255,255,255,0.7)",
              textAlign: "center",
              textDecoration: "none",
            }}
          >
            {t.login}
          </Link>

        </div>,
        document.body
      )}
    </header>
  );
};

const LANGS: { code: Lang; label: string }[] = [
  { code: "es", label: "ES" },
  { code: "en", label: "EN" },
];

const LangDropdown = ({ lang, setLang, variant = "dark" }: { lang: Lang; setLang: (l: Lang) => void; variant?: "dark" | "light" }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);
  const others = LANGS.filter((l) => l.code !== lang);
  const triggerColor = variant === "light" ? "text-white" : "text-ink";
  return (
    <div ref={ref} className="relative font-body text-[12px] uppercase tracking-[0.14em]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex items-center gap-1.5 ${triggerColor} font-normal hover:opacity-65 transition-opacity`}
      >
        {LANGS.find((l) => l.code === lang)?.label}
        <span aria-hidden className={`text-[10px] transition-transform ${open ? "rotate-180" : ""}`}>▾</span>
      </button>
      {open && (
        <ul role="listbox" className="absolute right-0 top-full mt-2 min-w-[60px] bg-white border-[0.5px] border-border shadow-sm z-50">
          {others.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                onClick={() => {
                  setLang(l.code);
                  setOpen(false);
                }}
                className="w-full text-left px-3 py-2 text-gray hover:opacity-65 transition-opacity"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
