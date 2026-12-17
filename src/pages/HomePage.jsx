import { Hero } from "../components/Hero.jsx";
import { IntentPaths } from "../components/Pathways.jsx";
import { MaterialsAssay } from "../components/MaterialsAssay.jsx";
import { Capabilities } from "../components/Services.jsx";
import { ProcessSection } from "../components/ProcessSection.jsx";
import { IndustriesPreview } from "../components/IndustriesPreview.jsx";
import { CtaBand } from "../components/CtaBand.jsx";
import { TrackRecord } from "../components/TrackRecord.jsx";
import { services } from "../data/siteContent.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

// The homepage is kept to eight sections, each with its own shape, so it
// reads as a sequence rather than one layout repeated: the ink hero, the
// three ways to work with AALKC (split heading), the organisations it has
// worked with (a centred, quiet logo row), what it does (list beside a
// photograph), what it buys (a register under a catalogue header), the
// sectors it serves (ink, heading held beside the list), how a load moves
// (a centred, numbered track) and the close. The registration facts live in
// the hero ledger and on the About page; the yard gallery and the insights
// shelf live on their own pages.
export function HomePage() {
  const { language } = useLanguage();
  return (
    <>
      {/* Remounted per language: the reveal splits the statement's text into
          letters, so a language switch gets a fresh, untouched statement. */}
      <Hero key={language} />
      <IntentPaths />
      <TrackRecord surface="surface-mist" headingAlign="center" />
      <Capabilities services={services} />
      <MaterialsAssay />
      <IndustriesPreview />
      <ProcessSection surface="surface-white" headingAlign="center" eyebrow="How it works" title="From enquiry to settlement in four steps" copy="A documented process keeps every load transparent, from the first enquiry to the final payment." />
      <CtaBand />
    </>
  );
}
