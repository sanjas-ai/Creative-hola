// Rajoles hidràuliques — drawn the way the real ones are: ruler-and-compass geometry on a
// 100-unit square, true four-fold symmetry, corner quarters that join into rosettes across
// four tiles, and only three pigments on a cream base. Laid as an "alfombra": a border frame
// around a field of one repeated tile, like a Mallorcan floor.

export const PIGMENT = {
  cream: "#ece3cf",
  blue: "#233149", // ink blue
  terra: "#b2543a", // terracotta
  ochre: "#c8963d",
} as const;

const { cream, blue, terra, ochre } = PIGMENT;
const f = (n: number) => n.toFixed(2);

// Repeat a quarter drawn around the top-left corner (0,0) at all four corners
const corners = (s: string) => [0, 90, 180, 270].map((a) => `<g transform="rotate(${a} 50 50)">${s}</g>`).join("");

// A lens from (0,0) along the x-axis to (len,0), bulging w each side
const petal = (len: number, w: number) => `<path d="M0 0Q${f(len / 2)} ${f(-w)} ${f(len)} 0Q${f(len / 2)} ${f(w)} 0 0Z"/>`;

// 4-point star with concave sides; tips at the edge midpoints so stars join across tiles
const astroid = (r: number, k: number) => {
  const c = 50, q = r * k;
  return `<path d="M${c} ${c - r}Q${c + q} ${c - q} ${c + r} ${c}Q${c + q} ${c + q} ${c} ${c + r}Q${c - q} ${c + q} ${c - r} ${c}Q${c - q} ${c - q} ${c} ${c - r}Z"/>`;
};

/** Field tile — four quarters meet in a large blue rosette at every corner; ochre stars link the centres */
const FIELD = [
  `<rect width="100" height="100" fill="${cream}"/>`,
  // corner rosette: a diagonal petal and two half petals along the edges (completed by the neighbours)
  `<g fill="${blue}" transform="translate(0.35 -0.25)">${corners(`${petal(46, 12)}<g transform="rotate(45)">${petal(50, 13)}</g><g transform="rotate(90)">${petal(46, 12)}</g>`)}</g>`,
  corners(`<circle r="12" fill="${terra}"/><circle r="5" fill="${cream}"/>`),
  // centre star reaching the edge midpoints
  `<g fill="${ochre}" transform="translate(-0.3 0.35)">${astroid(50, 0.16)}</g>`,
  `<circle cx="50" cy="50" r="13" fill="${cream}"/><circle cx="50" cy="50" r="9" fill="${terra}"/><circle cx="50" cy="50" r="3.5" fill="${cream}"/>`,
].join("");

/** Border tile — outer edge at the top. A solid band, a hairline, then a running row of arches */
const BORDER = [
  `<rect width="100" height="100" fill="${cream}"/>`,
  ...[0, 50, 100].map((x) => `<circle cx="${x}" cy="15" r="27" fill="${ochre}"/><circle cx="${x}" cy="15" r="20" fill="${cream}"/><circle cx="${x}" cy="15" r="9" fill="${terra}"/>`),
  `<rect width="100" height="15" fill="${cream}"/>`,
  `<rect width="100" height="9" fill="${blue}"/>`,
  `<rect y="13" width="100" height="2" fill="${terra}"/>`,
  `<rect y="84" width="100" height="3" fill="${blue}"/>`,
  `<circle cx="25" cy="62" r="3.5" fill="${blue}"/><circle cx="75" cy="62" r="3.5" fill="${blue}"/>`,
].join("");

