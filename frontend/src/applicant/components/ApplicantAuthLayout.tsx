import type React from "react";
import { ArrowLeft } from "lucide-react";
import { LanguageSwitcher, useLanguage } from "@/lib/i18n";
import logoWithText from "../../../assets/logobmcbg1.png";

type ApplicantAuthLayoutProps = {
  title: string;
  description: string;
  children: React.ReactNode;
  variant?: "default" | "login";
};

export function ApplicantAuthLayout({ title, description, children, variant = "default" }: ApplicantAuthLayoutProps) {
  const { t } = useLanguage();
  if (variant === "login") {
    return (
      <div className="applicant-login-page min-h-screen bg-slate-100 text-ink lg:grid lg:grid-cols-[minmax(0,1.08fr)_minmax(460px,.92fr)]">
        <aside className="applicant-login-brand relative hidden overflow-hidden bg-[#071b49] text-white lg:flex lg:min-h-screen lg:flex-col lg:justify-between lg:px-12 lg:py-12 xl:px-20">
          <div className="applicant-login-grid absolute inset-0 opacity-30" aria-hidden="true" />
          <div className="applicant-login-orb applicant-login-orb-top absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full border border-white/10" aria-hidden="true" />
          <div className="applicant-login-orb applicant-login-orb-bottom absolute -bottom-56 -left-40 h-[34rem] w-[34rem] rounded-full border border-brand/30 bg-brand/10" aria-hidden="true" />
          <div className="relative z-10 flex items-center gap-3">
            <img src={logoWithText} alt={t("companyName")} className="auth-brand-logo h-auto w-[270px] max-w-full object-contain object-left" />
          </div>
          <div className="relative z-10 max-w-xl pb-8 xl:pb-20">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[.22em] text-blue-200">BMC Recruitment</p>
            <h2 className="max-w-lg text-4xl font-bold leading-[1.08] tracking-[-.045em] xl:text-6xl">Bangun masa depan bersama kami.</h2>
            <p className="mt-6 max-w-lg text-base leading-8 text-blue-100/80 xl:text-lg">Temukan peluang untuk berkembang, berkontribusi, dan menjadi bagian dari perjalanan Braja Mukti Cakra.</p>
          </div>
          <p className="relative z-10 text-xs font-medium tracking-wide text-blue-200/70">Braja Mukti Cakra · Career Portal</p>
        </aside>

        <section className="relative flex min-h-screen flex-col bg-slate-100 px-5 py-5 sm:px-8 sm:py-8 lg:justify-center lg:px-10 lg:py-16 xl:px-16">
          <div className="flex items-center justify-between lg:absolute lg:right-10 lg:top-8 xl:right-16">
            <img src={logoWithText} alt={t("companyName")} className="auth-mobile-logo h-auto w-[190px] object-contain object-left lg:hidden" />
            <LanguageSwitcher />
          </div>
          <main className="flex flex-1 items-center justify-center py-10 lg:flex-none lg:py-0">
            <section className="w-full max-w-[480px] rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-[0_24px_70px_rgba(15,23,42,.10)] sm:p-10">
              <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-brand"><ArrowLeft size={16} /> Kembali ke recruitment</a>
              <div className="mt-9 border-b border-line pb-7">
                <p className="text-xs font-semibold uppercase tracking-[.18em] text-brand">Portal pelamar</p>
                <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-[2.15rem]">{title}</h1>
                <p className="mt-3 text-sm leading-6 text-muted">{description}</p>
              </div>
              <div className="mt-7">{children}</div>
              <p className="mt-8 border-t border-line pt-5 text-center text-xs font-medium tracking-wide text-muted">Akses aman untuk akun pelamar BMC Recruitment.</p>
            </section>
          </main>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex h-[88px] max-w-[1280px] items-center justify-between px-5 lg:px-8">
          <a href="/" aria-label={t("homeLabel")}><img src={logoWithText} alt={t("companyName")} className="h-14 w-auto max-w-[250px] object-contain object-left" /></a>
          <LanguageSwitcher />
        </div>
      </header>
      <main className="mx-auto flex max-w-[620px] justify-center px-5 py-12 lg:py-20">
        <section className="w-full rounded-2xl border border-line bg-white p-6 shadow-soft sm:p-10">
          <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-brand"><ArrowLeft size={16} /> Kembali ke recruitment</a>
          <h1 className="mt-8 text-3xl font-bold tracking-tight">{title}</h1>
          <p className="mt-3 text-sm leading-6 text-muted">{description}</p>
          <div className="mt-8">{children}</div>
        </section>
      </main>
    </div>
  );
}

export function AuthNotice({ children, error = false }: { children: React.ReactNode; error?: boolean }) {
  return <p className={`rounded-lg border px-3 py-3 text-sm leading-6 ${error ? "border-red-200 bg-red-50 text-red-800" : "border-blue-200 bg-blue-50 text-blue-900"}`} role="status">{children}</p>;
}
