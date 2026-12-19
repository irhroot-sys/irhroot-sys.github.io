import { LuArrowRight } from "react-icons/lu";
import { insightMeta } from "../data/knowledge/index.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import { Link } from "../lib/router.jsx";
import { SectionHeading } from "./SectionHeading.jsx";

// The homepage shelf of scrap guides: the newest first, each a numbered
// plate with its category and title, and a link to the full reading room.
export function KnowledgeRail({ limit = 6 }) {
  const { t } = useLanguage();
  const guides = [...insightMeta]
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished))
    .slice(0, limit);
  return (
    <section className="knowledge-rail content-section" aria-labelledby="knowledge-title">
      <div className="container">
        <SectionHeading
          id="knowledge-title"
          variant="stacked"
          eyebrow="Scrap knowledge"
          title="Know your scrap before you sell it"
          copy="Cited guides on identifying metals, grades, pricing, preparation and safety — written for the people who sell and manage scrap."
          action={(
            <Link className="secondary-button knowledge-all" to="/insights">
              {t("All guides")} <LuArrowRight className="directional-icon" aria-hidden="true" />
            </Link>
          )}
        />
        <ol className="knowledge-list">
          {guides.map(({ slug, category, title }, index) => (
            <li key={slug} data-motion="reveal">
              <Link to={`/insights/${slug}`} className="knowledge-card">
                <span className="knowledge-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <span className="knowledge-category">{t(category)}</span>
                <h3 className="knowledge-title">{t(title)}</h3>
                <span className="knowledge-more">
                  {t("Read the guide")} <LuArrowRight className="directional-icon" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
