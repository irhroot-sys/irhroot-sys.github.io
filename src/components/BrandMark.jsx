import { useId } from "react";

// AALKC's refined brand mark (December 2026 logo system). Path data is
// copied verbatim from the approved artwork: the navy A (both strokes and
// their inner lines), the steel skyline, the rule with arrowheads and the
// AALKC wordmark. Inlined as JSX so the header can stage it into view and
// every surface can switch tone without another file.
const NAVY_A = "M0.6,804.8 C21,794.8 40.1,785.9 56.6,770.4 C74.4,756.3 88.5,739.5 100.4,720 L387.6,109 409.5,93 567.9,93 368.5,517.2 520,517.2 489.5,582 338.1,582 233.4,804.8 Z M745.3,314 838,227.9 1082.9,749 C1086.5,756.9 1090.4,764.8 1096.2,771.1 L1109.3,785.2 C1115.9,792.5 1120.5,796.7 1128.8,800.6 L1137.4,804.8 L976,804.8 Z M398.3,150 L407.3,150 L148.8,700 L139.8,700 Z M856,330 L1046.3,735 L1037.3,735 L847,330 Z";
const SKYLINE = "M253.6 806.1 C326.6 744.4 426.9 674.5 558 576 L558 354 L571 354 L571 241 L582 241 L582 169 C582 165.4 584.9 162.5 588.5 162.5 C592.1 162.5 595 165.4 595 169 L595 241 L605.5 241 L605.5 354 L617 354 L617 630 L633.3 630 L633.3 317 C633.3 313.2 636.3 310.2 640.1 310.2 C643.9 310.2 646.9 313.2 646.9 317 L646.9 514 L661 514 L661 191 L672.2 191 L672.2 95.5 L686 95.5 L686 8 C686 4.9 688.6 2.3 691.7 2.3 C694.8 2.3 697.4 4.9 697.4 8 L697.4 95.5 L709.5 95.5 L709.5 191 L722 191 L722 741 L740.6 741 L740.6 555 L824 555 L824 691 L885.4 691 L885.4 805 L558 805 L558 658 L542 667 L542 805 L506.6 805 L506.6 687 L489.8 696 L489.8 805 L447.4 805 L447.4 720.5 C419.7 737.1 365.6 781 365.6 781 C365.6 781 341.6 798.3 334 805 Z M577.5 437 L577.5 719 L590.5 719 L590.5 437 Z M430.9 805 L417 805 L363.5 802.8 C385.8 785.1 408 768 430.7 752.2 Z M688.5 205 L688.5 600 L694.5 600 L694.5 205 Z";
const RULE = "M206,830 H946 V836 H206 Z M194,833 L206,826 V840 Z M958,833 L946,826 V840 Z";
const WORDMARK = "M 677.6,862.2 L 678,863.5 L 706.8,863.5 L 707.2,862.2 L 708.2,862.8 L 708.2,893 L 726.9,881.4 L 757.2,862.3 L 801,862.3 L 801.2,863 L 793.4,867.9 L 777.6,877.9 L 747.2,897.1 L 767.5,912.3 L 813.3,946.2 L 831.4,959.5 L 957.7,959.6 L 957.7,986.7 L 822.5,986.5 L 821.4,987.1 L 768.8,946 L 743.6,926.9 L 725.1,913.1 L 716.5,907.2 L 708.2,902.9 L 708.2,941.8 L 675.7,941.8 L 675.7,862.5 Z M 677.6,862.2 M 957.7,986.7 L 957.7,987.8 L 823.1,987.8 L 821.4,987.1 L 822.5,986.5 Z M 957.7,986.7 M 954.4,938.4 L 952.9,940.8 L 947.7,940.8 L 850.6,940.8 L 849.6,941.6 C 840.8,941.1 832.6,938.9 825.2,934.2 C 818.4,929.7 814.1,922.7 814,914.6 L 813.9,890.6 C 813.8,876.5 824.3,867.9 837.9,864.3 C 842.3,863.2 846.5,862.3 851.4,862.3 L 941.7,862.3 C 942.1,862.6 942,864.1 941.6,864.5 L 932.7,872.8 L 924.9,880.3 L 857.3,880.3 C 852.8,880.3 847.4,883.6 847.4,887.5 L 847.4,914.8 C 847.4,919.9 852.5,922.9 858.6,922.9 L 938.7,922.9 Z M 954.4,938.4 M 849.6,941.6 L 850.6,940.8 L 947.7,940.8 L 952.9,940.8 L 954.4,938.4 L 957.6,941.7 L 947.1,942.1 L 850.7,942.1 Z M 849.6,941.6 M 707.2,862.2 L 706.8,863.5 L 678,863.5 L 677.6,862.2 Z M 707.2,862.2 M 421,903.2 L 421.2,904.7 L 468.1,904.8 C 468.3,904.8 469.7,904.4 469.6,904.2 L 468.4,901.9 L 448.1,876.2 L 442.5,876.2 Z M 406.5,922.4 L 400.3,930 L 353.3,987.8 L 317.2,987.7 L 355.8,939.4 L 363.3,930.4 L 380.9,908 L 417.3,862.3 L 473.3,862.3 L 535.8,941.6 L 524.4,941.8 L 498.6,941.8 L 483.4,922.4 Z M 406.5,922.4 M 469.6,904.2 C 469.7,904.4 468.3,904.8 468.1,904.8 L 421.2,904.7 L 421,903.2 L 449.3,903.5 L 452,904.1 L 466.8,904.1 Z M 469.6,904.2 M 261.8,903.1 L 261.5,904.8 L 311,904.7 L 310.6,903.5 L 308.7,900.6 L 290,876.4 L 283.6,876.3 L 274.7,887.2 Z M 339.1,941.8 L 324.4,922.4 L 247,922.4 L 231.4,941.8 L 194.4,941.8 L 195.6,940 L 258,862.3 L 314.2,862.3 L 316.2,863.7 L 332.1,884 L 361.1,922.5 L 345.4,941.7 Z M 339.1,941.8 M 310.6,903.5 L 311,904.7 L 261.5,904.8 L 261.8,903.1 Z M 310.6,903.5 M544.4 862.8H576.9V923.9000000000001H663V941.9000000000001H544.4Z";

