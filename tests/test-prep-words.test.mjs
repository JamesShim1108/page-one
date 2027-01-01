import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { words as authored } from "../docs/content/test-prep/words.js";
import { DAY } from "../docs/app/test-prep/progress.js";
import { createRandom } from "../docs/app/test-prep/random.js";
import {
  ROUND_SIZE,
  createWordGym,
  createWordStore,
  pickRound,
  readWords,
  recordWord,
  wordCounts,
} from "../docs/app/test-prep/words.js";
import { validateWords } from "../scripts/lib/test-prep.mjs";

const NOW = Date.UTC(2026, 11, 1);
const empty = readWords(null);

test("the word list is published and passes its rules", async () => {
  const { words } = JSON.parse(
    await readFile(
      new URL("../docs/generated/test-prep/words.json", import.meta.url),
      "utf8",
    ),
  );
  assert.equal(words.length, authored.length);
  assert.ok(words.length >= 60);
});

test("the build refuses an entry whose article gives the answer away", () => {
  const broken = structuredClone(authored);
  const entry = broken.find((word) => / a ___/.test(word.sentence));
  entry.others[0].word = "unlikely";
  assert.throws(() => validateWords(broken, "words"), /rules out unlikely/);
});

test("the build refuses a clue that is not in the sentence", () => {
  const broken = structuredClone(authored);
  broken[0].clue = "nothing like it";
  assert.throws(() => validateWords(broken, "words"), /clue is not in the sentence/);
});

test("a first round is all new words, and later rounds bring back what is due", () => {
  const first = pickRound(authored, empty, NOW, createRandom("a"));
  assert.equal(new Set(first.map((word) => word.id)).size, ROUND_SIZE);
  let saved = empty;
  for (const word of first) saved = recordWord(saved, word.id, true, NOW);
  saved = recordWord(saved, first[0].id, false, NOW);
  const soon = pickRound(authored, saved, NOW + 20 * 60 * 1000, createRandom("b"));
  assert.ok(soon.includes(first[0]), "a missed word returns within the hour");
  assert.ok(!soon.includes(first[1]), "a word answered correctly waits a day");
  const later = pickRound(authored, saved, NOW + 2 * DAY, createRandom("c"));
  for (const word of first) assert.ok(later.includes(word));
});

test("a known word needs correct answers spread over days", () => {
  let saved = empty;
  let time = NOW;
  for (let round = 0; round < 3; round += 1) {
    saved = recordWord(saved, "novel", true, time);
    time = saved.words.novel.due;
  }
  assert.ok(time - NOW >= 10 * DAY);
  assert.equal(wordCounts(authored, saved, time - 1).known, 1);
  assert.equal(
    wordCounts(authored, recordWord(saved, "novel", false, time), time).known,
    0,
  );
});

test("a finished list still fills a round", () => {
  let saved = empty;
  for (const word of authored) saved = recordWord(saved, word.id, true, NOW);
  assert.equal(pickRound(authored, saved, NOW, createRandom("d")).length, ROUND_SIZE);
});

test("saved words that are damaged or from another version are dropped", () => {
  assert.deepEqual(
    readWords({ words: { novel: { due: "soon" }, "<b>": { due: 1 } } }),
    empty,
  );
  const storage = { getItem: () => "{oops", setItem() {} };
  assert.deepEqual(createWordStore({ storage }).value, empty);
});

test("choices and meanings stay hidden until the reader has thought of a word", () => {
  const storage = { getItem: () => null, setItem() {} };
  const gym = createWordGym({
    test: { id: "sat", title: "SAT" },
    words: authored,
    store: createWordStore({ storage, now: () => NOW }),
    progress: { testDate: "" },
    seed: "e",
  });
  const html = gym.page();
  assert.match(html, /Predict a word before viewing/);
  assert.doesNotMatch(html, /data-tp-word="/);
  assert.doesNotMatch(html, /tp-clue/);
});
