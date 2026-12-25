import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  createProgressStore,
  DAY,
  dueIds,
  emptyProgress,
  missedIds,
  readProgress,
  recordAnswer,
  reviewDelay,
  missReasonCounts,
  setMissReason,
  skillLevel,
  usualPace,
} from "../docs/app/test-prep/progress.js";
import { testPrepTestPage } from "../docs/app/test-prep/views.js";
import { buildSmartSet, interleave } from "../docs/app/test-prep/smart-set.js";
import {
  generateItem,
  templates,
  templatesFor,
} from "../docs/app/test-prep/generators.js";
import { checkResponse, gridInEntryProblem } from "../docs/app/test-prep/engine.js";
import { initialLab, labs } from "../docs/app/test-prep/labs.js";
import { pickStep } from "../docs/app/test-prep/skill.js";
import { createRandom } from "../docs/app/test-prep/random.js";
import { requiredGridInForms, R } from "../scripts/lib/test-prep.mjs";

const read = async (path) =>
  JSON.parse(await readFile(new URL(`../docs/generated/${path}`, import.meta.url)));
const index = await read("test-prep/index.json");
const items = [
  ...(await read("test-prep/banks/rw.json")).items,
  ...(await read("test-prep/banks/math.json")).items,
];
const sat = index.tests.find((entry) => entry.id === "sat");
const NOW = new Date("2026-12-24T18:00:00").getTime();
const item = (id, skillId = "math-circles", difficulty = "medium") => ({
  id,
  skillId,
  difficulty,
});

test("correct answers move reviews further away and misses bring them back", () => {
  let progress = recordAnswer(emptyProgress(), item("a"), { correct: true, now: NOW });
  assert.equal(progress.items.a.due - NOW, DAY);
  progress = recordAnswer(progress, item("a"), { correct: true, now: NOW + DAY });
  assert.equal(progress.items.a.due - NOW - DAY, 3 * DAY);
  progress = recordAnswer(progress, item("a"), { correct: false, now: NOW + 5 * DAY });
  assert.equal(progress.items.a.streak, 0);
  assert.deepEqual(missedIds(progress), ["a"]);
  assert.deepEqual(dueIds(progress, NOW + 6 * DAY), ["a"]);
});

test("a correct guess does not build a streak or mastery", () => {
  let progress = emptyProgress();
  for (let index = 0; index < 8; index += 1)
    progress = recordAnswer(progress, item(`g${index}`), {
      correct: true,
      guessed: true,
      now: NOW,
    });
  assert.equal(progress.items.g0.streak, 0);
  assert.equal(skillLevel(progress, "math-circles"), "building");
});

test("levels need enough evidence, and reviews fit the test date", () => {
  let progress = emptyProgress();
  assert.equal(skillLevel(progress, "math-circles"), "new");
  for (let index = 0; index < 6; index += 1) {
    progress = recordAnswer(progress, item(`q${index}`), { correct: true, now: NOW });
    if (index === 2) assert.equal(skillLevel(progress, "math-circles"), "close");
  }
  assert.equal(skillLevel(progress, "math-circles"), "strong");
  assert.equal(reviewDelay(5, null), 35 * DAY);
  assert.equal(reviewDelay(5, 20), 4 * DAY);
  assert.equal(reviewDelay(5, 0), DAY);
});

test("generated questions count toward the skill but are never scheduled", () => {
  const made = generateItem("arc-length", 3);
  const progress = recordAnswer(emptyProgress(), made, { correct: false, now: NOW });
  assert.deepEqual(progress.items, {});
  assert.equal(progress.skills["math-circles"].tries, 1);
});

