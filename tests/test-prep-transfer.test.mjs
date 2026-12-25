import assert from "node:assert/strict";
import test from "node:test";
import { createProgressStore } from "../docs/app/test-prep/progress.js";
import {
  clearTestPrep,
  exportTransfer,
  importTransfer,
} from "../docs/app/test-prep/transfer.js";
import { createWordStore } from "../docs/app/test-prep/words.js";

function memory() {
  const map = new Map();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: (key) => map.delete(key),
    key: (index) => [...map.keys()][index] ?? null,
    get length() {
      return map.size;
    },
    map,
  };
}
const NOW = Date.UTC(2026, 11, 1);
const item = (id) => ({
  id,
  skillId: "rw-boundaries",
  sectionId: "rw",
  difficulty: "easy",
});
function practiced(ids, at = NOW) {
  const storage = memory();
  const store = createProgressStore({ storage, now: () => at });
  for (const id of ids) store.record(item(id), { correct: true, seconds: 40 });
  createWordStore({ storage, now: () => at }).record("novel", true);
  return storage;
}

test("progress and words move to a new browser and survive a second load", () => {
  const file = exportTransfer(practiced(["q-1", "q-2"]));
  const target = memory();
  assert.equal(importTransfer(file, target).ok, true);
  const once = [...target.map.entries()];
  importTransfer(file, target);
  assert.deepEqual([...target.map.entries()], once);
  const value = createProgressStore({ storage: target }).value;
  assert.deepEqual(Object.keys(value.items), ["q-1", "q-2"]);
  assert.equal(value.skills["rw-boundaries"].tries, 2);
  assert.ok(createWordStore({ storage: target }).value.words.novel);
});

test("newer work on this device is kept when an older file is loaded", () => {
  const old = exportTransfer(practiced(["q-1"], NOW));
  const target = practiced(["q-1", "q-3"], NOW + 1000);
  importTransfer(old, target);
  const { items } = createProgressStore({ storage: target }).value;
  assert.equal(items["q-1"].last, NOW + 1000);
  assert.ok(items["q-3"]);
});

test("a file with the wrong format or unsafe values cannot add anything", () => {
  const storage = memory();
  for (const text of ["{", "[]", '{"format":"other","version":1}'])
    assert.equal(importTransfer(text, storage).ok, false);
  assert.equal(storage.length, 0);
  const file = JSON.parse(exportTransfer(practiced(["q-1"])));
  file.progress.items["<img>"] = { skill: "x" };
  file.progress.items["q-9"] = { skill: "<b>", tries: "many" };
  file.progress.skills["rw-boundaries"].recent = "oops";
  file.progress.whys = { "<script>": 5 };
  importTransfer(JSON.stringify(file), storage);
  const value = createProgressStore({ storage }).value;
  assert.deepEqual(Object.keys(value.items), ["q-1"]);
  assert.deepEqual(value.skills["rw-boundaries"].recent, []);
  assert.deepEqual(value.whys, {});
});

test("clearing removes every PSAT/SAT record and nothing else", () => {
  const storage = practiced(["q-1"]);
  storage.setItem("page-one:test-prep:full:sat", "{}");
  storage.setItem("another-site", "keep");
  assert.equal(clearTestPrep(storage), 3);
  assert.deepEqual([...storage.map.keys()], ["another-site"]);
});
