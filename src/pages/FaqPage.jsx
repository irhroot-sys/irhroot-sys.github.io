import { PageHero } from "../components/PageHero.jsx";
import { SectionHeading } from "../components/SectionHeading.jsx";
import { CtaBand } from "../components/CtaBand.jsx";
import { FaqBlock } from "../components/LongForm.jsx";
import { frequentlyAskedQuestions } from "../data/siteContent.jsx";
import { buyerQuestions } from "../data/pathways.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import { photos } from "../data/photos.js";

export function FaqPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        eyebrow="Knowledge base"
        title="Frequently asked questions."
        copy={{ en: "Answers for suppliers on accepted materials, collection, grading and payment, and for buyers on supply and quality.", ar: "إجابات للمورّدين عن المواد المقبولة والجمع والتصنيف والدفع، وللمشترين عن التوريد والجودة." }}
        image={photos.flatbedCable.src}
        alt={photos.flatbedCable.alt}
        focus={photos.flatbedCable.focus}
        trail="FAQ"
      />
      <section className="content-section container faq-section">
        <SectionHeading eyebrow="AALKC guidance" title="What industrial suppliers ask us" copy="If your question is not covered here, send the material and site details to our Dammam team." />
        <div className="faq-column">
          <div className="faq-list">
            {frequentlyAskedQuestions.map(({ question, answer }, index) => (
              <details key={question} open={index === 0}>
                <summary><span>{t(question)}</span></summary>
                <p>{t(answer)}</p>
              </details>
            ))}
          </div>
          <FaqBlock id="buyers" title={{ en: "What buyers ask us", ar: "ما يسألنا عنه المشترون" }} items={buyerQuestions} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