export const SKYLINE_PATHS = [SKYLINE];

// Fills for each tone. "color" is the primary artwork on light grounds;
// "reverse" is the artwork for dark surfaces (white A, light steel city);
// "mono" is one colour (navy), for small sizes and print.
function fills(tone, id) {
  if (tone === "reverse") return { navy: "#FFFFFF", steel: `url(#${id}-sr)`, rule: "#A3A9AF" };
  if (tone === "mono") return { navy: "#0E335C", steel: "#0E335C", rule: "#0E335C" };
  return { navy: `url(#${id}-n)`, steel: `url(#${id}-s)`, rule: "#7D8389" };
}

function Gradients({ id }) {
  return (
    <defs>
      <linearGradient id={`${id}-n`} x1="0" y1="0" x2="0.35" y2="1">
        <stop offset="0" stopColor="#16436F" /><stop offset="0.55" stopColor="#0E335C" /><stop offset="1" stopColor="#0A2948" />
      </linearGradient>
      <linearGradient id={`${id}-s`} x1="0" y1="0" x2="0.6" y2="1">
        <stop offset="0" stopColor="#A3A9AF" /><stop offset="0.5" stopColor="#7D8389" /><stop offset="1" stopColor="#666C72" />
      </linearGradient>
      <linearGradient id={`${id}-sr`} x1="0" y1="0" x2="0.6" y2="1">
        <stop offset="0" stopColor="#E3E6E9" /><stop offset="1" stopColor="#A3A9AF" />
      </linearGradient>
    </defs>
  );
}

const useSvgId = (prefix) => `${prefix}${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;

// The symbol: the A and its skyline. `animate` stages it into view once on
// page load (the header uses it): the A rises from its foot, the skyline
// grows inside it, and a band of light crosses the finished mark. At rest,
// with reduced motion, or before it runs, it is the approved mark exactly.
export function BrandMark({ className = "", title, animate = false, tone = "color" }) {
  const id = useSvgId("bm");
  const f = fills(tone, id);
  const a11y = title ? { role: "img" } : { "aria-hidden": "true" };
  const url = (name) => `url(#${id}-${name})`;
  return (
    <svg className={`${className}${animate ? " is-animated" : ""}`} viewBox="0 0 1138 806" xmlns="http://www.w3.org/2000/svg" focusable="false" {...a11y}>
      {title ? <title>{title}</title> : null}
      <Gradients id={id} />
      {animate && (
        <defs>
          <clipPath id={`${id}-rise`}><rect className="mark-reveal mark-reveal-rise" width="1138" height="806" /></clipPath>
          <clipPath id={`${id}-city`}><rect className="mark-reveal mark-reveal-city" width="1138" height="806" /></clipPath>
          <clipPath id={`${id}-shape`}><path d={NAVY_A} /><path d={SKYLINE} /></clipPath>
          <linearGradient id={`${id}-light`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".7" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
      )}
      <path d={NAVY_A} fill={f.navy} fillRule="evenodd" clipPath={animate ? url("rise") : undefined} />
      <path d={SKYLINE} fill={f.steel} fillRule="evenodd" clipPath={animate ? url("city") : undefined} />
      {animate && (
        <g clipPath={url("shape")}>
          <rect className="mark-light" x="-280" y="0" width="280" height="806" fill={url("light")} />
        </g>
      )}
    </svg>
  );
}

// The primary stacked logo: symbol, rule and AALKC wordmark.
export function BrandLogo({ className = "", title, tone = "color" }) {
  const id = useSvgId("bl");
  const f = fills(tone, id);
  const a11y = title ? { role: "img" } : { "aria-hidden": "true" };
  return (
    <svg className={className} viewBox="0 0 1138 989" xmlns="http://www.w3.org/2000/svg" focusable="false" {...a11y}>
      {title ? <title>{title}</title> : null}
      <Gradients id={id} />
      <path className="logo-a" d={NAVY_A} fill={f.navy} fillRule="evenodd" />
      <path className="logo-city" d={SKYLINE} fill={f.steel} fillRule="evenodd" />
      <path className="logo-rule" d={RULE} fill={f.rule} />
      <path className="logo-word" d={WORDMARK} fill={f.navy} />
    </svg>
  );
}

// The AALKC wordmark alone, as drawn in the logo.
export function BrandWordmark({ className = "", title, tone = "color" }) {
  const id = useSvgId("bw");
  const f = fills(tone, id);
  const a11y = title ? { role: "img" } : { "aria-hidden": "true" };
  return (
    <svg className={className} viewBox="190 858 772 134" xmlns="http://www.w3.org/2000/svg" focusable="false" {...a11y}>
      {title ? <title>{title}</title> : null}
      <Gradients id={id} />
      <path d={WORDMARK} fill={f.navy} />
    </svg>
  );
}

// Plain SVG source of the stacked logo, for the favicon, structured data and
// share images built at release.
export const LOGO_SVG_SOURCE = { NAVY_A, SKYLINE, RULE, WORDMARK };
