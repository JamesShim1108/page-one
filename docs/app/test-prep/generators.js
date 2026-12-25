// Fresh math questions with new numbers each time. Each template draws "nice"
// numbers, builds the key and three wrong answers from named mistakes, and carries
// a `proof`: a second, independent route to the key. tests/test-prep-generators
// builds hundreds of questions per template and fails if any proof disagrees.
//
// A question is fully described by (template id, seed), so the same link always
// gives the same question. Contexts and numbers are Page One's own.
import { createRandom } from "./random.js";
import { CHOICE_IDS } from "./engine.js";

// ---------- Text helpers ----------

const n = (value) => {
  const rounded = Math.round(value * 1e6) / 1e6;
  return rounded < 0 ? `−${Math.abs(rounded)}` : String(rounded);
};
const commas = (value) => value.toLocaleString("en-US");
const plus = (value) => (value < 0 ? `− ${n(-value)}` : `+ ${n(value)}`);
const co = (value, letter) =>
  value === 1 ? letter : value === -1 ? `−${letter}` : `${n(value)}${letter}`;
const line = (slope, intercept, letter = "x") =>
  slope === 0
    ? n(intercept)
    : `${co(slope, letter)}${intercept ? ` ${plus(intercept)}` : ""}`;
const quad = (a, b, c) =>
  `${co(a, "x²")}${b ? ` ${b < 0 ? "−" : "+"} ${co(Math.abs(b), "x")}` : ""}${c ? ` ${plus(c)}` : ""}`;
const factor = (root) => (root === 0 ? "x" : `(x ${plus(-root)})`);
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const frac = (p, q) => {
  const divisor = gcd(p, q) * (q < 0 ? -1 : 1);
  const [top, bottom] = [p / divisor, q / divisor];
  return bottom === 1 ? n(top) : `${n(top)}/${bottom}`;
};
const same = (left, right) => Math.abs(left - right) < 1e-6;

// A draw that cannot make a good question; the builder tries the next one.
class Redraw extends Error {}
const redraw = () => {
  throw new Redraw("redraw");
};

const TRIPLES = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
];

// ---------- Templates ----------
// make(r) returns { stem, key, proof, explanation, wrong?, figure?, table? }.
//   key:   the answer text for choices, or a number for a typed answer
//   wrong: [[text, why], ...], the most tempting mistake first; omit for grid-ins
//   proof: true when the second method agrees

