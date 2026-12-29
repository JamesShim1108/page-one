import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

import { parseNotation } from "../docs/app/math/notation.js";
import { mathSource, parseMath } from "../docs/app/math/typeset.js";

const kinds = (text) =>
  parseMath(text)
    .filter((node) => typeof node !== "string")
    .map((node) => node.type);

test("fractions, exponents, and roots are found in a line of text", () => {
  const [quotient, rest] = parseMath("(x² − 9)/(x + 3), where x > 0");
  assert.deepEqual(quotient.top.inside, ["x² − 9"]);
  assert.deepEqual(quotient.bottom.inside, ["x + 3"]);
  assert.equal(rest, ", where x > 0");
  assert.deepEqual(kinds("e^(2x)/2 + √2/2 − π/6"), ["fraction", "fraction", "fraction"]);
  assert.deepEqual(kinds("800(1/2)^(x/3)"), ["group", "power"]);
  assert.deepEqual(kinds("√(x + 1) and ∛8"), ["root", "root"]);
  assert.deepEqual(kinds("(−b + 1) / (2a) and x⁵ / x²"), ["fraction", "fraction"]);
  assert.deepEqual(kinds("dy/dx = d/dx [x²]"), ["fraction", "fraction"]);
  assert.deepEqual(kinds("(log_a x)/(log_a b)"), ["fraction"]);
});

test("letters after an underscore are set below the line", () => {
  assert.deepEqual(parseMath("v_y = 10"), [
    "v",
    { type: "index", source: undefined, inside: ["y"] },
    " = 10",
  ]);
  assert.deepEqual(kinds("ΔU_g + K_i = F_net"), ["index", "index", "index"]);
  assert.deepEqual(kinds("tan θ = v_y/v_x"), ["fraction"]);
  assert.deepEqual(kinds("a = F_net/m"), ["fraction"]);
  assert.deepEqual(kinds("F_f = μ_kF_N and I_cmω²"), [
    "index",
    "index",
    "index",
    "index",
  ]);
  assert.deepEqual(kinds("a snake_case name"), []);
  for (const line of ["v_x² + v_y²", "μ_s F_N ≥ F_f", "τ_net/I"])
    assert.equal(mathSource(parseMath(line)), line);
});

test("factorials and series terms stay inside their fractions", () => {
  const [term] = parseMath("xⁿ/n!");
  assert.deepEqual(term.bottom.inside, ["n!"]);
  const [odd] = parseMath("x²ⁿ⁺¹/(2n + 1)!");
  assert.deepEqual(odd.bottom.inside, ["(2n + 1)!"]);
  const [coefficient] = parseMath("f⁽ⁿ⁾(a)/n!");
  assert.deepEqual(coefficient.top.inside, ["f⁽ⁿ⁾(a)"]);
  assert.deepEqual(kinds("|aₙ₊₁/aₙ| and (n + 1)!/n!"), ["fraction", "fraction"]);
  const [third] = parseMath("f‴(a)/3!");
  assert.deepEqual(third.top.inside, ["f‴(a)"]);
  const [plain, bound] = parseMath("at most M|x − a|ⁿ⁺¹/(n + 1)!");
  assert.equal(plain, "at most ");
  assert.deepEqual(bound.top.inside, ["M|x − a|ⁿ⁺¹"]);
  assert.deepEqual(kinds("That was fast! And/or slow!"), []);
});

test("lines with two readings, units, and words keep their slash", () => {
  for (const text of [
    "sin x/2",
    "1/2(x + 1)",
    "3/4x",
    "and/or",
    "Home / Courses / SAT (new)",
    "4 / 10",
    "9.8 m/s²",
    "g/mol",
    "198.7 J/(mol·K)",
    "4.18 J/(g·°C)",
    "3/4/2026",
    "September 11, or 9/11",
    "Use a fraction such as 7/2.",
    "the PSAT 8/9 and the SAT",
    "https://example.com/a/1",
  ])
    assert.deepEqual(kinds(text), [], text);
});

test("typesetting never loses a character of the built content", () => {
  const files = (folder) =>
    readdirSync(folder).flatMap((name) => {
      const path = join(folder, name);
      if (statSync(path).isDirectory()) return files(path);
      return path.endsWith(".json") ? [path] : [];
    });
  let fractions = 0;
  const check = (value) => {
    if (typeof value === "string") {
      if (!/[/^√∛_]/.test(value)) return;
      const nodes = parseMath(value);
      assert.equal(mathSource(nodes), value);
      fractions += nodes.filter((node) => node.type === "fraction").length;
    } else if (value && typeof value === "object") Object.values(value).forEach(check);
  };
  for (const file of files("docs/generated"))
    check(JSON.parse(readFileSync(file, "utf8")));
  assert.ok(fractions > 2000, `${fractions} fractions`);
});

test("limits written without brackets are set in the same way", () => {
  const [limit, rest] = parseNotation("lim x→2⁺ (x + 1)");
  assert.equal(limit.low, "x→2⁺");
  assert.equal(limit.spoken, "the limit as x approaches 2⁺ of ");
  assert.equal(rest, "(x + 1)");
});
