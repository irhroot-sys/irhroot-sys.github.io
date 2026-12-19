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
