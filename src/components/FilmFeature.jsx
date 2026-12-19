import { useRef, useState } from "react";
import { LuPlay } from "react-icons/lu";
import { useLanguage } from "../context/LanguageContext.jsx";
import { brandFilm, markFilm } from "../data/videos.js";
import { LoopVideo } from "./LoopVideo.jsx";
import { SectionHeading } from "./SectionHeading.jsx";

// The brand film: the metallic mark loops silently as the cover, and the
// bilingual film with its score plays in place, with controls, only when the
// visitor asks for it.
export function FilmFeature() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const filmRef = useRef(null);
  return (
    <section className="film-feature content-section" aria-labelledby="film-title">
      <div className="container">
        <SectionHeading id="film-title" eyebrow="The brand film" title="Integrity, weighed in every tonne" copy="Sixty-seven seconds on how AALKC works, from the first enquiry to settlement, in English and Arabic. Sound on." />
        <div className="film-stage" data-motion="reveal">
          {open ? (
            <video ref={filmRef} className="film-player" src={brandFilm.src} poster={brandFilm.poster} controls autoPlay playsInline preload="auto" aria-label={t("AALKC brand film")} />
          ) : (
            <>
              <LoopVideo sources={markFilm} className="film-cover" />
              <button type="button" className="film-play" onClick={() => setOpen(true)}>
                <span className="film-play-icon" aria-hidden="true"><LuPlay /></span>
                <span>{t("Play the film")}</span>
                <span className="film-play-time">1:07</span>
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
