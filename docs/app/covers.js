// Cover art for each course. Every picture is a plot or a diagram that belongs to the
// subject, drawn in code on the site's graph paper: the 435 seats of the House, the
// hydrogen spectrum, the numbered sections of a surveyed township. The caption for each
// one appears on the course page. Drawings share a 240 by 300 field; the top 100 units
// stay clear for the title.
const n = (value) => String(Math.round(value * 10) / 10);
const path = (points) =>
  points.map(([x, y], index) => `${index ? "L" : "M"}${n(x)} ${n(y)}`).join("");
const line = (d, width = 1.6, extra = "") =>
  `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const accent = (d, width = 2.6) =>
  `<path d="${d}" fill="none" stroke="var(--cover-accent)" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const dot = (x, y, r, fill = "currentColor") =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${fill}"/>`;
const range = (from, to, count) =>
  Array.from({ length: count + 1 }, (_, i) => from + ((to - from) * i) / count);

// A globe seen from above the Indian Ocean, with a sailing route across it.
function globe() {
  const [cx, cy, r] = [128, 232, 116];
  const [lat0, lon0] = [0.2, 1.25];
  const project = (lat, lon) => {
    const visible =
      Math.sin(lat0) * Math.sin(lat) +
      Math.cos(lat0) * Math.cos(lat) * Math.cos(lon - lon0);
    if (visible < 0) return null;
    return [
      cx + r * Math.cos(lat) * Math.sin(lon - lon0),
      cy -
        r *
          (Math.cos(lat0) * Math.sin(lat) -
            Math.sin(lat0) * Math.cos(lat) * Math.cos(lon - lon0)),
    ];
  };
  const run = (points) => {
    let d = "";
    let pen = false;
    for (const point of points) {
      if (point) d += `${pen ? "L" : "M"}${n(point[0])} ${n(point[1])}`;
      pen = Boolean(point);
    }
    return d;
  };
  const rad = Math.PI / 180;
  const grid = [
    ...range(-75, 75, 10).map((lat) =>
      run(range(-180, 180, 60).map((lon) => project(lat * rad, lon * rad))),
    ),
    ...range(-180, 165, 23).map((lon) =>
      run(range(-90, 90, 30).map((lat) => project(lat * rad, lon * rad))),
    ),
  ].join("");
  // Malindi, Aden, Hormuz, Calicut, Malacca, Quanzhou.
  const ports = [
    [-3.2, 40.1],
    [12.8, 45],
    [27.1, 56.5],
    [11.3, 75.8],
    [2.2, 102.2],
    [24.9, 118.6],
  ].map(([lat, lon]) => project(lat * rad, lon * rad));
  return (
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-width="2"/>` +
    line(grid, 0.9, 'opacity=".6"') +
    accent(path(ports), 2.6) +
    ports.map(([x, y]) => dot(x, y, 4.4, "var(--cover-accent)")).join("")
  );
}

// The 36 numbered sections of a township under the Land Ordinance of 1785.
function township() {
  const [x0, y0, s] = [33, 112, 29];
  let out = "";
  for (let row = 0; row < 6; row += 1)
    for (let column = 0; column < 6; column += 1) {
      const number = row * 6 + (row % 2 ? column + 1 : 6 - column);
      const [x, y] = [x0 + column * s, y0 + row * s];
      const school = number === 16;
      out += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${school ? "var(--cover-accent)" : "none"}" stroke="currentColor" stroke-width="1.3"/>`;
      out += `<text x="${x + s / 2}" y="${y + s / 2 + 4}" text-anchor="middle" font-size="11.5" fill="${school ? "var(--cover)" : "currentColor"}" ${school ? 'font-weight="700"' : ""}>${number}</text>`;
    }
  return out;
}

// A rose curve in polar coordinates, r = cos 4θ.
function rose() {
  const [cx, cy, r] = [120, 204, 88];
  const polar = (radius, angle) => [
    cx + radius * Math.cos(angle),
    cy - radius * Math.sin(angle),
  ];
  const rings = [0.25, 0.5, 0.75, 1]
    .map(
      (k) =>
        `<circle cx="${cx}" cy="${cy}" r="${r * k}" fill="none" stroke="currentColor" stroke-width=".9" opacity=".55"/>`,
    )
    .join("");
  const spokes = range(0, Math.PI, 12)
    .map((a) => path([polar(r, a), polar(-r, a)]))
    .join("");
  const curve = range(0, Math.PI * 2, 480).map((a) => polar(r * Math.cos(4 * a), a));
  return rings + line(spokes, 0.9, 'opacity=".55"') + accent(path(curve), 2.4);
}

