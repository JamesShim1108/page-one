import test from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { spotCheckFor, spotCheckView } from "../docs/app/views/spot-check.js";
import { renderBlocks } from "../docs/app/blocks.js";

const root = new URL("../docs/generated/", import.meta.url);
const read = async (path) => JSON.parse(await readFile(new URL(path, root)));

test("section checks use this section's questions and never the quick check's", async () => {
  let found = 0;
  for (const course of ["world", "apush"])
    for (const file of await readdir(new URL(`${course}/topics/`, root))) {
      const { lesson } = await read(`${course}/topics/${file}`);
      const bank = await read(`${course}/banks/${file}`);
      const quick = bank.quizzes.find((quiz) => quiz.quizType === "quick");
      for (const section of lesson.sections) {
        const question = spotCheckFor(bank, section.id);
        if (!question) continue;
        found += 1;
        assert.ok(!quick?.questionIds.includes(question.id), question.id);
        assert.equal(bank.concepts[question.concept].section, section.id);
        assert.match(spotCheckView(question), /data-spot-choice="3"/);
      }
    }
  assert.ok(found > 250, `only ${found} sections have a check`);
  assert.equal(spotCheckFor(null, "x"), null);
});

test("route maps draw their places and carry every quiz clue", async () => {
  for (const topic of ["world-2-1", "world-2-3", "world-2-4"]) {
    const { lesson } = await read(`world/topics/${topic}.json`);
    const block = lesson.sections[0].blocks.find((entry) => entry.type === "map");
    const html = renderBlocks([block]);
    assert.equal(html.match(/data-map-place="/g).length, block.places.length);
    for (const place of block.places) assert.ok(html.includes(place.name));
    assert.match(html, /Natural Earth, public domain/);
  }
});

test("lesson images are public domain, credited, and described", async () => {
  let images = 0;
  for (const course of ["world", "apush"])
    for (const file of await readdir(new URL(`${course}/topics/`, root))) {
      const data = await read(`${course}/topics/${file}`);
      for (const block of data.lesson.sections.flatMap((section) => section.blocks))
        if (block.type === "image") {
          images += 1;
          const asset = data.assets[block.assetId];
          assert.equal(asset.license, "Public domain");
          assert.match(
            asset.sourceUrl,
            /^https:\/\/(commons\.wikimedia\.org|www\.loc\.gov)\//,
          );
          assert.ok(block.alt.length > 40 && block.look.ask && block.look.answer);
        }
    }
  assert.ok(images >= 14);
});
