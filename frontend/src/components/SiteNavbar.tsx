import React from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher, useLanguage } from "@/lib/i18n";
import logoWithText from "../../assets/logobmcbg1.png";

interface SiteNavbarProps {
  activePage?: "recruitment" | "faq";
  homeHref?: string;
}

export function SiteNavbar({ activePage, homeHref = "#top" }: SiteNavbarProps) {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);
  const navItems = [
    { key: "recruitment" as const, label: t("recruitment"), href: homeHref === "#top" ? "#recruitment" : "/#recruitment" },
    { key: "faq" as const, label: t("faq"), href: "/tanya-jawab" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="mx-auto flex h-[88px] max-w-[1280px] items-center justify-between px-5 lg:px-8">
        <a href={homeHref} className="flex items-center" onClick={closeMenu} aria-label={t("homeLabel")}>
          <img src={logoWithText} alt={t("companyName")} className="h-14 w-auto max-w-[250px] object-contain object-left" />
        </a>
        <nav className="hidden items-center gap-1 md:flex" aria-label={t("mainNavigation")}>
          {navItems.map(({ key, label, href }) => <a key={href} href={href} className={`px-5 py-3 text-base font-medium transition-colors hover:text-brand ${activePage === key ? "text-brand" : "text-muted"}`}>{label}</a>)}
        </nav>
        <div className="hidden items-center gap-3 md:flex"><LanguageSwitcher /><Button asChild><a href={homeHref === "#top" ? "#recruitment" : "/#recruitment"}>{t("applyNow")} <ArrowRight size={16} /></a></Button></div>
        <div className="flex items-center gap-2 md:hidden"><LanguageSwitcher /><button className="rounded-lg p-2 text-ink" aria-label={menuOpen ? t("closeMenu") : t("openMenu")} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></div>
      </div>
      {menuOpen && <nav className="border-t border-line bg-white px-5 pb-5 pt-3 md:hidden" aria-label={t("mobileNavigation")}>{navItems.map(({ key, label, href }) => <a key={href} href={href} onClick={closeMenu} className={`block border-b border-line py-3 text-sm font-medium ${activePage === key ? "text-brand" : "text-ink"}`}>{label}</a>)}<Button asChild className="mt-4 w-full"><a href={homeHref === "#top" ? "#recruitment" : "/#recruitment"} onClick={closeMenu}>{t("applyNow")} <ArrowRight size={16} /></a></Button></nav>}
    </header>
  );
}