// Tangent lines to a parabola. The curve appears although only lines are drawn.
function tangents() {
  const f = (x) => 276 - ((x - 120) * (x - 120)) / 62;
  let d = "";
  for (const a of range(18, 222, 22)) {
    const slope = (-2 * (a - 120)) / 62;
    const y = (x) => f(a) + slope * (x - a);
    const ends = [-6, 246].map((x) => {
      const value = Math.max(104, Math.min(306, y(x)));
      return Math.abs(slope) < 0.01 ? [x, y(x)] : [a + (value - f(a)) / slope, value];
    });
    d += path(ends);
  }
  return (
    line(d, 1, 'opacity=".75"') +
    accent(path(range(14, 226, 80).map((x) => [x, f(x)])), 2.6)
  );
}

// Taylor polynomials closing in on the sine curve.
function taylor() {
  const [cx, cy, sx, sy] = [120, 206, 15.5, 38];
  const at = (x, y) => [cx + x * sx, cy - y * sy];
  const clip = (points) => {
    let d = "";
    let pen = false;
    for (const [x, y] of points) {
      const inside = y > 106 && y < 306;
      if (inside) d += `${pen ? "L" : "M"}${n(x)} ${n(y)}`;
      pen = inside;
    }
    return d;
  };
  const xs = range(-8, 8, 160);
  let polynomials = "";
  for (const degree of [1, 3, 5, 7, 9, 11, 13]) {
    polynomials += clip(
      xs.map((x) => {
        let term = x;
        let sum = x;
        for (let k = 3; k <= degree; k += 2) {
          term *= (-x * x) / (k * (k - 1));
          sum += term;
        }
        return at(x, sum);
      }),
    );
  }
  return (
    line(path([at(-8, 0), at(8, 0)]), 0.9, 'opacity=".55"') +
    line(polynomials, 1.1, 'opacity=".8"') +
    accent(path(xs.map((x) => at(x, Math.sin(x)))), 3)
  );
}

// A dotplot of 124 values in the shape of a normal curve.
function dotplot() {
  const counts = [1, 2, 4, 7, 11, 14, 15, 16, 15, 14, 11, 7, 4, 2, 1];
  let out = line("M14 284H226", 1.6);
  counts.forEach((count, column) => {
    for (let k = 0; k < count; k += 1)
      out += dot(
        25 + column * 13.6,
        275 - k * 10.6,
        4.3,
        column === 7 ? "var(--cover-accent)" : "currentColor",
      );
  });
  return out;
}

// The Ebbinghaus illusion: the two filled circles are the same size.
function illusion() {
  const ring = (cx, cy, count, distance, r) =>
    range(0, Math.PI * 2, count)
      .slice(0, count)
      .map(
        (a) =>
          `<circle cx="${n(cx + distance * Math.cos(a))}" cy="${n(cy + distance * Math.sin(a))}" r="${r}" fill="none" stroke="currentColor" stroke-width="2"/>`,
      )
      .join("");
  return (
    ring(82, 172, 6, 47, 21) +
    dot(82, 172, 17, "var(--cover-accent)") +
    ring(186, 256, 8, 26, 6) +
    dot(186, 256, 17, "var(--cover-accent)")
  );
}

