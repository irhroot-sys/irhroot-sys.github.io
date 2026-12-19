// Films from the AALKC video kits (December 2026), re-encoded for the web:
// H.264, faststart, no audio track on the loops. The footage is stock and
// rendered material that illustrates the work; it does not show AALKC's own
// yard, vehicles or staff (see public/assets/PHOTO-CREDITS.md).
const V = "/assets/video/";

// Industrial Hero kit, trimmed before its closing logo reveal (0–12.6 s),
// because the signboard already carries the mark.
export const operationsFilm = [
  { media: "(max-width: 760px) and (orientation: portrait)", src: `${V}aalkc-operations-720x1280.mp4`, poster: `${V}aalkc-operations-720x1280.webp` },
  { src: `${V}aalkc-operations-1600.mp4`, poster: `${V}aalkc-operations-1600.webp` },
];

// Hero kit: the metallic AALKC mark, 12 s loop.
export const markFilm = [
  { src: `${V}aalkc-mark-1280.mp4`, poster: `${V}aalkc-mark-1280.webp` },
];

// Brand film, 29–47.6 s: the four steps with English and Arabic captions,
// silent 18.6 s loop.
export const processStepsFilm = [
  { src: `${V}aalkc-process-steps-1280.mp4`, poster: `${V}aalkc-process-steps-1280.webp` },
];

// Eastern Province kit, bilingual brand film with sound, 67 s.
export const brandFilm = { src: `${V}aalkc-brand-film-1280.mp4`, poster: `${V}aalkc-brand-film-1280.webp` };

// Page heroes: a short loop from the AALKC Cinematic film for each page,
// cropped out of its letterbox, played forward then back so it loops without
// a jump, with a dark veil on the text side. Keyed by route (no /ar prefix).
const P = `${V}pages/`;
const film = (name) => [{ src: `${P}${name}.mp4`, poster: `${P}${name}.webp` }];
export const pageFilms = {
  "/about": film("handshake"),
  "/sell": film("grapple"),
  "/buy": film("rebar"),
  "/auctions-and-tenders": film("excavator"),
  "/services/container-service": film("containers-aerial"),
  "/services/industrial-demolition": film("dismantling"),
  "/services/scrap-purchasing": film("grapple"),
  "/services/heavy-logistics": film("truck-road"),
  "/services/metal-sorting": film("metal-sorting"),
  "/services/global-export": film("global-export"),
  "/industries": film("excavator"),
  "/industries/construction": film("rebar"),
  "/industries/manufacturing": film("dismantling"),
  "/industries/industrial-plants": film("excavator"),
  "/industries/electrical": film("copper"),
  "/industries/commercial": film("grapple"),
  "/process": film("weighing-grade"),
  "/sustainability": film("cast-iron"),
  "/materials": film("heavy-melt-steel"),
  "/materials/copper": film("copper"),
  "/materials/brass": film("brass"),
  "/materials/aluminum": film("aluminum"),
  "/materials/stainless-steel": film("stainless-steel"),
  "/materials/heavy-melt-steel": film("heavy-melt-steel"),
  "/materials/rebar": film("rebar"),
  "/materials/cast-iron": film("cast-iron"),
  "/materials/plate-structural": film("plate-structural"),
  "/insights": film("heavy-logistics"),
};

// The official AALKC brand film (1080p, 82 s, with its own titles and score):
// the homepage hero. It plays muted until the visitor turns the sound on.
export const officialFilm = [
  { media: "(max-width: 900px)", src: `${V}aalkc-official-film-720.mp4`, poster: `${V}aalkc-official-film-720.webp` },
  { src: `${V}aalkc-official-film-1080.mp4`, poster: `${V}aalkc-official-film-1080.webp` },
];
