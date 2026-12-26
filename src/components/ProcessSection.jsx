import { LuArrowRight } from "react-icons/lu";
import { processSteps } from "../data/siteContent.jsx";
import { Link } from "../lib/router.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { SectionHeading } from "./SectionHeading.jsx";

// The chain of custody from enquiry to settlement, drawn along a scale rule:
// each step is a station on the rule, and the last — settlement — is the
// one filled in navy. This is a true sequence, so it is the one place the
// site numbers its items.
export function ProcessSection({
  eyebrow = "Our process",
  title = "A clear route from requirement to completion",
  copy,
  surface = "surface-mist",
  more = true,
  headingAlign = "left",
  steps = processSteps,
}) {
  const { t } = useLanguage();
  return (
    <section className={`method content-section ${surface}`} aria-labelledby="method-title">
      <div className="container">
        <SectionHeading id="method-title" eyebrow={eyebrow} title={title} copy={copy} align={headingAlign} />
        <div className="method-track">
          <span className="scale-rule" aria-hidden="true" />
          <ol className="process-grid">
            {steps.map((step, index) => (
              <li key={index}>
                <span className="method-station" aria-hidden="true" />
                <strong>{t("Step")} {String(index + 1).padStart(2, "0")}</strong>
                <h3>{t(step.title)}</h3>
                <p>{t(step.copy)}</p>
              </li>
            ))}
          </ol>
        </div>
        {more && (
          <Link className="inline-action method-more" to="/process">
            {t("See every stage in detail")} <LuArrowRight className="directional-icon" />
          </Link>
        )}
      </div>
    </section>
  );
}