// The visible lines that hydrogen gives off, placed by wavelength.
function spectrum() {
  const at = (nm) => 20 + ((nm - 390) / 290) * 200;
  const ticks = range(400, 675, 11)
    .map((nm) => `M${n(at(nm))} 270v${Math.round(nm) % 100 === 0 ? 12 : 6}`)
    .join("");
  const lines = [
    [656.3, "#ff6b57"],
    [486.1, "#7fe0f0"],
    [434, "#9fa8ff"],
    [410.2, "#c79bff"],
  ];
  return (
    `<rect x="20" y="128" width="200" height="130" fill="#0b1c17" opacity=".62"/>` +
    lines
      .map(
        ([nm, color]) =>
          `<path d="M${n(at(nm))} 128V258" stroke="${color}" stroke-width="4"/><text x="${n(at(nm) - (nm < 420 ? 5 : nm < 440 ? -4 : 0))}" y="121" text-anchor="middle" font-size="10" fill="currentColor">${Math.round(nm)}</text>`,
      )
      .join("") +
    line(`M20 270H220${ticks}`, 1.4)
  );
}

// Contour lines of a hill and the smaller rise beside it.
const CONTOURS = [
  "M226 100L229 101L233 102L235 102L239 104L241 105L243 106L246 107L248 108M250 151L246 153L243 155L239 157L235 158L229 160L226 161L220 162L216 162L211 162L205 162L201 162L196 161L192 159L188 158L184 156L181 154L177 151L174 148L171 146L168 143L166 140L162 137L160 134L158 131L156 127L155 121L156 117L158 113L162 110L165 108L168 106L172 104L177 102L181 101L185 100M-10 270L-7 268L-4 266L-1 263L3 261L7 259L11 258L15 256L19 254L22 252L24 248L24 243L22 239L20 235L18 231L16 228L14 225L12 221L10 218L8 214L6 210L4 206L2 202L1 198L-1 192L-1 189L-2 183L-2 177L-1 171L-0 167L1 163L3 159L5 156L8 152L11 149L14 146L16 144L20 142L24 140L27 138L31 137L37 135L41 134L46 133L52 133L57 133L63 133L69 134L72 135L78 136L82 137L85 139L89 140L93 142L97 144L100 147L104 149L108 151L112 154L115 156L118 158L121 160L125 162L128 164L132 167L136 169L140 171L143 173L147 175L151 177L155 179L158 181L162 182L166 184L170 185L174 187L179 188L185 189L188 189L194 190L198 191L203 192L207 193L211 194L215 196L219 198L222 200L226 203L228 206L231 209L233 212L236 216L237 219L239 224L240 229L241 235L240 241L240 246L239 250L237 256L235 260L233 264L231 267L229 270L227 273L224 277L222 280L219 283L216 285L213 289L210 291L207 293L203 295L199 298L196 299L192 301L188 303L184 304L179 306L175 306L170 307L164 308L158 308L153 307L147 306L143 306L139 304L134 302L130 300L127 298L123 297L120 295L117 292L113 290L110 287L106 285L102 283L98 281L95 280L91 278L87 277L82 276L76 276L70 276L67 279L65 281L63 286L61 291L60 295L58 298L56 302L54 306L52 308",
  "M199 110L205 109L211 110L214 110L220 111L224 112L228 113L232 115L235 117L239 121L241 123L243 128L243 132L241 137L239 139L235 142L232 144L228 146L224 148L220 149L214 150L209 150L203 150L198 148L194 147L190 146L186 144L183 141L180 139L177 135L175 132L173 127L175 121L177 118L180 115L184 113L188 112L192 111L198 110M55 144L61 144L65 144L70 145L76 146L80 147L84 148L89 150L93 152L97 154L100 155L104 157L108 160L111 162L115 164L118 166L121 167L125 170L128 172L132 174L136 177L139 179L142 181L145 183L149 186L153 189L156 191L159 192L163 194L168 196L171 197L177 198L181 199L186 200L190 200L196 201L199 202L205 204L209 206L213 208L215 210L218 212L222 216L224 219L226 222L228 226L229 231L229 235L230 241L229 244L228 250L227 254L225 258L223 262L221 266L219 270L216 272L214 275L211 278L208 281L205 283L201 286L198 288L194 290L190 292L186 294L183 295L177 297L173 297L168 298L162 298L156 298L151 297L147 296L143 295L139 293L135 291L132 289L128 287L125 284L121 281L118 279L115 277L112 275L108 273L104 271L100 269L97 268L91 266L87 264L84 263L80 262L74 260L70 259L67 257L63 255L59 254L55 251L52 249L49 246L46 244L42 241L40 239L37 235L35 233L32 229L29 226L27 223L24 219L22 216L20 212L18 209L16 204L15 200L13 196L12 192L12 187L12 181L12 176L14 171L15 167L17 164L20 160L22 158L26 155L29 152L33 150L37 148L41 147L44 146L50 145L55 144M14 275L20 274L26 274L31 275L34 277L37 279L39 283L40 289L39 295L37 298L34 300L31 302L27 304L22 305L16 305L12 304L9 302L5 299L3 297L1 292L1 288L3 283L5 280L9 277L12 275",
  "M203 123L209 123L213 124L216 126L219 129L217 133L214 135L209 136L203 136L199 134L196 131L196 128L198 125L203 123M50 154L55 153L61 152L67 152L72 153L78 154L82 155L86 156L91 158L95 159L98 161L102 163L106 165L110 167L113 169L117 171L120 173L123 175L127 177L130 180L134 183L136 185L140 188L143 191L145 192L149 195L153 198L156 200L160 202L164 203L168 204L173 205L179 206L183 206L188 207L192 208L198 210L201 211L205 213L209 215L212 218L214 220L217 223L219 227L220 231L222 237L222 243L221 248L220 252L218 257L216 260L214 264L212 268L209 271L206 273L203 276L200 279L197 281L194 283L190 285L186 287L181 289L177 290L171 291L168 291L162 291L158 291L153 290L149 289L144 287L141 285L137 283L134 281L130 278L127 275L124 273L121 271L117 269L113 266L110 264L106 263L102 261L98 260L93 258L89 257L85 255L82 254L77 252L72 250L69 249L65 247L61 244L58 243L55 241L52 238L48 235L46 233L42 229L40 227L37 223L35 221L33 218L30 214L28 210L26 206L24 202L23 198L22 192L22 189L22 183L22 179L24 174L26 170L27 167L31 164L33 162L37 159L41 157L44 155L48 154",
  "M55 160L61 159L67 159L72 159L78 160L82 160L86 162L91 163L95 165L98 166L102 168L106 170L110 172L113 174L117 177L120 179L123 181L127 184L130 187L132 189L136 192L138 194L142 198L144 200L147 203L151 205L155 207L158 209L162 210L168 211L173 211L177 212L183 213L188 214L192 214L196 216L200 218L203 219L207 222L210 225L212 229L214 233L215 237L215 243L214 248L213 252L212 256L210 260L207 264L205 267L202 270L199 272L196 275L193 277L189 279L185 281L181 283L177 284L171 285L168 285L162 285L158 285L153 283L149 282L145 280L142 278L138 275L135 273L132 271L128 268L126 266L123 263L119 261L115 259L112 257L108 256L102 254L98 253L95 252L89 250L85 249L82 248L78 246L74 244L70 243L67 241L63 238L59 236L55 233L53 231L50 228L47 225L44 222L42 219L39 216L37 212L35 209L33 205L31 200L30 196L30 191L30 185L31 179L33 175L35 172L37 169L41 166L44 164L48 162L52 161L55 160",
  "M59 165L65 164L70 164L76 165L81 166L85 167L89 168L94 169L98 171L102 173L106 175L109 177L112 179L115 181L119 184L122 187L125 189L128 192L130 194L134 198L136 200L139 204L142 206L145 210L148 212L152 214L156 215L160 216L166 217L171 217L177 218L181 218L186 219L190 220L194 221L198 223L201 226L204 229L207 233L208 237L209 241L209 245L208 250L207 254L205 258L202 262L199 265L197 268L194 270L190 273L186 275L183 277L179 278L174 279L170 280L164 280L160 279L155 278L151 276L147 274L143 272L140 270L138 267L134 264L132 262L128 259L125 256L121 254L117 252L113 251L110 250L104 248L100 248L96 246L91 245L87 244L84 243L79 241L74 239L71 237L67 235L64 233L61 231L57 228L55 225L52 222L49 219L46 216L44 213L42 210L40 206L39 201L37 196L37 191L37 185L39 181L41 177L44 173L46 171L50 169L54 167L58 166",
  "M61 171L67 170L72 170L78 170L84 171L87 172L91 173L96 175L100 177L104 179L107 181L110 183L113 185L117 188L120 191L123 194L125 196L128 200L130 203L133 206L136 210L138 213L141 216L143 218L147 220L151 221L156 222L162 223L168 223L173 223L179 223L183 224L188 225L192 227L195 229L198 231L200 235L202 239L203 244L202 250L201 254L199 258L196 262L194 264L190 267L186 269L183 271L179 273L175 274L170 275L164 274L160 273L155 272L151 270L148 268L145 265L142 262L140 260L136 256L134 254L130 250L127 248L123 246L119 245L115 244L110 243L104 243L100 242L95 241L91 240L87 239L82 237L78 235L74 233L71 231L68 229L65 227L61 224L58 221L55 219L53 216L50 212L48 208L46 204L45 200L44 196L44 191L44 187L46 182L48 179L52 176L55 173L59 172",
  "M72 175L77 175L82 176L87 177L91 178L95 180L98 181L102 183L106 186L110 188L112 191L115 193L118 196L121 199L123 202L125 206L128 210L129 214L131 218L133 221L134 225L136 229L140 232L145 232L150 231L155 230L160 229L164 229L170 229L175 229L180 229L185 230L188 232L192 235L194 237L196 241L196 246L196 250L194 255L192 258L188 262L186 264L182 266L178 268L173 269L168 269L162 268L158 267L155 265L151 262L149 260L146 256L144 252L142 248L140 244L138 241L136 237L132 236L127 236L121 237L117 237L112 237L106 237L102 237L97 236L92 235L87 233L84 232L80 231L76 229L72 226L69 224L65 221L63 219L59 216L57 213L55 210L53 206L52 202L50 196L51 191L52 187L54 183L57 180L61 178L65 176L70 175",
  "M74 181L80 181L84 181L89 183L93 184L97 186L100 188L104 190L107 192L110 195L113 198L115 201L117 204L119 208L121 213L122 218L121 222L119 225L115 228L112 229L106 230L100 230L95 230L91 229L85 227L82 226L78 224L74 222L71 219L69 217L65 214L63 211L61 208L59 204L57 198L58 192L60 189L63 185L66 183L70 181L74 181M164 237L170 235L175 235L181 237L185 239L187 241L188 244L188 250L186 254L185 256L181 259L177 261L173 262L168 262L164 261L160 259L157 256L155 253L154 248L155 243L157 241L160 238L164 237",
  "M72 188L78 187L84 187L89 189L93 190L97 192L100 194L103 196L106 199L108 202L110 206L112 210L112 216L110 219L107 221L102 223L98 224L93 223L89 223L85 221L81 219L78 217L74 215L71 212L69 208L67 205L65 200L66 194L69 191L72 189",
  "M82 196L87 196L91 198L95 200L97 202L99 206L99 212L97 214L91 214L87 214L83 212L80 209L78 206L77 200L80 197",
];
function contours() {
  return CONTOURS.map((d, index) =>
    index === 5 ? accent(d, 2.4) : line(d, index % 5 === 0 ? 2 : 1.1),
  ).join("");
}

