import { Globe2, Instagram, Linkedin, Mail, Phone } from "lucide-react";
import logoWithText from "../../assets/logobmcbg1.png";
import { useLanguage } from "@/lib/i18n";

const instagramUrl = "https://www.instagram.com/ptbrajamukticakra/";
const linkedinUrl = "https://id.linkedin.com/company/braja-mukti-cakra-pt";

export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer className="site-footer bg-brand text-white">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-14 px-5 py-16 sm:px-8 md:grid-cols-3 md:gap-12 lg:gap-16 lg:py-24">
        <div>
          <p className="mb-6 text-xs font-bold uppercase tracking-[.24em] text-white">{t("office")}</p>
          <address className="not-italic text-base font-medium leading-8 text-white">
             {t("officeAddressLine1")}<br />
             {t("officeAddressLine2")}<br />
             {t("officeAddressLine3")}<br />
             {t("officeAddressLine4")}
          </address>
        </div>

        <div className="flex flex-col items-center text-center">
          <img
            src={logoWithText}
             alt={t("companyName")}
            className="h-[72px] w-auto max-w-[240px] object-contain brightness-0 invert"
          />
          <p className="mt-6 text-xs font-bold uppercase tracking-[.3em] text-white">{t("precisionValue")}</p>
           <div className="mt-8 flex items-center gap-4" aria-label={t("socialMediaLabel")}>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
               aria-label={t("instagramLabel")}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:border-white hover:bg-white/10"
            >
              <Instagram size={18} strokeWidth={1.7} />
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
               aria-label={t("linkedinLabel")}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:border-white hover:bg-white/10"
            >
              <Linkedin size={18} strokeWidth={1.7} />
            </a>
          </div>
        </div>

        <div className="md:justify-self-end">
          <p className="mb-6 text-xs font-bold uppercase tracking-[.24em] text-white">{t("contact")}</p>
          <div className="grid gap-4 text-base font-medium text-white">
            <a href="mailto:marketing@bmc.co.id" className="inline-flex items-center gap-3 transition-colors hover:text-white">
              <Mail size={18} className="shrink-0 text-white" />
              marketing@bmc.co.id
            </a>
            <a href="tel:+62218871836" className="inline-flex items-center gap-3 transition-colors hover:text-white">
              <Phone size={18} className="shrink-0 text-white" />
               {t("phoneLabel")} (62-21) 8871836
            </a>
            <a href="tel:+62218878949" className="inline-flex items-center gap-3 transition-colors hover:text-white">
              <Phone size={18} className="shrink-0 text-white" />
               {t("faxLabel")} (62-21) 8878949
            </a>
            <a href="https://bmc.co.id" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 transition-colors hover:text-white">
              <Globe2 size={18} className="shrink-0 text-white" />
              bmc.co.id
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="py-6 text-center text-[11px] uppercase tracking-[.12em] text-white">{t("copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
