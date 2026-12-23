import type React from "react";
import { ArrowLeft } from "lucide-react";
import { LanguageSwitcher, useLanguage } from "@/lib/i18n";
import logoWithText from "../../../assets/logobmcbg1.png";

export function ApplicantAuthLayout({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  const { t } = useLanguage();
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