// A double helix: ten base pairs to a turn.
function helix() {
  const strand = (phase) =>
    range(0, 1, 120).map((t) => [
      120 + 58 * Math.sin(t * Math.PI * 4 + phase),
      100 + t * 206,
    ]);
  const rungs = range(0, 1, 20)
    .map((t, index) => {
      const a = 58 * Math.sin(t * Math.PI * 4);
      const b = 58 * Math.sin(t * Math.PI * 4 + 2.4);
      const y = 100 + t * 206;
      const middle = 120 + (a + b) / 2;
      const color = index % 3 ? "currentColor" : "var(--cover-accent)";
      return `<path d="M${n(120 + a)} ${n(y)}H${n(middle)}" stroke="${color}" stroke-width="3"/><path d="M${n(middle)} ${n(y)}H${n(120 + b)}" stroke="currentColor" stroke-width="3" opacity=".55"/>`;
    })
    .join("");
  return rungs + line(path(strand(0)), 4) + line(path(strand(2.4)), 4);
}

// The 435 voting seats of the House of Representatives.
function chamber() {
  const rows = 11;
  const radii = range(38, 108, rows - 1);
  const total = radii.reduce((sum, r) => sum + r, 0);
  let left = 435;
  let out = "";
  radii.forEach((r, index) => {
    const seats = index === rows - 1 ? left : Math.round((435 * r) / total);
    left -= seats;
    for (let k = 0; k < seats; k += 1) {
      const a = Math.PI * (k / (seats - 1));
      out += dot(120 - r * Math.cos(a), 262 - r * Math.sin(a), 2.15);
    }
  });
  return (
    out +
    `<path d="M108 262a12 12 0 0 1 24 0Z" fill="var(--cover-accent)"/>` +
    line("M12 272H228", 1.6)
  );
}