/** Corner tile — outer edges top and left; the bands meet and a medallion sits in the angle */
const CORNER = [
  `<rect width="100" height="100" fill="${cream}"/>`,
  `<rect width="100" height="9" fill="${blue}"/><rect width="9" height="100" fill="${blue}"/>`,
  `<rect x="13" y="13" width="87" height="2" fill="${terra}"/><rect x="13" y="13" width="2" height="87" fill="${terra}"/>`,
  `<rect x="84" y="84" width="16" height="3" fill="${blue}"/><rect x="84" y="84" width="3" height="16" fill="${blue}"/>`,
  `<circle cx="49" cy="49" r="22" fill="${ochre}"/><circle cx="49" cy="49" r="15" fill="${cream}"/>`,
  `<rect x="41" y="41" width="16" height="16" fill="${terra}" transform="rotate(45 49 49)"/><circle cx="49" cy="49" r="4" fill="${cream}"/>`,
].join("");

// Pressed-tile edge: a faint grout seam outside, a light chamfer just inside
const EDGE = `<rect x="0.5" y="0.5" width="99" height="99" fill="none" stroke="#3a2a1a" stroke-opacity="0.22" stroke-width="1"/><rect x="1.6" y="1.6" width="96.8" height="96.8" fill="none" stroke="#fff8ea" stroke-opacity="0.35" stroke-width="0.8"/>`;

export const RAJOLA_SVG = { "rj-field": FIELD + EDGE, "rj-border": BORDER + EDGE, "rj-corner": CORNER + EDGE } as const;

/** Cement grain + pigment blotches, one tiled texture laid over the whole floor */
export const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.25 0 0 0 0 0.2 0 0 0 0 0.14 0 0 0 0.55 -0.12"/></filter><filter id="b"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed="4" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.3 0 0 0 0 0.24 0 0 0 0 0.16 0 0 0 0.5 -0.18"/></filter><rect width="240" height="240" filter="url(#b)"/><rect width="240" height="240" filter="url(#g)"/></svg>`,
)}")`;
export const RAJOLA_DEFS = Object.entries(RAJOLA_SVG).map(([id, s]) => `<symbol id="${id}" viewBox="0 0 100 100">${s}</symbol>`).join("");

export type FloorTile = { id: keyof typeof RAJOLA_SVG; rot: number };

/** Lay an alfombra: corners, a border ring facing outwards, and the field inside */
export function floor(cols: number, rows: number): FloorTile[] {
  const out: FloorTile[] = [];
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < cols; x++) {
      const top = y === 0, bottom = y === rows - 1, left = x === 0, right = x === cols - 1;
      if (top && left) out.push({ id: "rj-corner", rot: 0 });
      else if (top && right) out.push({ id: "rj-corner", rot: 90 });
      else if (bottom && right) out.push({ id: "rj-corner", rot: 180 });
      else if (bottom && left) out.push({ id: "rj-corner", rot: 270 });
      else if (top) out.push({ id: "rj-border", rot: 0 });
      else if (right) out.push({ id: "rj-border", rot: 90 });
      else if (bottom) out.push({ id: "rj-border", rot: 180 });
      else if (left) out.push({ id: "rj-border", rot: 270 });
      else out.push({ id: "rj-field", rot: 0 });
    }
  return out;
}

// ─── A rajola for every client ────────────────────────────────────────────────
// Same construction rules as the floor, but the motifs and the third pigment come from the
// client: a seed from their name picks one corner, one centre and one edge motif, and their
// brand colour becomes a pigment. Deterministic, so a client always gets the same tile.

const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};

// Mix a brand colour towards the mineral range of real pigments (less saturated, a touch warmer)
const mineral = (hex: string) => {
  const n = parseInt(hex.replace("#", "").padEnd(6, "0").slice(0, 6), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255];
  const grey = (c[0] + c[1] + c[2]) / 3;
  const warm = [178, 150, 110];
  return `#${c.map((v, i) => Math.round(v * 0.72 + grey * 0.13 + warm[i] * 0.15).toString(16).padStart(2, "0")).join("")}`;
};

