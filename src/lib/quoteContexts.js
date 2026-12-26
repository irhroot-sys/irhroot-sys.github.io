import { materials } from "../data/siteContent.jsx";
import { MIXED_MATERIAL } from "../components/QuoteDetailsFields.jsx";

// The quote request for one material, wherever it is opened from.
export function materialQuote({ id, name }) {
  return {
    kind: "material",
    contextId: id,
    service: name,
    title: "Request a spot quote",
    prompt: "Share the estimated quantity, condition, site location, and collection requirements.",
  };
}

// Articles about a load that is several metals at once open the form on the
// mixed-metals choice; the others leave the material to the visitor.
const ARTICLE_MATERIAL = {
  "/insights/electrical-equipment-and-transformer-scrap": MIXED_MATERIAL,
};

// What a general "Request a quote" button already knows from the page it is
// on, so the header, the phone bar and the closing band never open an empty
// form on a page about copper.
export function pageQuote(route) {
  const material = materials.find(({ id }) => route === `/materials/${id}`);
  if (material) return materialQuote(material);
  if (ARTICLE_MATERIAL[route]) return { defaultMaterial: ARTICLE_MATERIAL[route] };
  return {};
}

// In copy, a link to this address opens the quote form in place. Without
// JavaScript it is still a working link to the form on the Contact page.
export const QUOTE_LINK = "/contact#quote";