test("damaged or refused storage never breaks practice", () => {
  assert.deepEqual(readProgress({ version: 99 }), emptyProgress());
  const broken = { getItem: () => "{oops", setItem: () => assert.fail };
  assert.deepEqual(createProgressStore({ storage: broken }).value, emptyProgress());
  const full = {
    getItem: () => null,
    setItem() {
      throw new Error("quota");
    },
  };
  const store = createProgressStore({ storage: full, now: () => NOW });
  store.record(item("a"), { correct: true });
  assert.equal(store.saved, false);
  assert.equal(store.value.items.a.correct, true);
});

test("miss reasons accept only known choices", () => {
  const progress = recordAnswer(emptyProgress(), item("a"), { correct: false, now: NOW });
  assert.equal(setMissReason(progress, "a", "misread").items.a.why, "misread");
  assert.equal(setMissReason(progress, "a", "nonsense"), progress);
});

test("reasons are counted once per miss, and stay counted after the question is fixed", () => {
  let progress = recordAnswer(emptyProgress(), item("a"), { correct: false, now: NOW });
  progress = setMissReason(progress, "a", "misread");
  progress = setMissReason(progress, "a", "trap"); // Changed their mind
  assert.deepEqual(progress.whys, { misread: 0, trap: 1 });
  progress = recordAnswer(progress, item("a"), { correct: true, now: NOW });
  progress = recordAnswer(progress, item("a"), { correct: false, now: NOW });
  progress = setMissReason(progress, "a", "trap");
  assert.deepEqual(
    missReasonCounts(progress).map(({ id, count }) => [id, count]),
    [["trap", 2]],
  );
});

test("pace uses the middle of recent times and ignores breaks", () => {
  let progress = emptyProgress();
  const add = (seconds) => {
    progress = recordAnswer(progress, item("a"), {
      correct: true,
      seconds,
      sectionId: "math",
      now: NOW,
    });
  };
  [40, 60, 80, 900].forEach(add); // 900 seconds is a break and not a pace
  assert.equal(usualPace(progress, "math"), null, "too few to say");
  [100, 120].forEach(add);
  assert.equal(usualPace(progress, "math"), 80);
  assert.equal(usualPace(progress, "rw"), null);
});

test("the patterns panel waits for enough practice and never shows zeros", () => {
  const page = (progress) =>
    testPrepTestPage({ testPrep: index, test: sat, items, progress, now: NOW });
  assert.doesNotMatch(page(emptyProgress()), /What your practice shows/);
  const html = page({
    ...emptyProgress(),
    whys: { misread: 3, slip: 1 },
    pace: { math: [90, 100, 110, 120, 130] },
  });
  assert.match(html, /Work on this first:<\/strong> Before you look at the choices/);
  assert.match(html, /110 s<\/strong> a question/);
  assert.match(html, /15 s over test-day time \(95 s\)/);
  assert.doesNotMatch(html, /Fell for a trap/);
});

test("a first smart set samples widely with no repeated neighbors", () => {
  for (let seed = 0; seed < 20; seed += 1) {
    const set = buildSmartSet({
      items,
      test: sat,
      progress: emptyProgress(),
      now: NOW,
      random: createRandom(seed).next,
    });
    assert.equal(set.ids.length, 10);
    assert.equal(new Set(set.ids).size, 10);
    const chosen = set.ids.map((id) => items.find((entry) => entry.id === id));
    assert.ok(new Set(chosen.map((entry) => entry.skillId)).size === 10);
    assert.ok(new Set(chosen.map((entry) => entry.domainId)).size >= 7);
  }
});

test("smart sets bring back due questions and stay inside a section", () => {
  let progress = emptyProgress();
  const math = items.filter((entry) => entry.sectionId === "math").slice(0, 3);
  for (const entry of math)
    progress = recordAnswer(progress, entry, { correct: false, now: NOW - DAY });
  const set = buildSmartSet({ items, test: sat, progress, now: NOW, sectionId: "math" });
  for (const entry of math) assert.equal(set.reasons[entry.id], "review");
  assert.ok(
    set.ids.every((id) => items.find((entry) => entry.id === id).sectionId === "math"),
  );
});

