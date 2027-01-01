import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  METHOD_ROUND,
  buildMethodRound,
  createMethodDrill,
  overlap,
} from "../docs/app/test-prep/methods.js";
import { createRandom } from "../docs/app/test-prep/random.js";

const read = async (path) =>
  JSON.parse(
    await readFile(new URL(`../docs/generated/${path}`, import.meta.url), "utf8"),
  );
const { items } = await read("test-prep/banks/math.json");
const { guides } = await read("test-prep/guides.json");
const { tests } = await read("test-prep/index.json");

const skillsOf = (entry) =>
  entry.sections
    .flatMap((section) => section.domains.flatMap((domain) => domain.skills))
    .map((skill) => ({
      ...skill,
      sectionId: skill.id.startsWith("math-") ? "math" : "rw",
    }));

test("every round offers one clearly right kind among four", () => {
  for (const entry of tests) {
    const available = items.filter((item) => item.tests.includes(entry.id));
    for (let seed = 0; seed < 40; seed += 1) {
      const round = buildMethodRound(
        available,
        skillsOf(entry),
        createRandom(`${entry.id}-${seed}`),
      );
      assert.equal(round.length, METHOD_ROUND);
      assert.equal(new Set(round.map(({ item }) => item.id)).size, METHOD_ROUND);
      for (const { item, skill, choices } of round) {
        assert.equal(item.skillId, skill.id);
        assert.equal(new Set(choices.map((choice) => choice.id)).size, 4);
        assert.ok(choices.includes(skill));
        for (const a of choices)
          for (const b of choices) if (a !== b) assert.ok(!overlap(a.id, b.id));
      }
    }
  }
});

test("neighboring questions are of different kinds", () => {
  const round = buildMethodRound(items, skillsOf(tests.at(-1)), createRandom("x"));
  assert.equal(new Set(round.map(({ skill }) => skill.id)).size, METHOD_ROUND);
});

test("the page does not show the clue or first move before a choice", () => {
  const drill = createMethodDrill({ test: tests.at(-1), items, guides, seed: "y" });
  const html = drill.page();
  assert.match(html, /Identify it without solving/);
  assert.doesNotMatch(html, /First move/);
});