const CORNER_MOTIFS = [
  // 8-petal rosette
  (a: string, b: string) => `<g fill="${a}">${corners(`${petal(46, 12)}<g transform="rotate(45)">${petal(50, 13)}</g><g transform="rotate(90)">${petal(46, 12)}</g>`)}</g>${corners(`<circle r="12" fill="${b}"/><circle r="5" fill="${cream}"/>`)}`,
  // concentric rings
  (a: string, b: string) => corners(`<circle r="40" fill="${a}"/><circle r="33" fill="${cream}"/><circle r="26" fill="${b}"/><circle r="19" fill="${cream}"/><circle r="11" fill="${a}"/>`),
  // scalloped fan
  (a: string, b: string) => corners(`<circle r="36" fill="${a}"/>${[0, 30, 60, 90].map((d) => `<circle cx="${f(36 * Math.cos((d * Math.PI) / 180))}" cy="${f(36 * Math.sin((d * Math.PI) / 180))}" r="8" fill="${cream}"/>`).join("")}<circle r="20" fill="${cream}"/><circle r="13" fill="${b}"/>`),
  // stepped diamond
  (a: string, b: string) => corners(`<rect x="-30" y="-30" width="60" height="60" fill="${a}" transform="rotate(45)"/><rect x="-21" y="-21" width="42" height="42" fill="${cream}" transform="rotate(45)"/><rect x="-12" y="-12" width="24" height="24" fill="${b}" transform="rotate(45)"/>`),
];

const CENTRE_MOTIFS = [
  // concave star to the edge midpoints
  (a: string, b: string) => `<g fill="${a}">${astroid(50, 0.16)}</g><circle cx="50" cy="50" r="13" fill="${cream}"/><circle cx="50" cy="50" r="8" fill="${b}"/>`,
  // four-petal flower
  (a: string, b: string) => `<g fill="${a}">${[0, 90, 180, 270].map((d) => `<g transform="translate(50 50) rotate(${d})">${petal(24, 9)}</g>`).join("")}</g><circle cx="50" cy="50" r="7" fill="${b}"/><circle cx="50" cy="50" r="2.5" fill="${cream}"/>`,
  // ringed medallion
  (a: string, b: string) => `<circle cx="50" cy="50" r="21" fill="${a}"/><circle cx="50" cy="50" r="15" fill="${cream}"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((d) => `<circle cx="${f(50 + 18 * Math.cos((d * Math.PI) / 180))}" cy="${f(50 + 18 * Math.sin((d * Math.PI) / 180))}" r="2.6" fill="${b}"/>`).join("")}<circle cx="50" cy="50" r="8" fill="${b}"/>`,
  // 8-point star of two squares
  (a: string, b: string) => `<g fill="${a}"><rect x="36" y="36" width="28" height="28"/><rect x="36" y="36" width="28" height="28" transform="rotate(45 50 50)"/></g><circle cx="50" cy="50" r="7" fill="${b}"/>`,
];

const EDGE_MOTIFS = [
  () => "",
  (a: string) => corners(`<circle cx="50" r="10" fill="none" stroke="${a}" stroke-width="2.5"/>`),
  (a: string) => corners(`<rect x="45" y="-5" width="10" height="10" fill="${a}" transform="rotate(45 50 0)"/>`),
];

/** The client's own field tile (SVG markup on a 100-unit square) */
export function clientRajola(name: string, brand?: string) {
  const h = hash(name.toLowerCase());
  const accent = brand ? mineral(brand) : terra;
  // pigments: ink blue always, the client colour, and a partner pigment that contrasts with it
  const partner = (h >>> 9) & 1 ? ochre : terra;
  const [a, b] = (h >>> 10) & 1 ? [blue, accent] : [accent, blue];
  const corner = CORNER_MOTIFS[h % CORNER_MOTIFS.length](a, partner === accent ? blue : partner);
  const centre = CENTRE_MOTIFS[(h >>> 3) % CENTRE_MOTIFS.length](b, partner);
  const edge = EDGE_MOTIFS[(h >>> 6) % EDGE_MOTIFS.length](blue);
  return `<rect width="100" height="100" fill="${cream}"/>${corner}${edge}${centre}${EDGE}`;
}
