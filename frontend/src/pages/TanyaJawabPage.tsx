import React from "react";
import { ChevronDown, ChevronUp, Mail, Phone } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { type TranslationKey, useLanguage } from "@/lib/i18n";
import { SiteNavbar } from "@/components/SiteNavbar";

type Question = { question: TranslationKey; answer: TranslationKey };

const groupKeys: { title: TranslationKey; questions: Question[] }[] = [
  {
    title: "accessGroup",
    questions: [
      { question: "qLink", answer: "aLink" },
      { question: "qQr", answer: "aQr" },
      { question: "qDraft", answer: "aDraft" },
      { question: "qBatch", answer: "aBatch" },
    ],
  },
  {
    title: "securityGroup",
    questions: [
      { question: "qEdit", answer: "aEdit" },
      { question: "qExpired", answer: "aExpired" },
      { question: "qPrivacy", answer: "aPrivacy" },
      { question: "qMistake", answer: "aMistake" },
    ],
  },
  {
    title: "technicalGroup",
    questions: [
      { question: "qScan", answer: "aScan" },
      { question: "qPage", answer: "aPage" },
      { question: "qContact", answer: "aContact" },
    ],
  },
];

function QuestionGroup({ titleKey, questions }: { titleKey: TranslationKey; questions: Question[] }) {
  const { t } = useLanguage();
  const [openQuestion, setOpenQuestion] = React.useState<number | null>(null);

  return (
    <section className="last:mb-0" data-aos="fade-up">
      <h2 className="mb-4 text-xl font-semibold tracking-tight text-ink">{t(titleKey)}</h2>
      <div className="divide-y divide-line rounded-xl border border-line bg-white">
        {questions.map((item, index) => {
          const isOpen = openQuestion === index;
            return <div key={item.question}>
              <button className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left text-sm font-semibold transition hover:text-brand" onClick={() => setOpenQuestion(isOpen ? null : index)} aria-expanded={isOpen}>
               <span>{t(item.question)}</span>
              {isOpen ? <ChevronUp size={18} className="shrink-0" /> : <ChevronDown size={18} className="shrink-0" />}
            </button>
             {isOpen && <p className="px-5 pb-5 text-sm leading-7 text-muted">{t(item.answer)}</p>}
          </div>;
        })}
      </div>
    </section>
  );
}

export function TanyaJawabPage() {
  const { t } = useLanguage();
  return <div className="min-h-screen bg-canvas text-ink">
    <SiteNavbar activePage="faq" homeHref="/" />

    <main>
       <section className="mx-auto max-w-[1280px] px-5 py-16 lg:px-8 lg:py-20">
         <div className="mx-auto max-w-3xl text-center" data-aos="fade-up">
           <p className="mx-auto flex w-fit rounded-lg bg-brand px-3 py-1.5 text-center text-sm font-bold uppercase tracking-[.18em] text-white">{t("faq")}</p>
           <h1 className="editorial-title mt-3 text-[clamp(2.25rem,5vw,4rem)] text-ink">{t("helpHeading")}</h1>
           <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">{t("helpDescription")}</p>
         </div>
         <div className="mt-10 grid items-start grid-cols-1 gap-8 md:grid-cols-2 lg:gap-8">
           <QuestionGroup titleKey={groupKeys[0].title} questions={groupKeys[0].questions} />
           <QuestionGroup titleKey={groupKeys[1].title} questions={groupKeys[1].questions} />
           <div className="md:col-span-2">
             <QuestionGroup titleKey={groupKeys[2].title} questions={groupKeys[2].questions} />
           </div>
         </div>
       </section>
         <section className="faq-contact-section border-y border-line bg-canvas"><div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-5 py-14 lg:flex-row lg:items-center lg:justify-between lg:px-8"><div><h2 className="text-2xl font-bold tracking-tight">{t("stillQuestions")}</h2><p className="mt-2 text-sm leading-7 text-muted">{t("stillQuestionsDescription")}</p></div><div className="flex flex-col gap-3 text-sm text-muted sm:flex-row"><span className="inline-flex items-center gap-2"><Mail size={16} className="text-brand" /> {t("faqContactEmail")}</span><span className="inline-flex items-center gap-2"><Phone size={16} className="text-brand" /> {t("faqContactPhone")}</span></div></div></section>
    </main>

    <SiteFooter />
  </div>;
}
