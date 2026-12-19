# AALKC photography sources

## AALKC's own photographs — `public/assets/yard/`

Supplied by AALKC (October 2026) from the company's own photograph library ("WEBSITE IMAGES"): its yard, fleet, equipment and handled material. Used throughout the site — the homepage hero, page heroes, services, material families, sector guides and "The yard" gallery — with captions and alt text that describe only what is visible. Resized to at most 1920 px and re-encoded as WebP; no other alterations. The table of where each is used is `src/data/photos.js`.

- `aalkc-yard-entrance-day.webp` — the AALKC yard entrance by day: gate, weighbridge and company sign (homepage hero). Supplied by AALKC, December 2026.
- `aalkc-yard-entrance-night.webp` — the AALKC yard entrance at night, company sign on the gate wall (homepage hero, Contact).
- `aalkc-yard-entrance-floodlit.webp` — the daylight entrance photo above, regraded to night (dark sky, floodlit sign and weighbridge) with the new AALKC signboard design (3:1 print artwork, December 2026) set onto the sign plate, and cropped to the sign (upscaled 1.7x), for the homepage hero. Derived from the AALKC-supplied photo, December 2026.
- `cable-reel-loading`, `cable-reel-trucks`, `crane-cable-reels`, `flatbed-cable-loops`, `cable-drums-grapple` — cable reels and cable handling and transport.
- `cast-metal-components`, `structural-scrap-yard`, `ferrous-scrap-yard`, `grapple-steel-piles`, `steel-channels-pipes`, `steel-plates`, `steel-beams-containers`, `galvanized-cable-trays` — ferrous and structural material.
- `used-transformers`, `transformers-safety-gates`, `switchgear-dismantling`, `generator-stator`, `stator-interior` — electrical equipment recovery and dismantling.
- `sorted-copper-container` — sorted copper scrap in a shipping container.
- `yard-weighbridge`, `scrap-trailer`, `truck-grapple-loading` — the weighbridge, haulage and loading.

## Licensed photographs

- `yard/foundry-pour.webp` — Yasin Hemmati, Unsplash (file `yasin-hemmati-zHK__gTTTds-unsplash.jpg`, photo ID zHK__gTTTds), used under the Unsplash License. Supplied by AALKC with its photographs; shows a foundry, not an AALKC facility. Used on the "Buy from AALKC" page, which addresses mills and foundries.

The photographs below are used as licensed, representative industrial imagery. They do not depict AALKC facilities unless explicitly stated.

- `service-industrial-dismantling.webp` — Yasin Hemmati, [Unsplash](https://unsplash.com/photos/lp6CBQSr1Ek), used under the Unsplash License. Also used as the homepage hero image.
- `service-heavy-logistics.webp` — Tahir mq, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Jeddah_Islamic_Port_1.jpg), used under CC BY-SA 4.0. Jeddah Islamic Port, Jeddah, Saudi Arabia, photographed 2019. Cropped/resized from the original; no other alterations. Used on the Heavy Logistics service. It shows a Saudi port, not AALKC's Dammam operation, and should be replaced with a photograph of AALKC's own fleet or yard when one is available. (The only openly licensed photo of King Abdulaziz Port, Dammam found on Wikimedia Commons is 314×200 px — too small for the 800 px+ this card needs.)
- `service-container-handling.webp` — Willians Huerta, [Pexels](https://www.pexels.com/photo/36397860/), used under the Pexels License.
- `service-metal-sorting.webp` — Willians Huerta, [Pexels](https://www.pexels.com/photo/36397854/), used under the Pexels License.
- `service-global-trade.webp` — Willians Huerta, [Pexels](https://www.pexels.com/photo/36397819/), used under the Pexels License.
- `service-scrap-metal.webp` — source and license undocumented. Aluminium's card now uses a licensed frame (see Material close-ups); no longer used on the material cards. A reverse-image and photographer-portfolio search did not surface an exact match on Pexels, Unsplash, or Wikimedia Commons; the image shows no signs of AI generation and no geographic markers that would make it inappropriate, but its license could not be positively confirmed. Recommend AALKC confirm the original purchase/download record, or commission a replacement, before this file is relied on for commercial use at scale.
- `service-construction-materials.webp` — source and license undocumented. No longer used on the material cards for rebar and stainless steel (replaced December 2026 by licensed frames, see Material close-ups); check any remaining use. Same status and recommendation as above.

## Responsive variants

`npm run build` (and `npm run dev`) generate AVIF and WebP copies of every photo above at several widths into `public/assets/img/` (see `scripts/build-images.mjs`). They are derived from these files under the same licences; only the source files are kept in the repository.

## Video (`public/assets/video/`)

Made by AALKC with ChatGPT from the AALKC logo and supplied in December 2026 as three kits (AALKC-Hero-Kit, AALKC-Industrial-Hero-Kit, AALKC-Kit / Eastern Province) and re-encoded for the web (H.264, faststart, silent loops). Posters are frames from the same files.

- `aalkc-operations-*` — Industrial Hero kit, trimmed to 0–12.6 s (before its logo reveal). Homepage hero and Services hero. Built from Pexels stock footage (Pexels licence, https://www.pexels.com/license/), cropped, retimed and graded; the kit's `Footage.txt` lists every clip. Illustrative: it does not show an AALKC site, vehicle or employee.
- `aalkc-mark-*` — Hero kit: rendered 3D AALKC mark. Cover of the brand film on the About page.
- `aalkc-process-steps-1280` — brand film, 29–47.6 s (the four steps, English and Arabic captions), silent loop. Process page.
- `aalkc-brand-film-*` — Eastern Province kit, bilingual brand film with sound (from `AALKC-Brand-Web.mp4`). About page, plays on request.

The full-length and presentation masters (`AALKC-Cinematic`, `AALKC-Eastern-Province`, `AALKC-Every-Tonne`, `AALKC-Brand-Film`, the bilingual hero preview) are not used on the site and stay in Dropbox.

## Material close-ups (`public/assets/materials/`)

Frames taken in December 2026 from the AALKC video kits, cropped to remove the burned-in captions. They come from the kits' 3D material renders and Pexels stock clips (see the kit footage index), so they carry the same licences as the films. Illustrative material, not AALKC stock.

- `aluminium-profiles.webp` — Eastern Province web cut, 34 s. Aluminium card.
- `stainless-tubes.webp` — Every Tonne web cut, 38 s. Stainless steel card.
- `rebar-mesh.webp` — Every Tonne web cut, 40.5 s. Rebar card.
- `brass-bar-stock.webp` — AALKC-Web cut, 13.2 s (copper bar stock), caption removed and colour graded to brass. Brass card.

## Page films (`public/assets/video/pages/`)

Short loops cut from `AALKC-Cinematic.mp4` (AALKC-Kit, made by AALKC with ChatGPT), cropped out of the letterbox, played forward then back, with a dark veil on the text side. One per page hero (see `pageFilms` in `src/data/videos.js`); the brass loop is the copper shot graded to brass.
