import hino from "../../assets/hino.png";
import fuso from "../../assets/fuso.png";
import isuzu from "../../assets/isuzu.png";
import mitsubishi from "../../assets/mitsubishi.png";
import ktb from "../../assets/ktb.png";
import mkm from "../../assets/mkm.png";
import yanmar from "../../assets/yanmar.png";
import komatsu from "../../assets/komatsu.png";
import exedy from "../../assets/exedy.png";
import marugo from "../../assets/marugo.png";
import bina from "../../assets/bina.png";
import bakrie from "../../assets/bakrie.png";
import igc from "../../assets/IGC.png";
import { useLanguage } from "@/lib/i18n";

type Partner = {
  name: string;
  image: string;
  category: string;
};

const partners: Partner[] = [
  { name: "Hino", image: hino, category: "Automotive OEM" },
  { name: "Mitsubishi Fuso", image: fuso, category: "Automotive OEM" },
  { name: "Isuzu", image: isuzu, category: "Automotive OEM" },
  { name: "Mitsubishi Motors", image: mitsubishi, category: "Automotive OEM" },
  { name: "KTB", image: ktb, category: "Group & Affiliate" },
  { name: "MKM", image: mkm, category: "Component Partner" },
  { name: "Yanmar", image: yanmar, category: "Heavy Equipment" },
  { name: "Komatsu", image: komatsu, category: "Heavy Equipment" },
  { name: "Exedy", image: exedy, category: "Component Partner" },
  { name: "Marugo", image: marugo, category: "Component Partner" },
  { name: "Bina Usaha Mandiri Mizusawa", image: bina, category: "Group & Affiliate" },
  { name: "Bakrie Autoparts", image: bakrie, category: "Component Partner" },
  { name: "IGC", image: igc, category: "Group & Affiliate" },
];

function PartnerCard({ partner }: { partner: Partner }) {
  const { t } = useLanguage();
  return (
       <div className="partner-logo-card" title={partner.name}>
      <div className="partner-logo-image-wrap">
         <img src={partner.image} alt={`${partner.name} ${t("partnerLogoAlt")}`} className="partner-logo-image" />
      </div>
      <p className="partner-logo-name">{partner.name}</p>
    </div>
  );
}

function PartnerTrack({ items }: { items: Partner[] }) {
  const repeatedItems = [...items, ...items];
  return (
    <div className="partners-marquee">
      <div className="partners-track">
        {repeatedItems.map((partner, index) => (
          <PartnerCard key={`${partner.name}-${index}`} partner={partner} />
        ))}
      </div>
    </div>
  );
}

export function PartnersCustomersSection() {
  const { t } = useLanguage();
  return (
    <section id="partners" className="partners-section border-y border-line bg-canvas py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <div className="text-center" data-aos="fade-up">
          <p className="mx-auto flex w-fit rounded-lg bg-brand px-3 py-1.5 text-center text-sm font-bold uppercase tracking-[.18em] text-white">{t("partners")}</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t("strongerTogether")}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-muted sm:text-base">
            {t("partnersDescription")}
          </p>
        </div>

        <div className="mt-9 flex flex-wrap items-start justify-center gap-8 text-center sm:gap-14">
          <div>
            <p className="text-2xl font-bold text-ink sm:text-3xl">13+</p>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-[.14em] text-muted">{t("partnersCustomers")}</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-ink sm:text-3xl">4</p>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-[.14em] text-muted">{t("partnershipCategories")}</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-ink sm:text-3xl">OEM &amp; REM</p>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-[.14em] text-muted">{t("marketCoverage")}</p>
          </div>
        </div>

        <div className="mt-12 overflow-hidden">
          <PartnerTrack items={partners} />
        </div>
      </div>
    </section>
  );
}