test("interleaving separates questions on the same skill when it can", () => {
  const mixed = interleave([
    ...["a", "b", "c"].map((id) => item(id, "one")),
    ...["d", "e"].map((id) => item(id, "two")),
  ]);
  assert.deepEqual(
    mixed.map((entry) => entry.skillId),
    ["one", "two", "one", "two", "one"],
  );
});

test("every generated question proves its key by a second method", () => {
  for (const template of templates) {
    const answers = new Set();
    for (let seed = 0; seed < 250; seed += 1) {
      const made = generateItem(template.id, seed);
      const at = `${template.id} seed ${seed}`;
      assert.ok(made, `${at} could not be built`);
      assert.equal(made.proof, true, `${at} fails its proof`);
      const text = JSON.stringify(made);
      assert.doesNotMatch(text, /NaN|undefined|Infinity|\+ −|− −/, at);
      if (made.format === "grid-in") {
        for (const entry of made.acceptedAnswers) {
          assert.equal(gridInEntryProblem(entry), null, `${at}: ${entry}`);
          assert.equal(checkResponse(made, entry).correct, true, at);
        }
        const whole = made.acceptedAnswers[0];
        const value = whole.includes(".")
          ? R(Math.round(Number(whole) * 100), 100)
          : Number(whole);
        for (const form of requiredGridInForms(value))
          assert.ok(made.acceptedAnswers.includes(form), `${at} is missing ${form}`);
      } else {
        answers.add(made.answer);
        assert.equal(new Set(made.choices.map((choice) => choice.text)).size, 4, at);
        assert.equal(Object.keys(made.rationales).length, 3, at);
        assert.ok(!(made.answer in made.rationales), at);
      }
    }
    if (answers.size) assert.equal(answers.size, 4, `${template.id} answer positions`);
  }
});

test("generated questions repeat from their seed and respect the test", () => {
  assert.deepEqual(
    generateItem("quadratic-vertex", 9),
    generateItem("quadratic-vertex", 9),
  );
  assert.ok(
    templatesFor("math-inference", "sat").length >
      templatesFor("math-inference", "psat10").length,
  );
});

test("every skill has a guide and every lab can be solved", async () => {
  const { guides } = await read("test-prep/guides.json");
  const skills = sat.sections.flatMap((section) =>
    section.domains.flatMap((domain) => domain.skills),
  );
  for (const skill of skills)
    assert.ok(
      guides.some((guide) => guide.skillId === skill.id),
      skill.id,
    );
  const random = createRandom("labs").next;
  for (const [id, lab] of Object.entries(labs))
    for (let round = 0; round < 12; round += 1) {
      const target = lab.setup(random, round);
      const values = lab.controls.map((control) =>
        control.type === "range"
          ? Array.from(
              { length: Math.round((control.max - control.min) / control.step) + 1 },
              (_, step) => control.min + step * control.step,
            )
          : control.options.map((option) => (Array.isArray(option) ? option[0] : option)),
      );
      const states = values.reduce(
        (list, options, position) =>
          list.flatMap((state) =>
            options.map((value) => ({ ...state, [lab.controls[position].id]: value })),
          ),
        [{}],
      );
      assert.ok(
        !lab.check(initialLab(lab), target).done || id === "system",
        `${id} starts solved`,
      );
      assert.ok(
        states.some((state) => lab.check(state, target).done),
        `${id} has no solution`,
      );
      assert.match(lab.view(initialLab(lab), target), /<(svg|p)/);
    }
});

test("walk-through steps move on only after the right choice", () => {
  const steps = [{ options: ["a", "b"], correct: 1 }];
  const wrong = pickStep(steps, { index: 0, wrong: [] }, 0);
  assert.deepEqual(wrong, { index: 0, wrong: [0] });
  assert.deepEqual(pickStep(steps, wrong, 1), { index: 1, wrong: [] });
});
