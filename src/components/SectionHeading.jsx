import { useLanguage } from "../context/LanguageContext.jsx";
import { keepHyphenated } from "../lib/keepHyphenated.jsx";

// The section opening: a quiet kicker, the title and the supporting copy.
// Sections are not a sequence, so they are not numbered. Three arrangements
// keep a long page from repeating one shape:
//   · split   — copy answers from the right of the measure (the default);
//   · stacked — copy sits under the title, with an optional action set
//               against the right edge, like a catalogue header;
//   · center  — a symmetric opening, used sparingly (also align="center").
export function SectionHeading({ eyebrow, title, copy, align = "left", variant = "split", action, compact = false, id }) {
  const { t } = useLanguage();
  const shape = align === "center" ? "center" : variant;
  return (
    <header className={`section-heading is-${align} is-${shape}${compact ? " is-compact" : ""}`}>
      {eyebrow && <span>{t(eyebrow)}</span>}
      <h2 id={id}>{keepHyphenated(t(title))}</h2>
      {copy && <p>{t(copy)}</p>}
      {action && <div className="section-heading-action">{action}</div>}
    </header>
  );
}
