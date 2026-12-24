import React from "react";
import { ApplicantAuthLayout, AuthNotice } from "@/applicant/components/ApplicantAuthLayout";
import { applicantApi } from "@/applicant/services/applicantApi";

function validApplicantReturnTo(value: string | null) {
  if (!value || value === "/dashboard") return value === "/dashboard";
  try {
    const parsed = new URL(value, window.location.origin);
    if (parsed.origin !== window.location.origin || parsed.search || parsed.hash) return false;
    const segments = parsed.pathname.split("/").filter(Boolean);
    return segments.length === 2 && segments[0] === "apply" && Boolean(segments[1]) && !segments[1].includes("\\");
  } catch {
    return false;
  }
}

export function ApplicantLoginPage() {
  const [feedback, setFeedback] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const googleButtonRef = React.useRef<HTMLDivElement>(null);
  const returnTo = React.useMemo(() => {
    const value = new URLSearchParams(window.location.search).get("returnTo");
    return validApplicantReturnTo(value) ? value as string : "/dashboard";
  }, []);

  React.useEffect(() => {
    const clientId = (import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined)?.trim();
    if (!clientId) {
      setFeedback("Google Sign-In belum dikonfigurasi. Sediakan VITE_GOOGLE_CLIENT_ID pada environment frontend.");
      return;
    }
    if (import.meta.env.DEV) {
      // Safe diagnostic: never print the Client ID itself or any token.
      let fingerprint = "unavailable";
      try {
        fingerprint = `${clientId.length}:${clientId.slice(0, 4)}…${clientId.slice(-12)}`;
      } catch { /* diagnostic only */ }
      console.info("[Google Sign-In] origin/client fingerprint", window.location.origin, fingerprint);
    }
    let cancelled = false;
    const render = () => {
      if (cancelled || !window.google || !googleButtonRef.current) return;
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: async ({ credential }) => {
          if (cancelled) return;
          if (typeof credential !== "string" || credential.split(".").length !== 3) {
            setFeedback("Google belum memberikan ID token yang valid. Pastikan origin aplikasi sudah diizinkan pada Google Cloud Console, lalu coba lagi.");
            return;
          }
          setFeedback(""); setLoading(true);
          try { await applicantApi.loginWithGoogle(credential); window.location.href = returnTo; }
          catch (error) { setFeedback(error instanceof Error ? error.message : "Login Google gagal."); }
          finally { if (!cancelled) setLoading(false); }
        },
      });
       googleButtonRef.current.replaceChildren();
       const buttonWidth = Math.min(360, Math.max(240, googleButtonRef.current.clientWidth || 360));
       window.google.accounts.id.renderButton(googleButtonRef.current, { type: "standard", theme: "outline", size: "large", text: "continue_with", shape: "rectangular", width: buttonWidth });
    };
    const existing = document.querySelector<HTMLScriptElement>('script[data-google-identity="true"]');
    if (existing) { existing.addEventListener("load", render); render(); return () => { cancelled = true; existing.removeEventListener("load", render); }; }
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true; script.defer = true; script.dataset.googleIdentity = "true"; script.onload = render;
    document.head.appendChild(script);
    return () => { cancelled = true; window.google?.accounts.id.cancel(); };
  }, []);

  return <ApplicantAuthLayout variant="login" title="Login pelamar" description="Masuk untuk mengakses akun recruitment Anda."><div className="grid gap-5"><div className="applicant-google-button flex min-h-11 w-full justify-center overflow-hidden" ref={googleButtonRef} />{loading && <p className="text-center text-sm text-muted">Memproses login Google...</p>}{feedback && <AuthNotice error>{feedback}</AuthNotice>}<p className="text-center text-xs leading-5 text-muted">Dengan melanjutkan, Anda menyetujui penggunaan identitas Google terverifikasi untuk membuat atau mengakses akun pelamar BMC Recruitment.</p></div></ApplicantAuthLayout>;
}