// Market areas in central place theory: small hexagons inside a large one.
function centralPlaces() {
  const hexagon = (cx, cy, r, turn = 0) =>
    `${path(range(0, 5, 5).map((k) => [cx + r * Math.cos((k * Math.PI) / 3 + turn), cy + r * Math.sin((k * Math.PI) / 3 + turn)]))}Z`;
  const [cx, cy, small] = [120, 206, 25];
  const step = small * Math.sqrt(3);
  let cells = "";
  let towns = "";
  for (let q = -3; q <= 3; q += 1)
    for (let r = -3; r <= 3; r += 1) {
      const x = cx + small * 1.5 * q;
      const y = cy + step * (r + q / 2);
      if (y < 118 || y > 300 || x < 4 || x > 236) continue;
      cells += hexagon(x, y, small);
      towns += q || r ? dot(x, y, 2.6) : dot(x, y, 7, "var(--cover-accent)");
    }
  return (
    line(cells, 1.1, 'opacity=".75"') +
    towns +
    accent(hexagon(cx, cy, step, Math.PI / 6), 2.8)
  );
}

// A ball in flight, shown at equal times. The marks below are evenly spaced, and the
// marks at the side are not: gravity changes only the vertical motion.
function flight() {
  let out = line("M22 284H226M22 284V112", 1.3);
  const place = (t) => [38 + 21.5 * t, 268 - 40 * t + 4.45 * t * t];
  out += accent(path(range(0, 8.4, 60).map(place)), 1.6);
  for (let t = 0; t <= 8; t += 1) {
    const [x, y] = place(t);
    out += line(`M${n(x)} 284V278`, 1.6) + line(`M22 ${n(y)}H28`, 1.6);
    out += dot(x, y, 6.5, t === 4 ? "var(--cover-accent)" : "currentColor");
  }
  return out;
}

