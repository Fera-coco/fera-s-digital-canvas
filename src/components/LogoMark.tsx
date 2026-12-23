/*
  The Fera's Studio mark: the "Interlock". A pink italic S runs over the F's stem and
  under its top arm. Pure shapes (no font needed), so it renders the same everywhere.
  bg = the colour behind the mark (used for the thin cut lines where the letters cross).
*/
const F_SHAPES = `<rect x="66" y="28" width="20" height="142" rx="1"/><rect x="66" y="28" width="86" height="15" rx="1"/><path d="M140 28h12v34c-3-12-7-19-12-21z"/><rect x="66" y="92" width="58" height="13" rx="1"/><path d="M114 80h10v38h-10c2-6 2-12 0-19z"/><rect x="52" y="160" width="50" height="10" rx="2"/><rect x="52" y="28" width="34" height="8" rx="2"/>`;
const S_PATH = "M74.4 177.6Q69.5 177.6 64 176.5Q58.4 175.5 53.6 173.6Q48.8 171.8 45.9 169.3Q45.1 168.4 44.8 167.6Q44.5 166.7 44.9 164.9L49.8 137.3Q50.3 134.1 52.6 134.1Q54.7 134.1 54.7 137.6L54.9 144.5Q55.3 159.3 60 165.8Q64.8 172.3 75.5 172.3Q85.4 172.3 91.9 165.2Q98.4 158 98.4 146.1Q98.4 138.3 94.2 129.9Q89.9 121.4 82.4 113Q73.4 103 69.1 94.7Q64.8 86.4 64.8 77.3Q64.8 70 68.3 63.3Q71.8 56.5 78.9 52Q86.1 47.5 97.2 47.5Q112.5 47.5 120.6 54.4Q123 56.3 122.3 60.2L117.4 85.9Q116.9 88.5 114.9 88.5Q113 88.5 112.6 85.5L112.5 81.8Q111.8 67.6 108.5 60.1Q105.2 52.6 95.6 52.6Q88.5 52.6 84.3 55.8Q80.1 59 78.1 63.6Q76.2 68.3 76.2 72.9Q76.2 78 77.6 82.6Q79 87.3 82.5 92.5Q85.9 97.7 91.9 105.1Q100.3 115.1 105.1 124.3Q109.8 133.4 109.8 142Q109.8 152.4 105.2 160.4Q100.5 168.4 92.6 173Q84.7 177.6 74.4 177.6Z";

let n = 0;

export const interlockSvg = ({ bg = "#FFFFFF", f = "#141414", s = "#F25CA2", cut = 9 }: { bg?: string; f?: string; s?: string; cut?: number } = {}) => {
  const id = `fs-arm-${++n}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="22 10 160 180"><defs><clipPath id="${id}"><rect x="87" y="0" width="120" height="46"/></clipPath></defs><g fill="${f}">${F_SHAPES}</g><path d="${S_PATH}" fill="${s}" stroke="${bg}" stroke-width="${cut}" paint-order="stroke" stroke-linejoin="round"/><g clip-path="url(#${id})" fill="${f}" stroke="${bg}" stroke-width="${cut}" paint-order="stroke" stroke-linejoin="round">${F_SHAPES}</g></svg>`;
};

const LogoMark = ({ className, bg, f, s }: { className?: string; bg?: string; f?: string; s?: string }) => (
  <span aria-hidden className={className} style={{ display: "inline-block", lineHeight: 0 }} dangerouslySetInnerHTML={{ __html: interlockSvg({ bg, f, s }) }} />
);

export default LogoMark;
