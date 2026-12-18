// Keeps hyphenated compounds ("Al-Kalima", "scrap-metal") on one line in
// display titles, so a wide capital title never breaks after the hyphen
// ("AL- / KALIMA"). Plain strings only; anything else passes through.
export function keepHyphenated(text) {
  if (typeof text !== "string" || !text.includes("-")) return text;
  return text.split(/(\S+-\S+)/).map((part, index) => (
    index % 2 ? <span key={index} className="nowrap">{part}</span> : part
  ));
}