// Families of supply and demand lines. Each crossing is an equilibrium, and the marked
// path follows the price as demand grows and then supply catches up.
function markets() {
  const gap = 33;
  const at = (demand, supply) => [
    120 + ((demand + supply) * gap) / 2,
    206 - ((demand - supply) * gap) / 2,
  ];
  let lines = "";
  let dots = "";
  for (let k = -3; k <= 3; k += 1) {
    lines += path([at(k, -3.6), at(k, 3.6)]);
    lines += path([at(-3.6, k), at(3.6, k)]);
    for (let j = -3; j <= 3; j += 1) dots += dot(...at(k, j), 2.4);
  }
  const route = [at(-2, -1), at(1, -1), at(1, 2)];
  return (
    line(lines, 1.1, 'opacity=".7"') +
    dots +
    accent(path(route), 3) +
    route.map(([x, y]) => dot(x, y, 6, "var(--cover-accent)")).join("")
  );
}

// Average cost for seven sizes of factory, and the long-run curve that touches each of
// them once: the best that a firm can do when it may choose its size.
function costCurves() {
  const longRun = (x) => 262 - ((x - 120) / 120) ** 2 * 96;
  const factory = (size) => (x) => longRun(x) - ((x - size) / 26) ** 2 * 24;
  const curve = (f, from, to) => path(range(from, to, 40).map((x) => [x, f(x)]));
  const sizes = range(24, 216, 6);
  return (
    sizes
      .map((size) => {
        const reach = [size - 60, size + 60].map((x) => Math.min(236, Math.max(4, x)));
        const visible = range(reach[0], reach[1], 120).filter(
          (x) => factory(size)(x) > 104,
        );
        return line(
          curve(factory(size), visible[0], visible.at(-1)),
          1.2,
          'opacity=".75"',
        );
      })
      .join("") +
    accent(
      curve((x) => longRun(x) + 1.5, 4, 236),
      3,
    ) +
    sizes.map((size) => dot(size, longRun(size) + 1.5, 4, "var(--cover-accent)")).join("")
  );
}

