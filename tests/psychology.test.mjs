import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { renderBlocks } from "../docs/app/blocks.js";

const generated = async (path) =>
  JSON.parse(await readFile(new URL(`../docs/generated/${path}`, import.meta.url)));

// Topic titles and order from the AP Psychology CED, effective fall 2024.
const UNIT_2 = [
  "Perception",
  "Thinking, Problem-Solving, Judgments, and Decision-Making",
  "Introduction to Memory",
  "Encoding Memories",
  "Storing Memories",
  "Retrieving Memories",
  "Forgetting and Other Memory Challenges",
  "Intelligence and Achievement",
];
const UNIT_1 = [
  "Interaction of Heredity and Environment",
  "Overview of the Nervous System",
  "The Neuron and Neural Firing",
  "The Brain",
  "Sleep",
  "Sensation",
];

const UNIT_3 = [
  "Themes and Methods in Developmental Psychology",
  "Physical Development Across the Lifespan",
  "Gender and Sexual Orientation",
  "Cognitive Development Across the Lifespan",
  "Communication and Language Development",
  "Social-Emotional Development Across the Lifespan",
  "Classical Conditioning",
  "Operant Conditioning",
  "Social, Cognitive, and Neurological Factors in Learning",
];

const UNIT_4 = [
  "Attribution Theory and Person Perception",
  "Attitude Formation and Attitude Change",
  "Psychology of Social Situations",
  "Psychodynamic and Humanistic Theories of Personality",
  "Social-Cognitive and Trait Theories of Personality",
  "Motivation",
  "Emotion",
];

const UNIT_5 = [
  "Introduction to Health Psychology",
  "Positive Psychology",
  "Explaining and Classifying Psychological Disorders",
  "Selection of Categories of Psychological Disorders",
  "Treatment of Psychological Disorders",
];

const TOPICS = [UNIT_1, UNIT_2, UNIT_3, UNIT_4, UNIT_5].flatMap((titles, unit) =>
  titles.map((_, index) => `${unit + 1}-${index + 1}`),
);

test("AP Psychology has every CED topic in all five units", async () => {
  for (const [index, titles] of [UNIT_1, UNIT_2, UNIT_3, UNIT_4, UNIT_5].entries()) {
    const unit = await generated(`psych/units/psych-${index + 1}.json`);
    assert.deepEqual(
      unit.topics.map((topic) => topic.title),
      titles,
    );
  }
  const catalog = await generated("catalog.json");
  const course = catalog.courses.find((entry) => entry.id === "psych");
  assert.equal(course.status, "ready");
  assert.equal(course.readyTopicCount, TOPICS.length);
});

test("each psychology topic has an activity and practice across the science practices", async () => {
  for (const number of TOPICS) {
    const { lesson } = await generated(`psych/topics/psych-${number}.json`);
    const kinds = lesson.sections.flatMap((section) =>
      section.blocks.map((block) => block.type),
    );
    assert.ok(kinds.includes("sort") || kinds.includes("order"), lesson.title);
    const bank = await generated(`psych/banks/psych-${number}.json`);
    const skills = new Set(bank.questions.map((question) => question.skill));
    assert.ok(skills.has("research-methods") || skills.has("data-interpretation"));
    assert.ok(skills.has("argumentation") || number === "1-3");
  }
});

test("activities start closed, so the answers are not on the page before a try", () => {
  const html = renderBlocks([
    {
      type: "order",
      title: "A <process>",
      prompt: "Order it.",
      steps: ["One", "Two", "Three"],
      why: "Because.",
    },
  ]);
  assert.match(html, /data-activity-start/);
  assert.match(html, /A &lt;process&gt;/);
  assert.doesNotMatch(html.replace(/data-content='[^']*'/, ""), /Three|Because/);
});
