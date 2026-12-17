import { LuArrowRight } from "react-icons/lu";
import { materials } from "../data/siteContent.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { Link } from "../lib/router.jsx";
import { SectionHeading } from "./SectionHeading.jsx";

// What AALKC buys, set as an assay register: each family under its chemical
// symbol, an alloy's principal elements, or — where several families share
// one element, as the steels share Fe — the grade code that sets it apart.
// Every tile opens the guide to that material.
export function MaterialsAssay() {
  const { t } = useLanguage();
  return (
    <section className="assay content-section surface-mist" aria-labelledby="assay-title">
      <div className="container">
        <SectionHeading
          id="assay-title"
          eyebrow="What we buy"
          title="Ferrous and non-ferrous, graded at source"
          copy="Eight material families form the core of what AALKC purchases. Every load is inspected and weighed before its grade and value are confirmed."
          variant="stacked"
          action={
            <Link className="inline-action" to="/materials">
              {t("View the full material catalogue")} <LuArrowRight className="directional-icon" />
            </Link>
          }
        />
        <ul className="assay-grid">
          {materials.map(({ id, symbol, code, atomicNumber, name, category, details }) => (
            <li key={id}>
              <Link className="assay-tile" to={`/materials/${id}`} data-alloy={atomicNumber ? undefined : ""} data-code={code ? "" : undefined}>
                <span className="assay-meta">
                  <span dir="ltr">{atomicNumber ?? t("Alloy")}</span>
                  <span>{t(category)}</span>
                </span>
                <span className="assay-symbol" dir="ltr" aria-hidden="true">{code ?? symbol}</span>
                <span className="assay-name">
                  <strong>{t(name)}</strong>
                  <small>{t(details[0])}</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
