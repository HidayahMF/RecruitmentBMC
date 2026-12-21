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
  return (
    <div className="partner-logo-card" title={partner.name}>
      <div className="partner-logo-image-wrap">
        <img src={partner.image} alt={`${partner.name} logo`} className="partner-logo-image" />
      </div>
      <p className="partner-logo-name">{partner.name}</p>
    </div>
  );
}

function PartnerTrack({ items, reverse = false }: { items: Partner[]; reverse?: boolean }) {
  const repeatedItems = [...items, ...items];
  return (
    <div className={`partners-marquee ${reverse ? "partners-marquee-reverse" : ""}`}>
      <div className="partners-track">
        {repeatedItems.map((partner, index) => (
          <PartnerCard key={`${partner.name}-${index}`} partner={partner} />
        ))}
      </div>
    </div>
  );
}

export function PartnersCustomersSection() {
  return (
    <section id="partners" className="partners-section border-y border-line bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[.28em] text-brand">Strategic partnerships</p>
          <h2 className="mt-3 text-3xl font-bold uppercase tracking-tight text-brand sm:text-4xl">
            Our Partners &amp; Customers
          </h2>
          <div className="mx-auto mt-4 h-0.5 w-10 bg-amber-500" />
        </div>

        <div className="mt-9 flex flex-wrap items-start justify-center gap-8 text-center sm:gap-14">
          <div>
            <p className="text-2xl font-bold text-brand sm:text-3xl">13+</p>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-[.14em] text-muted">Mitra &amp; pelanggan</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-brand sm:text-3xl">4</p>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-[.14em] text-muted">Kategori kerja sama</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-brand sm:text-3xl">OEM &amp; REM</p>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-[.14em] text-muted">Cakupan pasar</p>
          </div>
        </div>

        <div className="mt-12 overflow-hidden">
          <PartnerTrack items={partners} />
          <PartnerTrack items={[...partners].reverse()} reverse />
        </div>
      </div>
    </section>
  );
}
