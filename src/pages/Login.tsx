import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Header } from "@/components/ignia/Header";
import { Footer } from "@/components/ignia/Footer";
import { useLang } from "@/i18n/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import { Seo } from "@/components/Seo";
import { PasswordInput } from "@/components/ignia/PasswordInput";

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "transparent",
  border: "none",
  borderBottom: "1px solid #121212",
  outline: "none",
  fontFamily: "Hanken Grotesk, sans-serif",
  fontWeight: 400,
  color: "#121212",
  fontSize: 16,
  padding: "0 0 8px",
  borderRadius: 0,
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontFamily: "Hanken Grotesk, sans-serif",
  fontWeight: 500,
  textTransform: "uppercase",
  letterSpacing: "0.14em",
  fontSize: 14,
  color: "#121212",
  marginBottom: 12,
};

export default function Login() {
  const lang = useLang();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const redirect = params.get("redirect") || "";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [pendingReview, setPendingReview] = useState(false);

  const t = lang === "es" ? {
    title: "Iniciar sesión",
    subtitle: "Accede a tu cuenta de Ignia Institution.",
    email: "Email",
    password: "Contraseña",
    remember: "Recuérdame",
    forgot: "¿Olvidaste tu contraseña?",
    submit: "Entrar",
    sending: "Entrando…",
    noAccount: "¿No tienes cuenta?",
    create: "Crear cuenta",
    invalid: "Email o contraseña incorrectos.",
    notActive: "Vamos a revisar tus datos. Te avisaremos en cuanto tu cuenta esté activa.",
    pendingTitle: "Cuenta creada",
    backHome: "Volver al inicio",
  } : {
    title: "Sign in",
    subtitle: "Access your Ignia Institution account.",
    email: "Email",
    password: "Password",
    remember: "Remember me",
    forgot: "Forgot your password?",
    submit: "Login",
    sending: "Signing in…",
    noAccount: "Don't have an account?",
    create: "Create account",
    invalid: "Invalid email or password.",
    notActive: "We're reviewing your details. We'll let you know as soon as your account is active.",
    pendingTitle: "Account created",
    backHome: "Back to home",
  };

  // A confirmation-email link logs the user in directly (no email/password
  // step). If that lands here with a session already open, run the same
  // role check as a manual login instead of showing a blank form.
  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getSession();
      const user = data.session?.user;
      if (!user) return;
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .maybeSingle();
      const role = profile?.role;
      if (role === "admin") {
        navigate("/admin/dashboard");
      } else if (!role) {
        setPendingReview(true);
      } else {
        navigate(redirect || "/dashboard");
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError(null); setInfo(null);
    try {
      const { data, error: signErr } = await supabase.auth.signInWithPassword({ email, password });
      if (signErr || !data.user) { setError(t.invalid); return; }
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .maybeSingle();
      const role = profile?.role;
      if (role === "admin") {
        navigate("/admin/dashboard");
      } else if (!role) {
        setInfo(t.notActive);
      } else {
        navigate(redirect || "/dashboard");
      }
    } catch (err: any) {
      setError(err?.message || t.invalid);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: "#FFFFFF", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Seo title={"Log In | Ignia Institution"} description={"Log in to your Ignia Institution account to manage your works, collection and profile."} path="/login" noindex />
      <Header theme="light" />
      <main style={{ flex: 1, paddingTop: 140 }}>
        <section style={{ maxWidth: 460, margin: "0 auto", padding: "64px 24px 160px" }}>
          {pendingReview ? (
            <div style={{ textAlign: "center" }}>
              <h1 style={{
                fontFamily: "'Albert Sans', sans-serif",
                fontWeight: 300,
                color: "#121212",
                fontSize: "clamp(32px, 4vw, 44px)",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                margin: "0 0 16px",
              }}>{t.pendingTitle}</h1>
              <p style={{
                fontFamily: "Hanken Grotesk, sans-serif",
                fontWeight: 400,
                color: "#666666",
                fontSize: 16,
                lineHeight: 1.6,
                marginBottom: 32,
              }}>{t.notActive}</p>
              <Link to="/" style={{ fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 400, fontSize: 14, color: "#121212", textDecoration: "underline" }}>
                {t.backHome}
              </Link>
            </div>
          ) : (
          <>
          <div style={{ textAlign: "center" }}>
            <h1 style={{
              fontFamily: "'Albert Sans', sans-serif",
              fontWeight: 300,
              color: "#121212",
              fontSize: "clamp(32px, 4vw, 44px)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              margin: "0 0 16px",
            }}>{t.title}</h1>
            <p style={{
              fontFamily: "Hanken Grotesk, sans-serif",
              fontWeight: 400,
              color: "#666666",
              fontSize: 16,
              lineHeight: 1.6,
              marginBottom: 48,
            }}>{t.subtitle}</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 28 }}>
              <label style={labelStyle} htmlFor="email">{t.email}</label>
              <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={labelStyle} htmlFor="password">{t.password}</label>
              <PasswordInput id="password" required value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 40, flexWrap: "wrap", gap: 12 }}>
              <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 400, fontSize: 14, color: "#121212" }}>
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  style={{ width: 16, height: 16, accentColor: "#121212", margin: 0 }}
                />
                {t.remember}
              </label>
              <Link to="/recuperar-password" style={{ fontFamily: "Hanken Grotesk, sans-serif", fontWeight: 400, fontSize: 14, color: "#121212", textDecoration: "underline" }}>
                {t.forgot}
              </Link>
            </div>

            {error && <p style={{ color: "#b00020", fontFamily: "Hanken Grotesk, sans-serif", fontSize: 14, marginBottom: 16 }}>{error}</p>}
            {info && <p style={{ color: "#121212", fontFamily: "Hanken Grotesk, sans-serif", fontSize: 14, marginBottom: 16 }}>{info}</p>}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "16px 24px",
                background: "#121212",
                color: "#FFFFFF",
                border: "1px solid #121212",
                fontFamily: "Hanken Grotesk, sans-serif",
                fontWeight: 500,
                fontSize: 13,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                cursor: loading ? "default" : "pointer",
                opacity: loading ? 0.6 : 1,
                transition: "opacity 0.2s",
              }}
            >
              {loading ? t.sending : t.submit}
            </button>

            <p style={{
              marginTop: 32,
              fontFamily: "Hanken Grotesk, sans-serif",
              fontWeight: 400,
              fontSize: 14,
              color: "#666666",
              textAlign: "center",
            }}>
              {t.noAccount}{" "}
              <Link to="/registro" style={{ color: "#121212", textDecoration: "underline" }}>
                {t.create}
              </Link>
            </p>
          </form>
          </>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