export const templates = [
  // ---------- Algebra ----------
  {
    id: "one-var-solve",
    skillId: "math-linear-equations-one",
    difficulty: "easy",
    make(r) {
      const [a, b, x] = [r.int(2, 6), r.nonzero(-6, 6), r.nonzero(-7, 9)];
      const d = r.int(1, a - 1 || 1);
      if (a === d) redraw();
      const c = r.nonzero(-9, 9);
      const e = a * (x + b) + c - d * x;
      const k = r.int(2, 5);
      return {
        stem: `If ${a}(x ${plus(b)}) ${plus(c)} = ${line(d, e)}, what is the value of ${k}x?`,
        key: k * x,
        proof: same(a * (x + b) + c, d * x + e),
        explanation: `Distribute: ${line(a, a * b + c)} = ${line(d, e)}. Subtract ${co(d, "x")} and ${n(a * b + c)} from both sides: ${co(a - d, "x")} = ${n(e - a * b - c)}${a - d === 1 ? "" : `, so x = ${n(x)}`}. The question asks for ${k}x, which is ${n(k * x)}.`,
      };
    },
  },
  {
    id: "one-var-infinite",
    skillId: "math-linear-equations-one",
    difficulty: "hard",
    make(r) {
      const [a, b, c] = [r.int(2, 7), r.nonzero(-8, 8), r.nonzero(-9, 9)];
      const k = a * b + c;
      if (new Set([k, b + c, a * b, a * b - c, a + c]).size < 5) redraw();
      return {
        stem: `${a}(x ${plus(b)}) ${plus(c)} = ${a}x + k\n\nIn the equation shown, k is a constant. The equation has infinitely many solutions. What is the value of k?`,
        key: n(k),
        wrong: [
          [
            n(b + c),
            `This forgets to distribute the ${a} to ${n(b)} before adding ${n(c)}.`,
          ],
          [
            n(a * b),
            `This stops after distributing and leaves out the constant ${n(c)}.`,
          ],
          [n(a * b - c), `This subtracts ${n(c)} where the left side adds it.`],
        ],
        proof: [-3, 0, 8].every((x) => same(a * (x + b) + c, a * x + k)),
        explanation: `An equation has infinitely many solutions when both sides are identical. The left side is ${line(a, k)}, and the right side is ${a}x + k, so k = ${n(k)}.`,
      };
    },
  },
  {
    id: "two-var-perpendicular",
    skillId: "math-linear-equations-two",
    difficulty: "medium",
    make(r) {
      const p = r.int(1, 5);
      const q = r.int(2, 7);
      if (gcd(p, q) !== 1 || p === q) redraw();
      const b = r.nonzero(-8, 8);
      const x0 = p * r.pick([1, 2, 3, -1, -2]);
      const c = r.nonzero(-7, 7);
      const y0 = (-q * x0) / p + c;
      if (c === y0 || c === -y0 || y0 === 0) redraw();
      return {
        stem: `Line k is defined by y = (${p}/${q})x ${plus(b)}. Line j is perpendicular to line k in the xy-plane and passes through the point (${n(x0)}, ${n(y0)}). What is the slope of line j?`,
        key: frac(-q, p),
        wrong: [
          [
            frac(q, p),
            "This takes the reciprocal but does not change the sign, so the lines are not perpendicular.",
          ],
          [
            frac(p, q),
            "This is the slope of line k, so it describes a line parallel to line k.",
          ],
          [
            frac(-p, q),
            "This changes the sign but does not take the reciprocal of the slope.",
          ],
        ],
        proof: same((p / q) * (-q / p), -1),
        explanation: `Slopes of perpendicular lines are opposite reciprocals. Line k has slope ${p}/${q}, so line j has slope ${frac(-q, p)}. The point it passes through sets its intercept, not its slope.`,
      };
    },
  },
  {
    id: "two-var-context",
    skillId: "math-linear-equations-two",
    difficulty: "easy",
    make(r) {
      const [thing, one, two] = r.pick([
        ["A theater sold", "balcony tickets", "floor tickets"],
        ["A bakery sold", "muffins", "loaves of bread"],
        ["A club sold", "stickers", "T-shirts"],
        ["A farm stand sold", "jars of honey", "baskets of peaches"],
      ]);
      const [a, b] = [r.int(3, 9), r.int(10, 18)];
      const [x, y] = [r.int(12, 40), r.int(6, 25)];
      const total = a * x + b * y;
      return {
        stem: `${thing} x ${one} for $${a} each and y ${two} for $${b} each, for a total of $${commas(total)}. The equation ${a}x + ${b}y = ${total} represents this situation. If ${x} ${one} were sold, how many ${two} were sold?`,
        key: y,
        proof: same((total - a * x) / b, y),
        explanation: `Substitute x = ${x}: ${a}(${x}) + ${b}y = ${total}, so ${b}y = ${total} − ${a * x} = ${total - a * x}, and y = ${y}.`,
      };
    },
  },
  {
    id: "function-from-values",
    skillId: "math-linear-functions",
    difficulty: "medium",
    make(r) {
      const [m, b] = [r.nonzero(-6, 7), r.nonzero(-9, 12)];
      const start = r.int(1, 4);
      const step = r.int(2, 4);
      const xs = [start, start + step, start + 2 * step];
      const f = (x) => m * x + b;
      const first = f(xs[0]);
      if (new Set([b, first, -b, b + m]).size < 4 || m === 1) redraw();
      return {
        stem: `For the linear function f, the table shows three values of x and their corresponding values of f(x). Which equation defines f?`,
        table: {
          title: "Values of f",
          columns: ["x", "f(x)"],
          rows: xs.map((x) => [n(x), n(f(x))]),
          data: "illustrative",
        },
        key: `f(x) = ${line(m, b)}`,
        wrong: [
          [
            `f(x) = ${line(m, first)}`,
            `This uses the first value in the table, ${n(first)}, as the y-intercept, but that value belongs to x = ${xs[0]}, not x = 0.`,
          ],
          [
            `f(x) = ${line(m * step, b)}`,
            `This uses the change between rows, ${n(m * step)}, as the slope without dividing by the change in x, ${step}.`,
          ],
          [
            `f(x) = ${line(-m, b)}`,
            "This has the opposite slope, so the values would move in the wrong direction.",
          ],
        ],
        proof:
          xs.every((x) => same(m * x + b, f(x))) &&
          same((f(xs[2]) - first) / (xs[2] - xs[0]), m),
        explanation: `The slope is the change in f(x) divided by the change in x: ${n(f(xs[1]) - first)}/${step} = ${n(m)}. Then f(${xs[0]}) = ${n(first)} gives ${n(first)} = ${n(m)}(${xs[0]}) + b, so b = ${n(b)}.`,
      };
    },
  },
  {
    id: "function-interpret",
    skillId: "math-linear-functions",
    difficulty: "easy",
    make(r) {
      const context = r.pick([
        {
          text: (a, b) =>
            `The function V(t) = ${b} − ${a}t gives the estimated number of liters of water left in a tank t minutes after a valve is opened.`,
          rate: (a) => `The tank loses about ${a} liters of water each minute.`,
          start: (a) => `The tank held about ${a} liters when the valve was opened.`,
          time: (a) => `The tank takes about ${a} minutes to empty.`,
          rise: (a) => `The tank gains about ${a} liters of water each minute.`,
        },
        {
          text: (a, b) =>
            `The function H(t) = ${b} − ${a}t gives the estimated height, in meters, of a hot-air balloon t minutes after it begins to descend.`,
          rate: (a) => `The balloon descends about ${a} meters each minute.`,
          start: (a) =>
            `The balloon was about ${a} meters high when it began to descend.`,
          time: (a) => `The balloon takes about ${a} minutes to reach the ground.`,
          rise: (a) => `The balloon climbs about ${a} meters each minute.`,
        },
        {
          text: (a, b) =>
            `The function P(t) = ${b} − ${a}t gives the estimated number of pages left in a reader's book after t days.`,
          rate: (a) => `The reader finishes about ${a} pages each day.`,
          start: (a) => `The book has about ${a} pages in all.`,
          time: (a) => `The reader takes about ${a} days to finish the book.`,
          rise: (a) => `The number of pages left grows by about ${a} each day.`,
        },
      ]);
      const a = r.int(12, 38);
      const b = a * r.int(12, 24);
      return {
        stem: `${context.text(a, b)} What is the best interpretation of ${a} in this context?`,
        key: context.rate(a),
        wrong: [
          [
            context.start(a),
            `The starting amount is the constant, ${b}, the value when t = 0.`,
          ],
          [
            context.time(a),
            `The time to reach 0 is ${b} ÷ ${a} = ${b / a}, which is not the coefficient itself.`,
          ],
          [
            context.rise(a),
            "The minus sign in front of the term means the amount goes down, not up.",
          ],
        ],
        proof: same(b - a * 6 - (b - a * 5), -a),
        explanation: `The coefficient of t is the change for each 1-unit increase in t. Here the output falls by ${a} every time t goes up by 1.`,
      };
    },
  },
  {
    id: "system-sum",
    skillId: "math-linear-systems",
    difficulty: "medium",
    make(r) {
      const [x, y] = [r.nonzero(-6, 9), r.nonzero(-6, 9)];
      const [a, b] = [r.int(2, 6), r.int(1, 5)];
      const [c, d] = [r.int(1, 5), r.int(2, 6)];
      if (a + c !== b + d || a * d === b * c) redraw();
      const [e, f] = [a * x + b * y, c * x + d * y];
      return {
        stem: `${co(a, "x")} + ${co(b, "y")} = ${n(e)}\n${co(c, "x")} + ${co(d, "y")} = ${n(f)}\n\nThe solution to the given system of equations is (x, y). What is the value of x + y?`,
        key: x + y,
        proof: same((e + f) / (a + c), x + y) && same(a * x + b * y, e),
        explanation: `Add the equations: ${a + c}x + ${b + d}y = ${n(e + f)}. Every coefficient is ${a + c}, so divide both sides by ${a + c}: x + y = ${n(x + y)}. Solving for x and y separately also works (x = ${n(x)}, y = ${n(y)}), but it takes longer.`,
      };
    },
  },
  {
    id: "system-none",
    skillId: "math-linear-systems",
    difficulty: "hard",
    make(r) {
      const [a, b] = [r.int(2, 7), r.int(2, 7)];
      const scale = r.int(2, 5);
      const c = r.nonzero(-9, 9);
      const d = r.nonzero(-9, 9);
      if (a === b || d === c * scale) redraw();
      const k = a * scale;
      const wrongs = [b * scale, a, -k];
      if (new Set([k, ...wrongs]).size < 4) redraw();
      return {
        stem: `${a}x + ${b}y = ${n(c)}\nkx + ${b * scale}y = ${n(d)}\n\nIn the given system of equations, k is a constant. If the system has no solution, what is the value of k?`,
        key: n(k),
        wrong: [
          [
            n(-k),
            "This has the right size but the wrong sign, which gives lines with opposite slopes that do cross.",
          ],
          [
            n(a),
            `This copies the coefficient ${a}, but the y-coefficient was multiplied by ${scale}, so the x-coefficient must be too.`,
          ],
          [
            n(b * scale),
            "This matches k to the coefficient of y in the same equation, which does not make the lines parallel.",
          ],
        ],
        proof: same(a / b, k / (b * scale)) && !same(c / b, d / (b * scale)),
        explanation: `No solution means the lines are parallel and different. The y-coefficient went from ${b} to ${b * scale}, a factor of ${scale}, so the x-coefficient must also grow by ${scale}: k = ${a}(${scale}) = ${k}. The constants do not follow that factor, so the lines never meet.`,
      };
    },
  },
  {
    id: "inequality-budget",
    skillId: "math-linear-inequalities",
    difficulty: "medium",
    make(r) {
      const [setup, unit] = r.pick([
        ["A school can spend at most", "microscopes"],
        ["A library can spend at most", "chairs"],
        ["A community garden can spend at most", "raised beds"],
        ["A robotics team can spend at most", "motors"],
      ]);
      const price = r.pick([14, 18, 23, 26, 32, 37]);
      const ship = r.int(15, 60);
      const most = r.int(9, 28);
      const budget = price * most + ship + r.int(2, price - 2);
      return {
        stem: `${setup} $${commas(budget)} on ${unit}. Each one costs $${price}, and there is a single delivery charge of $${ship} for the whole order. What is the greatest number of ${unit} that can be ordered?`,
        key: most,
        proof: price * most + ship <= budget && price * (most + 1) + ship > budget,
        explanation: `If m is the number ordered, ${price}m + ${ship} ≤ ${budget}, so ${price}m ≤ ${budget - ship} and m ≤ ${n(Math.round(((budget - ship) / price) * 100) / 100)}. Only whole items can be ordered, and rounding up would go over budget, so the most is ${most}.`,
      };
    },
  },
  {
    id: "inequality-point",
    skillId: "math-linear-inequalities",
    difficulty: "medium",
    make(r) {
      const [m1, b1] = [r.pick([1, 2, 3]), r.int(-5, 1)];
      const [m2, b2] = [-r.pick([1, 2]), r.int(5, 10)];
      const inFirst = ([x, y]) => y > m1 * x + b1;
      const inSecond = ([x, y]) => y < m2 * x + b2;
      const points = [];
      for (let x = -4; x <= 6; x += 1)
        for (let y = -8; y <= 12; y += 1) points.push([x, y]);
      const mixed = r.shuffle(points);
      const right = mixed.find((point) => inFirst(point) && inSecond(point));
      const onlyFirst = mixed.find((point) => inFirst(point) && !inSecond(point));
      const onlySecond = mixed.find((point) => !inFirst(point) && inSecond(point));
      const edge = [0, b1];
      if (
        !right ||
        right[0] === 0 ||
        (edge[0] === onlySecond[0] && edge[1] === onlySecond[1])
      )
        redraw();
      const show = ([x, y]) => `(${n(x)}, ${n(y)})`;
      return {
        stem: `y > ${line(m1, b1)}\ny < ${line(m2, b2)}\n\nWhich point (x, y) is a solution to the given system of inequalities in the xy-plane?`,
        key: show(right),
        wrong: [
          [
            show(onlyFirst),
            `This satisfies the first inequality, but ${n(onlyFirst[1])} is not less than ${n(m2 * onlyFirst[0] + b2)}.`,
          ],
          [
            show(onlySecond),
            `This satisfies the second inequality, but ${n(onlySecond[1])} is not greater than ${n(m1 * onlySecond[0] + b1)}.`,
          ],
          [
            show(edge),
            "This point lies on the first boundary line, and “>” does not include the boundary.",
          ],
        ],
        proof:
          right[1] - m1 * right[0] > b1 &&
          right[1] - m2 * right[0] < b2 &&
          [onlyFirst, onlySecond, edge].every(
            (point) => !(inFirst(point) && inSecond(point)),
          ),
        explanation: `Test each point in both inequalities. For ${show(right)}: ${n(right[1])} > ${n(m1 * right[0] + b1)} and ${n(right[1])} < ${n(m2 * right[0] + b2)}, so both are true.`,
      };
    },
  },
  // ---------- Advanced Math ----------
  {
    id: "expression-product",
    skillId: "math-equivalent-expressions",
    difficulty: "easy",
    make(r) {
      const [a, b, d] = [r.int(2, 5), r.nonzero(-7, 7), r.nonzero(-7, 7)];
      const middle = a * d + b;
      const last = b * d;
      if (!middle || middle === b + d || middle === -(b + d) || last === b + d) redraw();
      return {
        stem: `Which expression is equivalent to (${line(a, b)})(${line(1, d)})?`,
        key: quad(a, middle, last),
        wrong: [
          [
            quad(a, b + d, last) === quad(a, middle, last)
              ? redraw()
              : quad(a, b + d, last),
            `This adds ${n(b)} and ${n(d)} for the middle term but forgets to multiply ${n(d)} by the ${a} in ${a}x.`,
          ],
          [
            quad(a, 0, last),
            "This multiplies only the first terms and the last terms, leaving out the two middle products.",
          ],
          [
            quad(a, middle, -last),
            `This has the wrong sign on the last term; (${n(b)})(${n(d)}) = ${n(last)}.`,
          ],
        ],
        proof: [-2, 1, 3].every((x) =>
          same((a * x + b) * (x + d), a * x * x + middle * x + last),
        ),
        explanation: `Multiply every pair: ${a}x · x = ${co(a, "x²")}, then ${a}x(${n(d)}) + (${n(b)})(x) = ${co(middle, "x")}, and (${n(b)})(${n(d)}) = ${n(last)}.`,
      };
    },
  },
  {
    id: "expression-rational-exponent",
    skillId: "math-equivalent-expressions",
    difficulty: "medium",
    make(r) {
      const root = r.pick([3, 4, 5]);
      const power = r.pick([2, 3, 4, 5, 7]);
      if (gcd(root, power) !== 1) redraw();
      const sup = { 2: "²", 3: "³", 4: "⁴", 5: "⁵", 7: "⁷" };
      const radical = { 2: "√", 3: "∛", 4: "∜", 5: "⁵√" };
      const letter = r.pick(["x", "y", "m"]);
      return {
        stem: `Which expression is equivalent to ${letter}^(${power}/${root}), where ${letter} > 0?`,
        key: `${radical[root]}(${letter}${sup[power]})`,
        wrong: [
          [
            power <= 5
              ? `${radical[power]}(${letter}${sup[root]})`
              : `√(${letter}${sup[root]})`,
            "This swaps the roles of the two numbers; the denominator gives the root.",
          ],
          [
            `${letter}${sup[power]}/${root}`,
            `This divides by ${root} instead of taking a root.`,
          ],
          [
            `${radical[root]}(${power}${letter})`,
            `This multiplies ${letter} by ${power} instead of raising it to that power.`,
          ],
        ],
        proof: same(1.7 ** (power / root), (1.7 ** power) ** (1 / root)),
        explanation: `In a fractional exponent, the numerator is the power and the denominator is the root, so ${letter}^(${power}/${root}) is the ${root === 3 ? "cube" : root === 4 ? "fourth" : "fifth"} root of ${letter}${sup[power]}.`,
      };
    },
  },
  {
    id: "quadratic-solution",
    skillId: "math-nonlinear-equations",
    difficulty: "medium",
    make(r) {
      const [p, q] = [r.int(-9, 9), r.int(-9, 9)];
      if (!p || !q || p === q || p === -q) redraw();
      const [b, c] = [-(p + q), p * q];
      const big = Math.max(p, q);
      if (big <= 0) redraw();
      return {
        stem: `x² ${b < 0 ? "−" : "+"} ${co(Math.abs(b), "x")} ${plus(c)} = 0\n\nWhat is the positive ${Math.min(p, q) > 0 ? "solution that is greater" : "solution"} to the given equation?`.replace(
          "positive solution that is greater",
          "greater solution",
        ),
        key: big,
        proof:
          same(big * big + b * big + c, 0) &&
          same((-b + Math.sqrt(b * b - 4 * c)) / 2, big),
        explanation: `Find two numbers that multiply to ${n(c)} and add to ${n(b)}: ${n(-p)} and ${n(-q)}. So ${factor(p)}${factor(q)} = 0, and the solutions are ${n(p)} and ${n(q)}. The one asked for is ${n(big)}.`,
      };
    },
  },
  {
    id: "quadratic-one-solution",
    skillId: "math-nonlinear-equations",
    difficulty: "hard",
    make(r) {
      const a = r.pick([1, 2, 3, 4]);
      const half = r.int(2, 7);
      const b = -2 * a * half;
      const c = a * half * half;
      const wrongs = [b * b, 2 * a * half, half];
      if (new Set([c, ...wrongs]).size < 4) redraw();
      return {
        stem: `${co(a, "x²")} − ${-b}x + c = 0\n\nIn the given equation, c is a constant. The equation has exactly one distinct real solution. What is the value of c?`,
        key: String(c),
        wrong: [
          [
            String(half),
            "This is the solution to the equation, x, not the value of the constant c.",
          ],
          [
            String(b * b),
            "This is b² from the discriminant; it still has to be divided by 4a.",
          ],
          [
            String(2 * a * half),
            "This matches c to the size of the middle coefficient, which does not make the discriminant 0.",
          ],
        ],
        proof: same(b * b - 4 * a * c, 0) && same(a * half * half + b * half + c, 0),
        explanation: `Exactly one real solution means the discriminant is 0: b² − 4ac = 0. Here (${n(b)})² − 4(${a})c = 0, so ${b * b} = ${4 * a}c and c = ${c}.`,
      };
    },
  },
  {
    id: "system-line-parabola",
    skillId: "math-nonlinear-equations",
    difficulty: "hard",
    make(r) {
      const h = r.nonzero(-5, 5);
      const m = r.pick([2, 4, 6, -2, -4]);
      const b = -2 * h + m;
      const c = r.int(-6, 12);
      const k = c - h * h;
      if (b === 0) redraw();
      return {
        stem: `y = ${quad(1, b, c)}\ny = ${co(m, "x")} + k\n\nIn the given system, k is a constant. The graphs of the equations in the xy-plane intersect at exactly one point. What is the value of k?`,
        key: k,
        proof: same((b - m) ** 2 - 4 * (c - k), 0) && same(h * h + b * h + c, m * h + k),
        explanation: `Set the two sides equal: x² ${plus(b - m).replace(/(\d+)$/, "$1x")} ${plus(c)} − k = 0. One intersection means the discriminant is 0: (${n(b - m)})² − 4(${n(c)} − k) = 0, so ${n(c)} − k = ${h * h} and k = ${n(k)}.`,
      };
    },
  },
  {
    id: "quadratic-vertex",
    skillId: "math-nonlinear-functions",
    difficulty: "medium",
    make(r) {
      const [a, h, k] = [r.pick([1, 2, 3]), r.nonzero(-6, 6), r.nonzero(-20, 20)];
      const [b, c] = [-2 * a * h, a * h * h + k];
      if (h === k || c === k || c === 0) redraw();
      return {
        stem: `f(x) = ${quad(a, b, c)}\n\nWhat is the minimum value of the given function f?`,
        key: n(k),
        wrong: [
          [
            n(h),
            `This is the x-value where the minimum occurs, not the minimum value f(${n(h)}).`,
          ],
          [n(c), "This is f(0), the y-intercept, which is not the lowest point."],
          [
            n(k === -c ? k * 2 : -k),
            "This has the wrong sign, a slip when completing the square.",
          ],
        ],
        proof:
          same(a * h * h + b * h + c, k) &&
          [h - 1, h + 1].every((x) => a * x * x + b * x + c > k),
        explanation: `The minimum is at x = −b/(2a) = ${n(-b)}/${2 * a} = ${n(h)}. Then f(${n(h)}) = ${n(k)}. In vertex form, f(x) = ${a === 1 ? "" : a}(x ${plus(-h)})² ${plus(k)}.`,
      };
    },
  },
  {
    id: "exponential-model",
    skillId: "math-nonlinear-functions",
    difficulty: "medium",
    make(r) {
      const [what, unit] = r.pick([
        ["The number of members of an online chess club", "years"],
        ["The number of bacteria in a sample", "hours"],
        ["The value, in dollars, of a collectible coin", "years"],
        ["The number of trees infected by a fungus", "months"],
      ]);
      const start = r.pick([120, 250, 400, 640, 850, 1500]);
      const rate = r.pick([4, 6, 8, 12, 15, 20, 30]);
      const up = r.chance(0.6);
      const base = n(1 + (up ? 1 : -1) * (rate / 100));
      const letter = r.pick(["N", "f", "P"]);
      const choice = (first, second) => `${letter}(t) = ${first}(${second})ᵗ`;
      return {
        stem: `${what} is ${commas(start)} at time t = 0 and ${up ? "increases" : "decreases"} by ${rate}% every ${unit.slice(0, -1)}. Which function ${letter} models this situation, where t is the number of ${unit}?`,
        key: choice(start, base),
        wrong: [
          [
            choice(start, n(rate / 100)),
            `A base of ${n(rate / 100)} would keep only ${rate}% each ${unit.slice(0, -1)} instead of ${up ? "adding" : "removing"} ${rate}%.`,
          ],
          [
            choice(start, n(1 + (up ? -1 : 1) * (rate / 100))),
            `This base makes the amount ${up ? "shrink" : "grow"} by ${rate}% instead.`,
          ],
          [choice(base, start), "This swaps the starting amount and the growth factor."],
        ],
        proof: same(start * Number(base), start + ((up ? 1 : -1) * start * rate) / 100),
        explanation: `After each ${unit.slice(0, -1)}, ${up ? `100% + ${rate}%` : `100% − ${rate}%`} = ${up ? 100 + rate : 100 - rate}% of the amount remains, a factor of ${base}. Start with ${start} and multiply by ${base} t times.`,
      };
    },
  },
  // ---------- Problem-Solving and Data Analysis ----------
  {
    id: "rate-convert",
    skillId: "math-ratios-rates",
    difficulty: "medium",
    make(r) {
      const [who, small, big, perBig] = r.pick([
        ["A pump moves water", "gallons per minute", "gallons per hour", 60],
        ["A printer prints", "pages per minute", "pages per hour", 60],
        ["A conveyor belt moves", "feet per second", "feet per minute", 60],
        ["A cyclist rides", "meters per second", "meters per minute", 60],
      ]);
      const rate = r.pick([4, 5, 6, 7, 8, 9, 11, 12]) + r.pick([0, 0.5]);
      const key = rate * perBig;
      return {
        stem: `${who} at a constant rate of ${n(rate)} ${small}. What is this rate in ${big}?`,
        key,
        proof: same(key / perBig, rate),
        explanation: `Each ${big.split("per ")[1]} contains ${perBig} ${small.split("per ")[1]}s, so multiply: ${n(rate)} × ${perBig} = ${n(key)}.`,
      };
    },
  },
  {
    id: "scale-drawing",
    skillId: "math-ratios-rates",
    difficulty: "easy",
    make(r) {
      const [inches, feet] = [r.int(2, 4), r.int(5, 15)];
      const times = r.int(3, 9);
      if (gcd(inches, feet) !== 1) redraw();
      const [asked, key] = [inches * times, feet * times];
      return {
        stem: `On a floor plan, ${inches} inches represents ${feet} feet. A hallway is ${asked} inches long on the floor plan. What is the actual length, in feet, of the hallway?`,
        key,
        proof: same(asked / key, inches / feet),
        explanation: `${asked} inches is ${times} groups of ${inches} inches. Each group stands for ${feet} feet, so the hallway is ${times} × ${feet} = ${key} feet.`,
      };
    },
  },
  {
    id: "percent-successive",
    skillId: "math-percentages",
    difficulty: "hard",
    make(r) {
      const [first, second] = [
        r.pick([10, 20, 25, 30, 40]),
        r.pick([10, 20, 25, 30, 40, 50]),
      ];
      const net = (1 + first / 100) * (1 - second / 100);
      const change = Math.round((net - 1) * 1e6) / 1e4;
      const wrong = [first - second, -change, first + second];
      if (!change || new Set([change, ...wrong]).size < 4 || first === second) redraw();
      const words = (value) =>
        value > 0 ? `${n(value)}% greater than` : `${n(-value)}% less than`;
      return {
        stem: `The price of a jacket was increased by ${first}%, and the new price was then decreased by ${second}%. The final price is what percent greater or less than the original price?`,
        key: `${words(change)} the original`,
        wrong: [
          [
            `${words(first - second)} the original`,
            `This subtracts the percents, but the ${second}% is taken from the raised price, not the original.`,
          ],
          [
            `${words(-change)} the original`,
            "This has the right size but the wrong direction.",
          ],
          [
            `${words(first + second)} the original`,
            "This adds the two percents even though one is a decrease.",
          ],
        ],
        proof: same(100 * net - 100, change),
        explanation: `Multiply the factors: ${n(1 + first / 100)} × ${n(1 - second / 100)} = ${n(net)}. The final price is ${n(net * 100)}% of the original, so it is ${words(change)} it.`,
      };
    },
  },
  {
    id: "percent-reverse",
    skillId: "math-percentages",
    difficulty: "medium",
    make(r) {
      const off = r.pick([10, 15, 20, 25, 30, 35, 40]);
      const original = r.int(3, 24) * 20;
      const sale = (original * (100 - off)) / 100;
      if (!Number.isInteger(sale)) redraw();
      return {
        stem: `During a sale, the price of a tent is ${off}% less than its regular price. The sale price is $${sale}. What is the regular price, in dollars, of the tent?`,
        key: original,
        proof: same(original - (original * off) / 100, sale),
        explanation: `The sale price is ${100 - off}% of the regular price, so ${n((100 - off) / 100)}p = ${sale} and p = ${original}. Adding ${off}% to $${sale} does not undo the discount, because that ${off}% would be taken from a smaller number.`,
      };
    },
  },
  {
    id: "mean-missing",
    skillId: "math-one-variable-data",
    difficulty: "medium",
    make(r) {
      const count = r.int(4, 6);
      const mean = r.int(12, 40);
      const list = Array.from({ length: count - 1 }, () => mean + r.int(-9, 9));
      const missing = mean * count - list.reduce((sum, value) => sum + value, 0);
      if (missing < 2 || missing > 99 || list.includes(missing)) redraw();
      return {
        stem: `${list.join(", ")}, x\n\nThe mean of the ${count} numbers in the list is ${mean}. What is the value of x?`,
        key: missing,
        proof: same(
          [...list, missing].reduce((sum, value) => sum + value, 0) / count,
          mean,
        ),
        explanation: `A mean of ${mean} for ${count} numbers means the total is ${count} × ${mean} = ${count * mean}. The known numbers add to ${count * mean - missing}, so x = ${missing}.`,
      };
    },
  },
  {
    id: "outlier-effect",
    skillId: "math-one-variable-data",
    difficulty: "medium",
    make(r) {
      const base = r.int(20, 60);
      const list = [0, 1, 2, 2, 3, 4, 5].map((step) => base + step * r.pick([1, 1, 2]));
      list.sort((left, right) => left - right);
      const outlier = base + r.int(60, 120);
      const mean = (data) => data.reduce((sum, value) => sum + value, 0) / data.length;
      const median = (data) => {
        const sorted = [...data].sort((left, right) => left - right);
        const middle = Math.floor(sorted.length / 2);
        return sorted.length % 2
          ? sorted[middle]
          : (sorted[middle - 1] + sorted[middle]) / 2;
      };
      const next = [...list, outlier];
      const meanUp = mean(next) - mean(list);
      const medianUp = median(next) - median(list);
      if (meanUp < 4 * Math.max(medianUp, 0.5)) redraw();
      return {
        stem: `Data set A: ${list.join(", ")}\n\nData set B is made of the values in data set A and the value ${outlier}. Compared with data set A, which measure of data set B increases by the greater amount?`,
        key: "The mean, because it uses the size of every value",
        wrong: [
          [
            "The median, because it uses the size of every value",
            "The median depends only on the middle position, so one extreme value barely moves it.",
          ],
          [
            "Neither, because only one value was added",
            `One value can matter: the mean rises from about ${n(Math.round(mean(list) * 10) / 10)} to about ${n(Math.round(mean(next) * 10) / 10)}.`,
          ],
          [
            "Both by the same amount, because the data sets overlap",
            `The median changes by ${n(medianUp)}, far less than the mean does.`,
          ],
        ],
        proof: meanUp > medianUp,
        explanation: `${outlier} is far above the other values. It pulls the total, and so the mean, up by about ${n(Math.round(meanUp * 10) / 10)}, while the middle of the ordered list moves by only ${n(medianUp)}.`,
      };
    },
  },
  {
    id: "best-fit-residual",
    skillId: "math-two-variable-data",
    difficulty: "medium",
    make(r) {
      const [xName, yName] = r.pick([
        ["Hours of sunlight", "Plant height (cm)"],
        ["Hours practiced", "Points scored"],
        ["Temperature (°C)", "Smoothies sold"],
      ]);
      const [m, b] = [r.int(2, 5), r.int(3, 12)];
      const offsets = r.shuffle([1, -1, 2, -2, 0, 1, -1]);
      const xs = [1, 2, 3, 4, 5, 6, 7];
      const at = r.int(2, 6);
      const gap = r.pick([3, 4, 5]);
      const points = xs.map((x, index) => [
        x,
        m * x + b + (x === at ? gap : offsets[index]),
      ]);
      const top = Math.ceil((m * 8 + b + 6) / 10) * 10;
      return {
        stem: `The scatterplot shows the relationship between two variables, and the line of best fit is y = ${m}x + ${b}. For the data point with x = ${at}, how much greater is the actual y-value than the y-value predicted by the line of best fit?`,
        figure: {
          type: "plot",
          alt: `Scatterplot of ${yName} against ${xName} with a line of best fit. Points: ${points.map(([x, y]) => `(${x}, ${y})`).join(", ")}.`,
          x: { min: 0, max: 8, step: 1, label: xName },
          y: { min: 0, max: top, step: top > 30 ? 5 : 2, label: yName },
          lines: [
            {
              points: [
                [0, b],
                [8, 8 * m + b],
              ],
            },
          ],
          points,
          note: `The point at x = ${at} is (${at}, ${m * at + b + gap}). Illustrative data.`,
        },
        key: gap,
        proof: same(points[at - 1][1] - (m * at + b), gap),
        explanation: `The line predicts ${m}(${at}) + ${b} = ${m * at + b}. The actual value is ${m * at + b + gap}, so it is ${m * at + b + gap} − ${m * at + b} = ${gap} greater.`,
      };
    },
  },
  {
    id: "conditional-table",
    skillId: "math-probability",
    difficulty: "medium",
    make(r) {
      const [rows, columns, title] = r.pick([
        [["Grade 9", "Grade 10"], ["Bus", "Car", "Walk"], "How students get to school"],
        [
          ["Morning", "Evening"],
          ["Fiction", "Science", "History"],
          "Library books borrowed",
        ],
        [["Adults", "Teens"], ["Swim", "Climb", "Paddle"], "Camp activity choices"],
      ]);
      const data = rows.map(() => columns.map(() => r.int(6, 30)));
      const [row, column] = [r.int(0, 1), r.int(0, 2)];
      const sum = (list) => list.reduce((total, value) => total + value, 0);
      const rowTotal = sum(data[row]);
      const columnTotal = data[0][column] + data[1][column];
      const all = sum(data.map(sum));
      const hit = data[row][column];
      const key = frac(hit, rowTotal);
      const wrong = [frac(hit, columnTotal), frac(hit, all), frac(rowTotal, all)];
      if (new Set([key, ...wrong]).size < 4) redraw();
      return {
        stem: `The table summarizes ${all} responses. If one response from the “${rows[row]}” group is selected at random, what is the probability that it is “${columns[column]}”?`,
        table: {
          title,
          columns: ["", ...columns, "Total"],
          rows: [
            ...rows.map((name, index) => [
              name,
              ...data[index].map(String),
              String(sum(data[index])),
            ]),
            [
              "Total",
              ...columns.map((_, index) => String(data[0][index] + data[1][index])),
              String(all),
            ],
          ],
          data: "illustrative",
        },
        key,
        wrong: [
          [
            wrong[0],
            `This divides by the “${columns[column]}” total, which answers the reversed question.`,
          ],
          [
            wrong[1],
            `This divides by all ${all} responses, but the selection is only from “${rows[row]}.”`,
          ],
          [
            wrong[2],
            `This is the chance that any response comes from “${rows[row]},” not the chance asked for.`,
          ],
        ],
        proof: same(hit / rowTotal, hit / all / (rowTotal / all)),
        explanation: `The selection is made only from the ${rowTotal} responses in “${rows[row]},” so that is the denominator. Of those, ${hit} are “${columns[column]}”: ${hit}/${rowTotal}${frac(hit, rowTotal) === `${hit}/${rowTotal}` ? "" : ` = ${key}`}.`,
      };
    },
  },
  {
    id: "sample-estimate",
    skillId: "math-inference",
    difficulty: "easy",
    make(r) {
      const sample = r.pick([50, 80, 120, 150, 200]);
      const share = r.pick([0.1, 0.2, 0.3, 0.4, 0.6, 0.7]);
      const hit = Math.round(sample * share);
      const population = sample * r.int(8, 40);
      const key = Math.round(population * share);
      if (key > 99999) redraw();
      const [place, trait] = r.pick([
        ["students at a university", "use the campus gym"],
        ["trees in a park", "are more than 20 years old"],
        ["residents of a town", "own a bicycle"],
      ]);
      return {
        stem: `A random sample of ${sample} of the ${commas(population)} ${place} found that ${hit} ${trait}. Based on the sample, what is the best estimate of the total number of ${place} who ${trait}?`.replace(
          "trees in a park who",
          "trees in the park that",
        ),
        key,
        proof: same(hit / sample, key / population),
        explanation: `In the sample, ${hit}/${sample} = ${n(share)}. A random sample should resemble the whole group, so estimate ${n(share)} × ${commas(population)} = ${commas(key)}.`,
      };
    },
  },
  {
    id: "margin-of-error",
    skillId: "math-inference",
    difficulty: "medium",
    tests: ["sat"],
    make(r) {
      const estimate = r.int(24, 71);
      const margin = r.int(2, 6);
      const [low, high] = [estimate - margin, estimate + margin];
      const topic = r.pick([
        "support building a new trail",
        "read a newspaper each week",
        "plan to vote on a parks measure",
      ]);
      return {
        stem: `A random sample of adults in a county was surveyed. Based on the sample, an estimated ${estimate}% of all adults in the county ${topic}, with an associated margin of error of ${margin}%. Which conclusion is best supported?`,
        key: `It is plausible that between ${low}% and ${high}% of all adults in the county ${topic}.`,
        wrong: [
          [
            `Exactly ${estimate}% of all adults in the county ${topic}.`,
            "A sample gives an estimate; the margin of error says the true value could differ.",
          ],
          [
            `The survey is wrong for ${margin}% of the adults who answered it.`,
            "Margin of error describes uncertainty in the estimate, not mistakes by the people surveyed.",
          ],
          [
            `It is plausible that between ${low}% and ${high}% of all adults in every other county ${topic}.`,
            "The sample came from one county, so the result cannot be extended to all counties.",
          ],
        ],
        proof: low + margin === estimate && high - margin === estimate,
        explanation: `Subtract and add the margin of error: ${estimate} − ${margin} = ${low} and ${estimate} + ${margin} = ${high}. Values in that interval are plausible for the population the sample was drawn from, all adults in the county.`,
      };
    },
  },
  // ---------- Geometry and Trigonometry ----------
  {
    id: "cylinder-volume",
    skillId: "math-area-volume",
    difficulty: "easy",
    make(r) {
      const [diameter, height] = [r.int(2, 7) * 2, r.int(3, 14)];
      const radius = diameter / 2;
      const key = radius * radius * height;
      const wrong = [diameter * diameter * height, 2 * radius * height, radius * height];
      if (new Set([key, ...wrong]).size < 4) redraw();
      return {
        stem: `A right circular cylinder has a base diameter of ${diameter} centimeters and a height of ${height} centimeters. What is the volume, in cubic centimeters, of the cylinder?`,
        key: `${key}π`,
        wrong: [
          [
            `${wrong[0]}π`,
            `This uses the diameter, ${diameter}, in place of the radius, ${radius}.`,
          ],
          [`${wrong[1]}π`, "This is 2πrh, the area of the curved side, not the volume."],
          [`${wrong[2]}π`, "This forgets to square the radius."],
        ],
        proof: same(Math.PI * (diameter / 2) ** 2 * height, key * Math.PI),
        explanation: `V = πr²h. The radius is half the diameter, ${radius}, so V = π(${radius})²(${height}) = ${key}π.`,
      };
    },
  },
  {
    id: "scale-area-volume",
    skillId: "math-area-volume",
    difficulty: "hard",
    make(r) {
      const k = r.int(2, 5);
      const area = r.int(3, 20) * 2;
      return {
        stem: `Rectangular prism B is similar to rectangular prism A. Each edge of prism B is ${k} times as long as the corresponding edge of prism A. The surface area of prism A is ${area} square inches. What is the surface area, in square inches, of prism B?`,
        key: String(area * k * k),
        wrong: [
          [
            String(area * k),
            `This multiplies by ${k} once, but area has two dimensions, so the factor is ${k}².`,
          ],
          [
            String(area * k ** 3),
            `This multiplies by ${k}³, the factor for volume, not surface area.`,
          ],
          [String(area + k * k), `This adds ${k * k} instead of multiplying by it.`],
        ],
        proof: same(2 * (k * 1 * k * 2 + k * 2 * k * 3 + k * 1 * k * 3), 22 * k * k),
        explanation: `When every length is multiplied by ${k}, every area is multiplied by ${k}² = ${k * k}. So the surface area is ${area} × ${k * k} = ${area * k * k}.`,
      };
    },
  },
  {
    id: "parallel-lines-angle",
    skillId: "math-lines-angles-triangles",
    difficulty: "medium",
    make(r) {
      const [a, x, c] = [r.int(2, 5), r.int(12, 24), r.int(2, 5)];
      const b = r.nonzero(-15, 20);
      const first = a * x + b;
      const d = 180 - first - c * x;
      if (first < 35 || first > 145 || first === 90 || !d || Math.abs(d) > 40) redraw();
      return {
        stem: `Two parallel lines are cut by a transversal. Two of the angles formed are same-side interior angles with measures (${line(a, b)})° and (${line(c, d)})°. What is the value of x?`,
        key: x,
        proof: same(a * x + b + c * x + d, 180),
        explanation:
          `Same-side interior angles add to 180° when the lines are parallel: ${line(a, b)} ${plus(c).replace(/(\d+)$/, "$1x")} ${plus(d)} = 180. So ${a + c}x ${plus(b + d)} = 180 and x = ${x}.`.replace(
            " + 0 = 180",
            " = 180",
          ),
      };
    },
  },
  {
    id: "similar-triangles",
    skillId: "math-lines-angles-triangles",
    difficulty: "medium",
    make(r) {
      const [ab, bc] = [r.int(4, 12), r.int(5, 14)];
      const k = r.pick([1.5, 2, 2.5, 3]);
      const [de, ef] = [ab * k, bc * k];
      if (ab === bc || !Number.isInteger(de) || !Number.isInteger(ef)) redraw();
      return {
        stem: `Triangle ABC is similar to triangle DEF, where A, B, and C correspond to D, E, and F, respectively. In these triangles, AB = ${ab}, BC = ${bc}, and DE = ${de}. What is the length of EF?`,
        key: ef,
        proof: same(ab / de, bc / ef),
        explanation: `Match corresponding sides: DE/AB = ${de}/${ab} = ${n(k)}, so triangle DEF is ${n(k)} times as large. EF corresponds to BC, so EF = ${bc} × ${n(k)} = ${ef}.`,
      };
    },
  },
  {
    id: "trig-ratio",
    skillId: "math-right-triangles-trig",
    difficulty: "easy",
    make(r) {
      const [short, long, hyp] = r.pick(TRIPLES);
      const k = r.int(1, 3);
      const name = r.pick(["sin", "cos", "tan"]);
      const ratios = { sin: [short, hyp], cos: [long, hyp], tan: [short, long] };
      const show = ([p, q]) => `${p}/${q}`;
      const said = {
        sin: "opposite over hypotenuse",
        cos: "adjacent over hypotenuse",
        tan: "opposite over adjacent",
      };
      const others = ["sin", "cos", "tan"].filter((entry) => entry !== name);
      return {
        stem: `In right triangle PQR, the right angle is at Q, PQ = ${long * k}, and QR = ${short * k}. What is the value of ${name} P?`,
        figure: {
          type: "shapes",
          alt: `Right triangle PQR with the right angle at Q, PQ = ${long * k}, and QR = ${short * k}.`,
          width: 8,
          height: 4.5,
          polygons: [
            {
              points: [
                [0.5, 0.4],
                [7.5, 0.4],
                [7.5, 4.1],
              ],
            },
          ],
          rightAngles: [
            {
              at: [7.5, 0.4],
              toward: [
                [0.5, 0.4],
                [7.5, 4.1],
              ],
            },
          ],
          labels: [
            { at: [0.05, 0.35], text: "P", italic: true },
            { at: [7.95, 0.3], text: "Q", italic: true },
            { at: [7.9, 4.35], text: "R", italic: true },
            { at: [4, -0.1], text: String(long * k) },
            { at: [8.05, 2.2], text: String(short * k) },
          ],
          note: "Note: Figure not drawn to scale.",
        },
        key: show(ratios[name]),
        wrong: [
          [show(ratios[others[0]]), `This is ${others[0]} P, ${said[others[0]]}.`],
          [show(ratios[others[1]]), `This is ${others[1]} P, ${said[others[1]]}.`],
          [
            show([...ratios[name]].reverse()),
            "This has the right two sides but flips the fraction.",
          ],
        ],
        proof: same(
          Math[name](Math.atan2(short, long)),
          ratios[name][0] / ratios[name][1],
        ),
        explanation: `The hypotenuse is PR = √(${long * k}² + ${short * k}²) = ${hyp * k}. From angle P, the opposite side is QR and the adjacent side is PQ. Then ${name} P is ${said[name]}: ${k > 1 ? `${ratios[name][0] * k}/${ratios[name][1] * k} = ` : ""}${show(ratios[name])}.`,
      };
    },
  },
  {
    id: "trig-complement",
    skillId: "math-right-triangles-trig",
    difficulty: "medium",
    make(r) {
      const [short, long, hyp] = r.pick(TRIPLES);
      const top = r.pick([short, long]);
      const other = top === short ? long : short;
      return {
        stem: `In triangle ABC, angle C is a right angle. If sin A = ${top}/${hyp}, what is the value of cos B?`,
        key: `${top}/${hyp}`,
        wrong: [
          [
            `${other}/${hyp}`,
            "This is cos A. Angles A and B are complementary, so cos B matches sin A.",
          ],
          [`${top}/${other}`, "This is tan A, which does not involve the hypotenuse."],
          [
            `${hyp}/${top}`,
            "This flips the ratio; a cosine can never be greater than 1.",
          ],
        ],
        proof: same(Math.cos(Math.PI / 2 - Math.asin(top / hyp)), top / hyp),
        explanation: `The side opposite A is also the side adjacent to B, and both ratios use the same hypotenuse. So sin A = cos B = ${top}/${hyp}. In general, sin x° = cos (90 − x)°.`,
      };
    },
  },
  {
    id: "circle-equation",
    skillId: "math-circles",
    difficulty: "hard",
    make(r) {
      const [h, k, radius] = [r.nonzero(-7, 7), r.nonzero(-7, 7), r.int(3, 9)];
      const constant = h * h + k * k - radius * radius;
      if (!constant) redraw();
      const term = (value, letter) =>
        `${value < 0 ? "−" : "+"} ${Math.abs(value)}${letter}`;
      return {
        stem: `x² ${term(-2 * h, "x")} + y² ${term(-2 * k, "y")} ${plus(constant)} = 0\n\nThe graph of the given equation in the xy-plane is a circle. What is the length of the circle's radius?`,
        key: radius,
        proof: same(
          (h + radius) ** 2 - 2 * h * (h + radius) + k * k - 2 * k * k + constant,
          0,
        ),
        explanation: `Move the constant and complete both squares: (x ${plus(-h)})² + (y ${plus(-k)})² = ${n(-constant)} + ${h * h} + ${k * k} = ${radius * radius}. The right side is r², so r = ${radius}.`,
      };
    },
  },
  {
    id: "arc-length",
    skillId: "math-circles",
    difficulty: "medium",
    make(r) {
      const [p, q] = r.pick([
        [1, 6],
        [1, 4],
        [1, 3],
        [2, 5],
        [3, 8],
        [5, 12],
      ]);
      const degrees = (360 * p) / q;
      const around = q * r.int(3, 9);
      const arc = (around * p) / q;
      return {
        stem: `A circle has center O and a circumference of ${around} inches. Points A and B lie on the circle, and central angle AOB measures ${degrees}°. What is the length, in inches, of minor arc AB?`,
        key: arc,
        proof: same((degrees / 360) * around, arc),
        explanation: `An arc is the same fraction of the circumference as its angle is of 360°. Here ${degrees}/360 = ${p}/${q}, so the arc is ${p}/${q} × ${around} = ${arc} inches.`,
      };
    },
  },
];

