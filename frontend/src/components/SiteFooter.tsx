import { Globe2, Instagram, Linkedin, Mail, Phone } from "lucide-react";
import logoWithText from "../../assets/logobmcbg1.png";

const instagramUrl = "https://www.instagram.com/ptbrajamukticakra/";
const linkedinUrl = "https://id.linkedin.com/company/braja-mukti-cakra-pt";

export function SiteFooter() {
  return (
    <footer className="bg-brand text-white">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-5 py-14 sm:px-8 md:grid-cols-3 md:gap-10 lg:py-16">
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-[.24em] text-blue-100">Office</p>
          <address className="not-italic text-sm font-medium leading-8 text-blue-50">
            Jl. Desa Harapan Kita No. 4,<br />
            Kelurahan Harapan Jaya,<br />
            Kecamatan Bekasi Utara,<br />
            Jawa Barat
          </address>
        </div>

        <div className="flex flex-col items-center text-center">
          <img
            src={logoWithText}
            alt="Braja Mukti Cakra"
            className="h-14 w-auto max-w-[220px] object-contain brightness-0 invert"
          />
          <p className="mt-5 text-xs font-bold uppercase tracking-[.3em] text-blue-100">
            The<br />Precision<br />Value
          </p>
          <div className="mt-6 flex items-center gap-3" aria-label="Social media BMC">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram BMC"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-blue-100/30 text-blue-100 transition hover:border-white hover:bg-white/10 hover:text-white"
            >
              <Instagram size={17} strokeWidth={1.7} />
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn BMC"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-blue-100/30 text-blue-100 transition hover:border-white hover:bg-white/10 hover:text-white"
            >
              <Linkedin size={17} strokeWidth={1.7} />
            </a>
          </div>
        </div>

        <div className="md:justify-self-end">
          <p className="mb-5 text-xs font-bold uppercase tracking-[.24em] text-blue-100">Contact</p>
          <div className="grid gap-3 text-sm font-medium text-blue-50">
            <a href="mailto:marketing@bmc.co.id" className="inline-flex items-center gap-3 transition hover:text-white">
              <Mail size={16} className="shrink-0 text-blue-200" />
              marketing@bmc.co.id
            </a>
            <a href="tel:+62218871836" className="inline-flex items-center gap-3 transition hover:text-white">
              <Phone size={16} className="shrink-0 text-blue-200" />
              Telp: (62-21) 8871836
            </a>
            <a href="tel:+62218878949" className="inline-flex items-center gap-3 transition hover:text-white">
              <Phone size={16} className="shrink-0 text-blue-200" />
              Fax: (62-21) 8878949
            </a>
            <a href="https://bmc.co.id" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 transition hover:text-white">
              <Globe2 size={16} className="shrink-0 text-blue-200" />
              bmc.co.id
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] border-t border-white/15 px-5 sm:px-8">
        <p className="py-5 text-center text-[11px] uppercase tracking-[.12em] text-blue-100/70">
          © 2026 PT Braja Mukti Cakra. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