// A sentence diagram of "We hold these truths."
function sentence() {
  const word = (x, y, text, turn = 0) =>
    `<text x="${x}" y="${y}" font-size="19" fill="currentColor" font-style="italic" ${turn ? `transform="rotate(${turn} ${x} ${y})"` : ""}>${text}</text>`;
  return (
    line("M14 190H226M76 166V206M140 166V190", 2.4) +
    accent("M160 190L200 252", 2.4) +
    word(30, 181, "We") +
    word(87, 181, "hold") +
    word(152, 181, "truths") +
    word(178, 208, "these", 57)
  );
}

// The beat of a sonnet: fourteen lines of five iambs.
function sonnet() {
  let out = "";
  for (let row = 0; row < 14; row += 1)
    for (let foot = 0; foot < 5; foot += 1) {
      const x = 24 + foot * 41;
      const y = 116 + row * 13.2;
      out += `<path d="M${x} ${n(y)}q5 6 10 0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>`;
      out += `<path d="M${x + 20} ${n(y + 4)}l7 -7" fill="none" stroke="${row > 11 ? "var(--cover-accent)" : "currentColor"}" stroke-width="2.4" stroke-linecap="round"/>`;
    }
  return out;
}

// y = ax² for several values of a.
function parabolas() {
  let d = "";
  for (const a of [0.25, 0.5, 1, 2, 4])
    d += path(
      range(-100, 100, 80)
        .map((x) => [120 + x, 282 - (a * x * x) / 40])
        .filter(([, y]) => y > 108),
    );
  return line("M14 282H226M120 108V296", 0.9, 'opacity=".6"') + line(d, 1.8);
}

const COVERS = {
  world: ["history", globe, "Ports of the Indian Ocean trade, from Malindi to Quanzhou"],
  apush: [
    "history",
    township,
    "A township under the Land Ordinance of 1785. Section 16 paid for schools.",
  ],
  precalculus: ["math", rose, "The polar curve r = cos 4θ"],
  calcab: ["math", tangents, "A parabola made of its own tangent lines"],
  calcbc: ["math", taylor, "Taylor polynomials closing in on sin x"],
  stats: ["math", dotplot, "124 values in the shape of a normal curve"],
  algebra2: ["math", parabolas, "The family y = ax²"],
  psych: ["science", illusion, "The two filled circles are the same size"],
  chem: ["science", spectrum, "The light that hydrogen gives off, in nanometers"],
  apes: [
    "science",
    contours,
    "Contour lines: where they crowd together, the slope is steep",
  ],
  phys1: [
    "science",
    flight,
    "A thrown ball at equal times: steady across, changing up and down",
  ],
  bio: ["science", helix, "DNA, with ten base pairs to a turn"],
  gov: ["society", chamber, "The 435 voting seats of the House of Representatives"],
  hug: ["society", centralPlaces, "Market areas in central place theory"],
  macro: ["society", markets, "Supply and demand: every crossing is an equilibrium"],
  micro: ["society", costCurves, "Average cost for seven sizes of factory"],
  lang: ["english", sentence, "“We hold these truths,” diagrammed"],
  lit: ["english", sonnet, "The beat of a sonnet: 14 lines of five iambs"],
};

export const coverKind = (courseId) => COVERS[courseId]?.[0] || "science";
export const coverCaption = (courseId) => COVERS[courseId]?.[2] || "";

// The drawing with the course name set on it, like the front of a paperback.
export function cover(course, title = course.title) {
  return `<span class="cover" data-cover="${coverKind(course.id)}">${coverArt(course.id)}<span class="cover-title">${title}</span></span>`;
}

// Decorative: the course name is always beside or on top of it as real text.
export function coverArt(courseId) {
  const draw = COVERS[courseId]?.[1];
  return draw
    ? `<svg class="cover-art" viewBox="0 0 240 300" aria-hidden="true" focusable="false">${draw()}</svg>`
    : "";
}