// ---------- Building one question ----------

// Every form a student could type for a whole number or short decimal.
function acceptedForms(value) {
  if (Number.isInteger(value)) return [String(value)];
  const text = String(Math.abs(value));
  const sign = value < 0 ? "-" : "";
  const places = text.split(".")[1].length;
  const scale = 10 ** places;
  const divisor = gcd(Math.round(Math.abs(value) * scale), scale);
  const fraction = `${Math.round(Math.abs(value) * scale) / divisor}/${scale / divisor}`;
  const forms = [`${sign}${text}`];
  if (text.startsWith("0.")) forms.push(`${sign}${text.slice(1)}`);
  if (fraction.length <= 5) forms.push(`${sign}${fraction}`);
  return forms;
}

const templateById = new Map(templates.map((template) => [template.id, template]));

export const templatesFor = (skillId, testId = "") =>
  templates.filter(
    (template) =>
      template.skillId === skillId &&
      (!testId || !template.tests || template.tests.includes(testId)),
  );

export function generateItem(templateId, seed, skill = {}) {
  const template = templateById.get(templateId);
  if (!template) return null;
  for (let attempt = 0; attempt < 400; attempt += 1) {
    const random = createRandom(`${templateId}:${seed}:${attempt}`);
    let made;
    try {
      made = template.make(random);
    } catch (error) {
      if (error instanceof Redraw) continue;
      throw error;
    }
    const base = {
      schemaVersion: 1,
      id: `gen-${templateId}-${seed}`,
      templateId,
      seed,
      generated: true,
      skillId: template.skillId,
      skillTitle: skill.title || "",
      sectionId: "math",
      domainId: skill.domainId || "",
      tests: template.tests || ["psat89", "psat10", "psatnmsqt", "sat"],
      difficulty: template.difficulty,
      stem: made.stem,
      explanation: made.explanation,
      proof: made.proof,
      ...(made.table ? { table: made.table } : {}),
      ...(made.figure ? { figure: made.figure } : {}),
    };
    if (!made.wrong)
      return { ...base, format: "grid-in", acceptedAnswers: acceptedForms(made.key) };
    const options = random.shuffle([
      { text: made.key, key: true },
      ...made.wrong.map(([text, why], index) => ({ text, why, near: index === 0 })),
    ]);
    if (new Set(options.map((option) => option.text)).size < 4) continue;
    const idOf = (test) => CHOICE_IDS[options.findIndex(test)];
    return {
      ...base,
      format: "single-select",
      choices: options.map((option, index) => ({
        id: CHOICE_IDS[index],
        text: option.text,
      })),
      answer: idOf((option) => option.key),
      nearMiss: idOf((option) => option.near),
      rationales: Object.fromEntries(
        options
          .map((option, index) => [CHOICE_IDS[index], option.why])
          .filter(([, why]) => why),
      ),
    };
  }
  return null;
}

// A new question for a skill, moving through its templates in turn.
export function generateForSkill(
  skill,
  testId,
  { round = 0, random = Math.random } = {},
) {
  const options = templatesFor(skill.id, testId);
  if (!options.length) return null;
  const seed = Math.floor(random() * 1e9);
  return generateItem(options[round % options.length].id, seed, skill);
}
