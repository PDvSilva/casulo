/*! MIT License. Copyright (c) 2026 Elia Kuratli. Full text: components/casulo/LICENSE */
/** Small drawn flags for the countries of the phone field. Windows has no flag emoji, so these look the same everywhere.
    Each flag is a list of shapes on a 20 by 14 grid, simplified for a size of about 20 pixels. */
type Shape = readonly [path: string, fill: string];

const box = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}z`;
const disc = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
const star = (x: number, y: number, r: number, points = 5, inner = .4) => "M" + Array.from({ length: points * 2 }, (_, i) => {
  const turn = Math.PI * i / points - Math.PI / 2, reach = i % 2 ? r * inner : r;
  return `${(x + reach * Math.cos(turn)).toFixed(2)} ${(y + reach * Math.sin(turn)).toFixed(2)}`;
}).join("L") + "z";
const stripes = (across: boolean) => (colours: string, shares?: number[]): Shape[] => {
  const list = colours.split(" "), sizes = shares ?? list.map(() => 1), all = sizes.reduce((a, b) => a + b), full = across ? 14 : 20;
  let at = 0;
  return list.map((fill, i) => {
    const size = sizes[i] / all * full, path = across ? box(0, +at.toFixed(2), 20, +size.toFixed(2)) : box(+at.toFixed(2), 0, +size.toFixed(2), 14);
    at += size;
    return [path, "#" + fill];
  });
};
const rows = stripes(true), columns = stripes(false), plain = (fill: string): Shape[] => [[box(0, 0, 20, 14), "#" + fill]];
const nordic = (x: number, w: number, fill: string): Shape => [box(x, 0, w, 14) + box(0, 7 - w / 2, 20, w), "#" + fill];
// The British flag, whole or in the corner of another one.
const union = (k: number): Shape[] => {
  const p = (...n: number[]) => n.map(v => +(v * k).toFixed(2)).join(" ");
  return [
    [box(0, 0, 20 * k, 14 * k), "#012169"],
    [`M${p(0, 0)}L${p(2.700, 0)} ${p(20, 12.100)} ${p(20, 14)} ${p(17.300, 14)} ${p(0, 1.900)}zM${p(20, 0)}L${p(20, 1.900)} ${p(2.700, 14)} ${p(0, 14)} ${p(0, 12.100)} ${p(17.300, 0)}z`, "#fff"],
    [`M${p(0, 0)}L${p(1.200, 0)} ${p(20, 13.200)} ${p(20, 14)} ${p(18.800, 14)} ${p(0, .8)}zM${p(20, 0)}L${p(20, .8)} ${p(1.200, 14)} ${p(0, 14)} ${p(0, 13.200)} ${p(18.800, 0)}z`, "#c8102e"],
    [box(8 * k, 0, 4 * k, 14 * k) + box(0, 5 * k, 20 * k, 4 * k), "#fff"],
    [box(8.800 * k, 0, 2.400 * k, 14 * k) + box(0, 5.800 * k, 20 * k, 2.400 * k), "#c8102e"],
  ];
};

const flags: Record<string, Shape[]> = {
  US: [...plain("b22234"), [[1, 3, 5, 7, 9, 11].map(i => box(0, +(i * 14 / 13).toFixed(2), 20, 1.080)).join(""), "#fff"], [box(0, 0, 8.500, 7.540), "#3c3b6e"], [[1.300, 3.200, 5.100, 7].flatMap(x => [1.500, 3.750, 6].map(y => disc(x, y, .5))).join(""), "#fff"]],
  CA: [...columns("d52b1e fff d52b1e", [1, 2, 1]), ["M10 2.700l1 1.800 1.400-.5-.4 2.200 1.500-1 .5 1 1.300.1-.9 1.400.6.6-2.800 1.200.2.900-2.100-.3-.1 1.600h-.4l-.1-1.600-2.100.3.200-.9-2.800-1.200.6-.6-.9-1.400 1.300-.1.5-1 1.500 1L7.600 4l1.400.5z", "#d52b1e"]],
  MX: [...columns("006847 fff ce1126"), [disc(10, 6.800, 1.500), "#8a6a3b"], ["M8.300 7.600a1.900 1.900 0 0 0 3.400 0l.5.4a2.500 2.500 0 0 1-4.400 0z", "#3a8a4d"]],
  BR: [...plain("009b3a"), ["M10 1.400L18.200 7 10 12.600 1.800 7z", "#fedf00"], [disc(10, 7, 2.900), "#002776"], ["M7.200 6.200c2.100-.3 4.100.3 5.600 1.700l-.2.7C11.100 7.200 9.200 6.700 7.100 7z", "#fff"]],
  AR: [...rows("74acdf fff 74acdf"), [star(10, 7, 1.900, 12, .65), "#e8a80c"]],
  CO: rows("fcd116 003893 ce1126", [2, 1, 1]),
  CL: [...rows("fff d52b1e"), [box(0, 0, 7, 7), "#0039a6"], [star(3.500, 3.700, 2.100), "#fff"]],
  PE: columns("d91023 fff d91023"),
  GB: union(1),
  IE: columns("169b62 fff ff883e"),
  FR: columns("0055a4 fff ef4135"),
  DE: rows("111 dd0000 ffce00"),
  ES: [...rows("aa151b f1bf00 aa151b", [1, 2, 1]), ["M5 5.200h2.600v2.300c0 .8-.5 1.300-1.300 1.500C5.500 8.800 5 8.300 5 7.500z", "#aa151b"], [box(5.700, 5.900, 1.200, 1.200), "#f6d978"]],
  IT: columns("009246 fff ce2b37"),
  PT: [...columns("006600 ff0000", [2, 3]), [disc(8, 7, 2.900), "#ffcc00"], ["M6.300 5h3.400v2.400c0 1.200-.7 1.900-1.700 2.200-1-.3-1.700-1-1.700-2.200z", "#d00"], ["M6.900 5.600h2.200v1.800c0 .7-.4 1.200-1.100 1.500-.7-.3-1.100-.8-1.100-1.500z", "#fff"], [box(7.600, 5.900, .8, .8) + box(7.600, 7.200, .8, .8), "#003399"]],
  NL: rows("ae1c28 fff 21468b"),
  BE: columns("111 fae042 ed2939"),
  CH: [...plain("d52b1e"), [box(8.600, 2.800, 2.800, 8.400) + box(5.800, 5.600, 8.400, 2.800), "#fff"]],
  AT: rows("ed2939 fff ed2939"),
  SE: [...plain("006aa7"), nordic(6, 2.600, "fecc00")],
  NO: [...plain("ba0c2f"), nordic(5.300, 4, "fff"), nordic(6.300, 2, "00205b")],
  DK: [...plain("c8102e"), nordic(6, 2.200, "fff")],
  FI: [...plain("fff"), nordic(5.500, 3.600, "003580")],
  PL: rows("fff dc143c"),
  CZ: [...rows("fff d7141a"), ["M0 0l10 7-10 7z", "#11457e"]],
  GR: [...plain("0d5eaf"), [[1, 3, 5, 7].map(i => box(0, +(i * 14 / 9).toFixed(2), 20, 1.560)).join(""), "#fff"], [box(0, 0, 7.800, 7.780), "#0d5eaf"], [box(3.100, 0, 1.560, 7.780) + box(0, 3.110, 7.800, 1.560), "#fff"]],
  UA: rows("0057b7 ffd700"),
  TR: [...plain("e30a17"), [disc(7.400, 7, 3.400), "#fff"], [disc(8.300, 7, 2.700), "#e30a17"], [star(12, 7, 1.800), "#fff"]],
  IL: [...plain("fff"), [box(0, 1.500, 20, 1.900) + box(0, 10.600, 20, 1.900), "#0038b8"], ["M10 4l2.600 4.500H7.400zM10 5.300L8.500 7.900h3zM10 10L7.400 5.500h5.200zM10 8.700l1.500-2.600h-3z", "#0038b8"]],
  AE: [...rows("00732f fff 111"), [box(0, 0, 5.200, 14), "#ff0000"]],
  SA: [...plain("006c35"), [box(5, 4, 10, 1.100) + box(6, 6, 8, 1.100) + box(5.400, 9.200, 9.200, .9), "#fff"]],
  EG: [...rows("ce1126 fff 111"), ["M8.700 5.700h2.600v1.700c0 .7-.5 1.100-1.300 1.400-.8-.3-1.300-.7-1.300-1.400z", "#c09300"]],
  NG: columns("008751 fff 008751"),
  KE: [...rows("111 fff bb0000 fff 006600", [5, 1, 5, 1, 5]), ["M10 2.200c2 2.900 2 6.700 0 9.600-2-2.900-2-6.700 0-9.600z", "#fff"], ["M10 3.200c1.500 2.300 1.500 5.300 0 7.600-1.500-2.300-1.500-5.300 0-7.600z", "#bb0000"]],
  ZA: [...rows("de3831 002395"), ["M0 0h3.600l6 4.200H20v5.600H9.600l-6 4.200H0z", "#fff"], ["M0 0h1.300l7.700 5.500h11v3H9L1.300 14H0z", "#007a4d"], ["M0 2l7 5-7 5z", "#ffb612"], ["M0 3.400L5 7l-5 3.600z", "#111"]],
  IN: [...rows("ff9933 fff 138808"), [disc(10, 7, 1.900), "#000080"], [disc(10, 7, 1.400), "#fff"], [disc(10, 7, .5), "#000080"]],
  PK: [...plain("01411c"), [box(0, 0, 5, 14), "#fff"], [disc(12.300, 7, 3.300), "#fff"], [disc(13.200, 6.300, 2.900), "#01411c"], [star(14.500, 5.100, 1.300), "#fff"]],
  CN: [...plain("de2910"), [star(4.200, 4.300, 2.500) + star(8, 1.900, .9) + star(9.500, 3.600, .9) + star(9.500, 5.800, .9) + star(8, 7.500, .9), "#ffde00"]],
  JP: [...plain("fff"), [disc(10, 7, 4), "#bc002d"]],
  KR: [...plain("fff"), [disc(10, 7, 3.300), "#cd2e3a"], ["M6.700 7a3.300 3.300 0 0 0 6.600 0 1.650 1.650 0 0 0-3.300 0 1.650 1.650 0 0 1-3.300 0z", "#0047a0"], ["M2.600 4.200l2-2.700 1.500 1-2 2.700zM13.900 2.500l1.500-1 2 2.700-1.500 1zM2.600 9.800l1.500-1 2 2.700-1.500 1zM13.900 11.500l2-2.700 1.500 1-2 2.700z", "#222"]],
  TW: [...plain("fe0000"), [box(0, 0, 10, 7), "#000095"], [star(5, 3.500, 2.700, 12, .55), "#fff"]],
  HK: [...plain("de2910"), [star(10, 7, 4.200, 5, .32), "#fff"], [disc(10, 7, .9), "#de2910"]],
  SG: [...rows("ef3340 fff"), [disc(4.600, 3.500, 2.500), "#fff"], [disc(5.700, 3.500, 2.200), "#ef3340"], [star(7.100, 3.500, 1.700, 5, .5), "#fff"]],
  PH: [...rows("0038a8 ce1126"), ["M0 0l11 7-11 7z", "#fff"], [star(3.700, 7, 2.300, 8, .6), "#fcb813"]],
  ID: rows("e70011 fff"),
  TH: rows("a51931 fff 2d2a4a fff a51931", [1, 1, 2, 1, 1]),
  VN: [...plain("da251d"), [star(10, 7.300, 4.200), "#ffff00"]],
  AU: [...plain("00008b"), ...union(.5), [star(5, 10.500, 1.900, 7, .5) + star(15, 2.500, 1.100, 7, .5) + star(12.500, 6.100, 1.100, 7, .5) + star(17.400, 5.400, 1.100, 7, .5) + star(15, 11.200, 1.200, 7, .5), "#fff"]],
  NZ: [...plain("00247d"), ...union(.5), [star(15, 2.600, 1.500) + star(12.600, 6.200, 1.500) + star(17.300, 5.600, 1.400) + star(15, 11, 1.600), "#fff"], [star(15, 2.600, .95) + star(12.600, 6.200, .95) + star(17.300, 5.600, .85) + star(15, 11, 1.050), "#cc142b"]],
};

/** The flag of a country, or its two letters when there is no drawing for it. */
export function Flag({ iso, className }: { iso: string; className?: string }) {
  const code = iso.toUpperCase(), shapes = flags[code];
  return <svg viewBox="0 0 20 14" width="20" height="14" aria-hidden="true" className={className}>
    {shapes ? shapes.map(([path, fill], i) => <path key={i} d={path} fill={fill} />) : <><path d={box(0, 0, 20, 14)} fill="currentColor" opacity=".16" /><text x="10" y="10.400" textAnchor="middle" fontSize="9" fontWeight="700" fill="currentColor">{code}</text></>}
  </svg>;
}
