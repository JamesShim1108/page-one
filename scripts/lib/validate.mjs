// Content contracts run before generated browser data is written.
import { excerptSourceFor } from "./excerpt-sources.mjs";
import { validateGraph } from "./validate-graph.mjs";

const SOURCE_BLOCK_TYPES = new Set(["primary", "secondary", "original"]);
const REVIEW_STATES = new Set(["pending", "complete"]);
// What a source block shows. "text" is a quoted or written passage; "image" is
// a cartoon, poster, photograph, painting, or map from the asset manifest;
// "table" is quantitative data. AP U.S. History uses all three as stimuli.
export const SOURCE_MEDIA = Object.freeze(["text", "image", "table"]);
// World History reviews every stimulus against the class AMSCO reading. A
// course can name its own review field in course.js (`sourceReview`).
export const DEFAULT_SOURCE_REVIEW = "amsco_review";

export const sourceMedium = (block) => block?.medium || "text";

// AP-format unit Practice Tests: every question belongs to a stimulus set. A
// course's exam-format.js can narrow the set size and allow non-text stimuli
// through its multiple-choice section's `sets` rule.
export const PRACTICE_TEST = Object.freeze({
  maxQuestions: 55,
  minPerStimulus: 2,
  maxPerStimulus: 4,
  media: Object.freeze(["text"]),
});

// Multiple-choice answer-length limits. When the correct choice is reliably the
// longest, students can score by test-taking habit instead of history, so these
// limits apply to every topic bank with enough questions to measure.
export const QUESTION_QUALITY = Object.freeze({
  minimumBankSize: 8,
  minLongestCorrectShare: 0.1,
  maxLongestCorrectShare: 0.4,
  maxAverageLengthRatio: 1.25,
  maxRepeatedFeedback: 2,
});

export function requireValue(condition, location, message) {
  if (!condition) throw new Error(`${location}: ${message}`);
}

export function requireText(value, location) {
  requireValue(
    typeof value === "string" && value.trim().length > 0,
    location,
    "expected nonempty text",
  );
}

export function requireId(value, location) {
  requireValue(
    typeof value === "string" && /^[a-z][a-z0-9-]*$/.test(value),
    location,
    "use a stable lowercase ID with hyphens",
  );
}

export function uniqueById(records, location) {
  const result = new Map();
  for (const record of records) {
    requireId(record.id, location);
    requireValue(!result.has(record.id), location, `duplicate ID ${record.id}`);
    result.set(record.id, record);
  }
  return result;
}

export function safeUrl(value, location) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`${location}: invalid URL`);
  }
  requireValue(url.protocol === "https:", location, "URLs must use HTTPS");
  return value;
}

// These are the already-published World History pages that predate the
// definition-coverage contract. New ready reading pages must opt in explicitly.
const LEGACY_DEFINITION_COVERAGE = new Set([
  ...Array.from({ length: 7 }, (_, index) => `world-1-${index + 1}`),
  "world-1-guide",
]);

export function validateDefinitionCoverage({
  coverage,
  concepts,
  text,
  location,
  pageId,
}) {
  if (!coverage && LEGACY_DEFINITION_COVERAGE.has(pageId)) return;
  requireValue(
    coverage && typeof coverage === "object",
    location,
    "add definitionCoverage",
  );
  const status = coverage.status || "required";
  requireValue(
    ["required", "not-needed"].includes(status),
    location,
    "definitionCoverage.status must be required or not-needed",
  );
  if (status === "not-needed") {
    requireText(coverage.reason, location);
    return;
  }
  const selectedIds = coverage.conceptIds;
  requireValue(
    Array.isArray(selectedIds) && selectedIds.length > 0,
    location,
    "required definitionCoverage needs conceptIds",
  );
  requireValue(
    new Set(selectedIds).size === selectedIds.length,
    location,
    "definitionCoverage conceptIds must be unique",
  );
  const conceptMap = new Map(concepts.map((concept) => [concept.id, concept]));
  const normalized = String(text || "").toLocaleLowerCase("en");
  for (const id of selectedIds) {
    const concept = conceptMap.get(id);
    requireValue(
      Boolean(concept),
      location,
      `definitionCoverage references unselected concept ${id}`,
    );
    const matched = [concept.term, ...(concept.aliases || [])].some((phrase) =>
      new RegExp(
        `(?<![\\p{L}\\p{N}_])${phrase.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&")}(?![\\p{L}\\p{N}_])`,
        "iu",
      ).test(normalized),
    );
    requireValue(
      matched,
      location,
      `definition concept ${id} does not occur in eligible reading text`,
    );
  }
}

export function validateMetadata(record, location) {
  requireValue(record.schemaVersion === 1, location, "unsupported schemaVersion");
  requireId(record.id, location);
  requireText(record.title, location);
  requireValue(
    ["ready", "soon"].includes(record.status),
    location,
    "status must be ready or soon",
  );
}

function validateTableShape(block, at) {
  requireText(block.caption, at);
  requireValue(
    Array.isArray(block.columns) && block.columns.length > 0,
    at,
    "table needs columns",
  );
  block.columns.forEach((column) => requireText(column, at));
  requireValue(
    Array.isArray(block.rows) && block.rows.length > 0,
    at,
    "table needs rows",
  );
  for (const row of block.rows) {
    requireValue(
      Array.isArray(row) && row.length === block.columns.length,
      at,
      "table row must match column count",
    );
    row.forEach((cell) => requireText(cell, at));
  }
}

// A source block shows exactly one medium. Visual sources carry a written
// description so a student using a screen reader gets the same information the
// image gives (labels, captions, what is drawn), as AP accommodations do.
function validateSourceMedium(block, assets, at) {
  const medium = sourceMedium(block);
  requireValue(
    SOURCE_MEDIA.includes(medium),
    at,
    `source block medium must be one of ${SOURCE_MEDIA.join(", ")}`,
  );
  if (medium === "text") {
    requireText(block.text, at);
    requireValue(
      block.assetId === undefined && block.columns === undefined,
      at,
      "a text source has no image or table; set medium",
    );
    return;
  }
  requireValue(block.text === undefined, at, `a ${medium} source has no text passage`);
  requireId(block.id, at);
  if (medium === "image") {
    requireValue(assets.has(block.assetId), at, `unknown image ${block.assetId}`);
    requireText(block.alt, at);
    requireText(block.description, at);
  } else validateTableShape(block, at);
}

export function validateBlocks(
  blocks,
  assets,
  location,
  stableIds = new Set(),
  { reviewField = DEFAULT_SOURCE_REVIEW } = {},
) {
  requireValue(
    Array.isArray(blocks) && blocks.length > 0,
    location,
    "add at least one content block",
  );
  for (const [index, block] of blocks.entries()) {
    const at = `${location}, block ${index + 1}`;
    if (block.id !== undefined) {
      requireId(block.id, at);
      requireValue(!stableIds.has(block.id), at, `duplicate stable block ID ${block.id}`);
      stableIds.add(block.id);
    }
    switch (block.type) {
      case "paragraph":
        requireText(block.text, at);
        break;
      case "callout":
        requireText(block.title, at);
        requireText(block.text, at);
        break;
      case "list":
        requireValue(
          Array.isArray(block.items) && block.items.length > 0,
          at,
          "list needs items",
        );
        block.items.forEach((item) => requireText(item, at));
        break;
      case "table":
        validateTableShape(block, at);
        break;
      case "image":
        requireValue(assets.has(block.assetId), at, `unknown image ${block.assetId}`);
        requireText(block.alt, at);
        requireText(block.caption, at);
        // "Look closer": a question to answer from the picture before reading on.
        if (block.look !== undefined) {
          requireText(block.look.ask, at);
          requireText(block.look.answer, at);
        }
        break;
      case "source":
        // A quoted or written passage used as stimulus. Primary and secondary
        // excerpts must name their published edition; "original" passages are
        // written by Page One and are labeled as such when rendered.
        requireValue(
          SOURCE_BLOCK_TYPES.has(block.sourceType),
          at,
          `source block sourceType must be one of ${[...SOURCE_BLOCK_TYPES].join(", ")}`,
        );
        requireText(block.attribution, at);
        // "kind" replaces the label "Primary source" where that would read oddly, as
        // for a short story. A Page One passage still has to say who wrote it.
        if (block.kind !== undefined) {
          requireText(block.kind, at);
          requireValue(
            block.sourceType !== "original" || block.kind.includes("Written by Page One"),
            at,
            "an original passage's kind must say Written by Page One",
          );
        }
        validateSourceMedium(block, assets, at);
        requireValue(
          block.verse === undefined ||
            (block.verse === true && block.text.includes("\n")),
          at,
          "verse must be true and mark a text with line breaks",
        );
        if (block.sourceType !== "original") requireText(block.citation, at);
        if (block.note !== undefined) requireText(block.note, at);
        // Provenance: a source record ID for quotations, or the CED key concept
        // a Page One practice passage is based on.
        requireText(block.source, `${at} source`);
        requireValue(
          REVIEW_STATES.has(block[reviewField]),
          at,
          `source block ${reviewField} must be pending or complete`,
        );
        // Quotations are checked word for word against a registered edition.
        // Images and data tables are checked against their manifest record.
        if (block.sourceType === "primary" && sourceMedium(block) === "text") {
          requireId(block.id, at);
          requireValue(
            Boolean(excerptSourceFor(block.id)),
            at,
            `primary excerpt ${block.id} has no registered edition in scripts/lib/excerpt-sources.mjs`,
          );
        }
        break;
      case "sort":
        [block.title, block.prompt].forEach((text) => requireText(text, at));
        requireValue(block.bins?.length >= 2, at, "a sort needs two or more groups");
        requireValue(block.items?.length >= 4, at, "a sort needs four or more examples");
        for (const item of block.items) {
          requireText(item.text, at);
          requireText(item.why, at);
          requireValue(Boolean(block.bins[item.bin]), at, `no group for "${item.text}"`);
        }
        requireValue(
          block.bins.every((_, index) => block.items.some((item) => item.bin === index)),
          at,
          "every group needs an example",
        );
        break;
      case "order":
        [block.title, block.prompt, block.why].forEach((text) => requireText(text, at));
        requireValue(block.steps?.length >= 3, at, "an order activity needs three steps");
        block.steps.forEach((step) => requireText(step, at));
        break;
      case "map":
        validateMap(block, at);
        break;
      case "graph":
        validateGraph(block, at);
        break;
      default:
        throw new Error(`${at}: unsupported block type ${block.type}`);
    }
  }
}

// Route maps come from routeMap() in docs/content/maps. The quiz shows a place's
// clue as the question, so a clue must not give the name away.
export function validateMap(block, at) {
  for (const field of ["title", "caption", "alt", "land"]) requireText(block[field], at);
  requireValue(block.routes?.length > 0, at, "a map needs routes");
  requireValue(block.places?.length >= 4, at, "a map quiz needs at least four places");
  for (const place of block.places) {
    requireText(place.name, at);
    requireText(place.clue, at);
    requireValue(
      !place.clue.toLowerCase().includes(place.name.toLowerCase()),
      at,
      `the clue for ${place.name} contains its name`,
    );
    requireValue(
      place.x >= 0 && place.x <= block.width && place.y >= 0 && place.y <= block.height,
      at,
      `${place.name} is outside the map`,
    );
  }
}

export function validateLesson(
  lesson,
  bank,
  sourceMap,
  assets,
  framework,
  location,
  topicMap = null,
  skills = null,
  options = {},
) {
  validateMetadata(lesson, location);
  requireValue(
    Number.isInteger(lesson.order) && lesson.order > 0,
    location,
    "order must be a positive integer",
  );
  for (const field of ["code", "period", "summary", "bigIdea", "context"])
    requireText(lesson[field], `${location}.${field}`);
  requireValue(
    Number.isFinite(lesson.minutes) && lesson.minutes > 0,
    location,
    "minutes must be positive",
  );
  requireValue(
    Array.isArray(lesson.learningGoals) && lesson.learningGoals.length > 0,
    location,
    "add learningGoals",
  );
  lesson.learningGoals.forEach((goal) => requireText(goal, location));
  const themes = new Set((framework?.themes || []).map((theme) => theme.id));
  const sections = uniqueById(lesson.sections, `${location}.sections`);
  requireValue(sections.size > 0, location, "add a lesson section");
  const reservedAnchors = new Set([
    "learn",
    "reading-guide",
    "terms",
    "connections",
    "practice",
    "writing",
  ]);
  const stableBlockIds = new Set();
  for (const section of sections.values()) {
    requireValue(
      !reservedAnchors.has(section.id),
      location,
      `reserved section ID ${section.id}`,
    );
    requireText(section.title, location);
    requireText(section.conceptTitle, location);
    requireText(section.takeaway, location);
    validateBlocks(
      section.blocks,
      assets,
      `${location}.${section.id}`,
      stableBlockIds,
      options,
    );
    if (section.sourceIds) {
      requireValue(
        Array.isArray(section.sourceIds) && section.sourceIds.length > 0,
        location,
        `${section.id} needs sourceIds`,
      );
      section.sourceIds.forEach((id) =>
        requireValue(sourceMap.has(id), location, `unknown source ${id}`),
      );
    }
    if (section.sourceLocators)
      validateSourceLocators(section.sourceLocators, sourceMap, location);
    for (const lens of section.lenses || [])
      requireValue(themes.has(lens), location, `unknown framework lens ${lens}`);
  }
  requireValue(
    Array.isArray(lesson.sourceIds) && lesson.sourceIds.length > 0,
    location,
    "add source references",
  );
  for (const id of lesson.sourceIds)
    requireValue(sourceMap.has(id), location, `unknown source ${id}`);
  for (const term of lesson.vocabulary || []) {
    requireText(term.term, location);
    requireText(term.definition, location);
    if (term.source !== undefined) requireText(term.source, location);
  }
  for (const connection of lesson.connections || []) {
    requireText(connection.title, location);
    requireText(connection.body, location);
    if (connection.transferQuestion) requireText(connection.transferQuestion, location);
    if (connection.feedback) requireText(connection.feedback, location);
    if (connection.links) validateReviewLinks(connection.links, topicMap, location);
  }
  uniqueById(lesson.vocabulary || [], `${location}.vocabulary`);
  uniqueById(lesson.connections || [], `${location}.connections`);
  if (lesson.readingGuide) {
    requireText(lesson.readingGuide.readingLabel, location);
    requireValue(
      Array.isArray(lesson.readingGuide.prompts) &&
        lesson.readingGuide.prompts.length > 0,
      location,
      "reading guide needs prompts",
    );
    lesson.readingGuide.prompts.forEach((prompt) => {
      if (typeof prompt === "string") requireText(prompt, location);
      else {
        requireId(prompt.id, location);
        requireText(prompt.prompt, location);
        requireText(prompt.model, location);
        requireText(prompt.feedback, location);
        if (prompt.sourceIds) {
          requireValue(
            Array.isArray(prompt.sourceIds) && prompt.sourceIds.length > 0,
            location,
            "reading prompt needs sourceIds",
          );
          prompt.sourceIds.forEach((id) =>
            requireValue(sourceMap.has(id), location, `unknown source ${id}`),
          );
        }
      }
    });
    for (const lens of lesson.readingGuide.lenses || [])
      requireValue(themes.has(lens), location, `unknown reading-guide lens ${lens}`);
  }
  const questions = uniqueById(bank.questions, `${location}.questions`);
  uniqueById(bank.quizzes, `${location}.quizzes`);
  for (const question of questions.values()) {
    requireValue(
      question.topicId === lesson.id,
      location,
      `wrong topicId on ${question.id}`,
    );
    requireValue(
      sections.has(question.concept),
      location,
      `missing review section for ${question.id}`,
    );
    requireText(question.prompt, location);
    requireText(question.explanation, location);
    validateQuestionSkill(question, skills, location);
    requireValue(
      Array.isArray(question.choices) && question.choices.length === 4,
      location,
      `${question.id} needs four choices`,
    );
    question.choices.forEach((choice) => requireText(choice, location));
    requireValue(
      new Set(question.choices).size === question.choices.length,
      location,
      `${question.id} has duplicate choices`,
    );
    requireValue(
      Number.isInteger(question.correctAnswer) &&
        question.correctAnswer >= 0 &&
        question.correctAnswer < question.choices.length,
      location,
      `invalid answer on ${question.id}`,
    );
    if (question.stimulusBlocks)
      validateBlocks(question.stimulusBlocks, assets, location, new Set(), options);
    if (question.sourceIds) {
      requireValue(
        Array.isArray(question.sourceIds) && question.sourceIds.length > 0,
        location,
        `${question.id} needs sourceIds`,
      );
      question.sourceIds.forEach((id) =>
        requireValue(sourceMap.has(id), location, `unknown source ${id}`),
      );
    }
    if (question.sourceLocators)
      validateSourceLocators(question.sourceLocators, sourceMap, location);
    if (question.choiceExplanations) {
      requireValue(
        Array.isArray(question.choiceExplanations) &&
          question.choiceExplanations.length === question.choices.length,
        location,
        `${question.id} choiceExplanations must match choices`,
      );
      question.choiceExplanations.forEach((explanation) =>
        requireText(explanation, location),
      );
    }
    if (question.nearMissIndex !== undefined) {
      requireValue(
        Number.isInteger(question.nearMissIndex) &&
          question.nearMissIndex >= 0 &&
          question.nearMissIndex < question.choices.length &&
          question.nearMissIndex !== question.correctAnswer,
        location,
        `${question.id} invalid nearMissIndex`,
      );
      requireText(question.distinguisher, location);
    }
  }
  validateQuestionQuality([...questions.values()], location);
  for (const quiz of bank.quizzes) {
    requireText(quiz.title, location);
    requireValue(
      quiz.topicId === lesson.id &&
        quiz.unitId === lesson.unitId &&
        quiz.courseId === lesson.courseId,
      location,
      `incorrect quiz ownership on ${quiz.id}`,
    );
    requireValue(
      ["topic", "quick", "mcq"].includes(quiz.quizType),
      location,
      "unknown quizType",
    );
    if (quiz.customPractice !== undefined)
      requireValue(
        typeof quiz.customPractice === "boolean",
        location,
        `${quiz.id}.customPractice must be boolean`,
      );
    if (quiz.customPractice === true)
      requireValue(
        quiz.quizType === "topic",
        location,
        `${quiz.id}.customPractice is reserved for topic practice pools`,
      );
    validateSelections(quiz.questionIds, questions, `${location}.${quiz.id}`);
  }
  if (lesson.status === "ready") {
    // A topic with typed-answer problems keeps one multiple-choice set; its quick check
    // and topic quiz come from problems.js. Otherwise it needs the two classic quizzes.
    const kinds = new Set(bank.quizzes.map((quiz) => quiz.quizType));
    const types = kinds.has("mcq") ? ["mcq"] : ["topic", "quick"];
    for (const type of types)
      requireValue(
        bank.quizzes.filter((quiz) => quiz.quizType === type).length === 1,
        location,
        `ready topic needs one ${type} quiz`,
      );
    requireValue(
      kinds.has("mcq") ? kinds.size === 1 : !kinds.has("mcq"),
      location,
      "a topic uses either the mcq set or the topic and quick quizzes, not both",
    );
  }
}

export function validateSkills(skills, location) {
  requireId(skills.id, location);
  requireText(skills.name, location);
  requireText(skills.sourceNote, location);
  const items = uniqueById(skills.items || [], `${location}.items`);
  requireValue(items.size > 0, location, "skills need at least one item");
  const subskillCodes = new Set();
  for (const item of items.values()) {
    requireText(item.code, location);
    requireText(item.label, location);
    requireText(item.description, location);
    if (item.mcq !== undefined)
      requireValue(
        typeof item.mcq === "boolean",
        location,
        `${item.id}.mcq must be boolean`,
      );
    // Optional CED sub-skills, such as 2.B, that a question can name exactly.
    for (const subskill of item.subskills || []) {
      requireValue(
        typeof subskill.code === "string" && subskill.code.startsWith(`${item.code}.`),
        location,
        `${item.id} sub-skill ${subskill.code} must start with ${item.code}.`,
      );
      requireValue(
        !subskillCodes.has(subskill.code),
        location,
        `duplicate sub-skill ${subskill.code}`,
      );
      subskillCodes.add(subskill.code);
      requireText(subskill.text, location);
    }
  }
  const reasoning = uniqueById(skills.reasoning || [], `${location}.reasoning`);
  for (const item of reasoning.values()) {
    requireText(item.label, location);
    for (const process of item.processes || []) {
      requireText(process.code, location);
      requireText(process.text, location);
    }
  }
  return { items, reasoning, subskillCodes };
}

function validateQuestionSkill(question, skills, location) {
  if (!skills) {
    requireText(question.skillTag, location);
    return;
  }
  requireValue(
    skills.items.has(question.skill),
    location,
    `${question.id} needs a skill from the course skill list (got ${question.skill})`,
  );
  if (question.reasoning !== undefined)
    requireValue(
      skills.reasoning.has(question.reasoning),
      location,
      `${question.id} has unknown reasoning process ${question.reasoning}`,
    );
  if (question.skill === "connections")
    requireValue(
      question.reasoning !== undefined,
      location,
      `${question.id} uses Making connections and must name a reasoning process`,
    );
  const skill = skills.items.get(question.skill);
  requireValue(
    skill.mcq !== false,
    location,
    `${question.id} is multiple choice, and ${skill.label} is not assessed by multiple-choice questions`,
  );
  if (question.subskill !== undefined)
    requireValue(
      (skill.subskills || []).some((subskill) => subskill.code === question.subskill),
      location,
      `${question.id} sub-skill ${question.subskill} is not part of ${skill.label}`,
    );
}

function plainLength(text) {
  return String(text).replace(/\s+/g, " ").trim().length;
}

// Bank-level checks that catch answer patterns a student could exploit.
export function validateQuestionQuality(questions, location) {
  const scored = questions.filter(
    (question) => Array.isArray(question.choices) && question.choices.length > 1,
  );
  if (scored.length >= QUESTION_QUALITY.minimumBankSize) {
    let longestCorrect = 0;
    let ratioTotal = 0;
    for (const question of scored) {
      const lengths = question.choices.map(plainLength);
      const correct = lengths[question.correctAnswer];
      const others = lengths.filter((_, index) => index !== question.correctAnswer);
      if (others.every((length) => correct > length)) longestCorrect += 1;
      ratioTotal +=
        correct / (others.reduce((sum, value) => sum + value, 0) / others.length);
    }
    const share = longestCorrect / scored.length;
    requireValue(
      share <= QUESTION_QUALITY.maxLongestCorrectShare,
      location,
      `the correct choice is the longest in ${longestCorrect} of ${scored.length} questions; keep it at or below ${Math.round(QUESTION_QUALITY.maxLongestCorrectShare * 100)}%`,
    );
    // The reverse tell: if the correct choice is never the longest, students
    // can eliminate the longest option.
    requireValue(
      share >= QUESTION_QUALITY.minLongestCorrectShare,
      location,
      `the correct choice is the longest in only ${longestCorrect} of ${scored.length} questions; keep it at or above ${Math.round(QUESTION_QUALITY.minLongestCorrectShare * 100)}% so length gives no clue either way`,
    );
    const ratio = ratioTotal / scored.length;
    requireValue(
      ratio <= QUESTION_QUALITY.maxAverageLengthRatio,
      location,
      `correct choices average ${ratio.toFixed(2)}x the length of distractors; keep it at or below ${QUESTION_QUALITY.maxAverageLengthRatio}x`,
    );
  }
  requireRepeatedFeedbackLimit(questions, location);
}

// Choice explanations and distinguishers must be written for their question.
export function requireRepeatedFeedbackLimit(questions, location) {
  const counts = new Map();
  for (const question of questions) {
    const texts = [
      ...(question.choiceExplanations || []).filter(
        (_, index) => index !== question.correctAnswer,
      ),
      question.distinguisher,
    ].filter((text) => typeof text === "string");
    for (const text of texts) {
      const key = text.replace(/\s+/g, " ").trim().toLowerCase();
      counts.set(key, (counts.get(key) || 0) + 1);
    }
  }
  for (const [text, count] of counts)
    requireValue(
      count <= QUESTION_QUALITY.maxRepeatedFeedback,
      location,
      `the same feedback text appears ${count} times; write question-specific feedback: "${text.slice(0, 80)}"`,
    );
}

export function validateSelections(ids, questionMap, location) {
  requireValue(
    Array.isArray(ids) && ids.length > 0,
    location,
    "quiz must select questions",
  );
  requireValue(new Set(ids).size === ids.length, location, "duplicate selected question");
  for (const id of ids)
    requireValue(questionMap.has(id), location, `unknown question ${id}`);
}

export function validateSourceLocators(locators, sourceMap, location) {
  requireValue(Array.isArray(locators), location, "sourceLocators must be an array");
  locators.forEach((item) => {
    requireValue(item && typeof item === "object", location, "invalid source locator");
    requireValue(
      sourceMap.has(item.sourceId),
      location,
      `unknown source ${item.sourceId}`,
    );
    requireText(item.locator, location);
  });
}

function validateReviewLinks(links, topics, location) {
  requireValue(Array.isArray(links), location, "links must be an array");
  links.forEach((link) => {
    requireId(link.topicId, location);
    requireId(link.sectionId, location);
    requireText(link.label, location);
    if (topics && topics.has(link.topicId)) {
      const target = topics.get(link.topicId);
      requireValue(
        target?.lesson.status === "ready",
        location,
        `broken connection topic ${link.topicId}`,
      );
      requireValue(
        target.lesson.sections.some((section) => section.id === link.sectionId),
        location,
        `broken connection section ${link.topicId}/${link.sectionId}`,
      );
    }
  });
}

export function validateWriting(
  quiz,
  topics,
  framework,
  unit,
  location,
  sourceMap = null,
  options = {},
) {
  const assets = options.assets || new Map();
  requireId(quiz.id, location);
  requireValue(quiz.unitId === unit.id, location, "wrong unitId");
  // A prompt that spans periods (an LEQ on 1776-1876, say) lists every unit it
  // covers. It always includes the unit that owns it.
  if (quiz.units !== undefined) {
    requireValue(
      Array.isArray(quiz.units) &&
        quiz.units.length > 0 &&
        quiz.units.every((number) => Number.isInteger(number) && number > 0) &&
        new Set(quiz.units).size === quiz.units.length,
      location,
      "units must list distinct positive unit numbers",
    );
    requireValue(
      quiz.units.includes(unit.number),
      location,
      `units must include the owning unit ${unit.number}`,
    );
  }
  if (quiz.dateRange !== undefined) requireText(quiz.dateRange, location);
  requireValue(quiz.courseId === unit.courseId, location, "wrong writing courseId");
  requireValue(
    Number.isInteger(quiz.version) && quiz.version > 0,
    location,
    "version must be a positive integer",
  );
  for (const field of [
    "title",
    "prompt",
    "instructions",
    "headline",
    "promptTitle",
    "note",
  ])
    requireText(quiz[field], location);
  if (quiz.sourceIds) {
    requireValue(
      Array.isArray(quiz.sourceIds) && quiz.sourceIds.length > 0,
      location,
      "writing exercise needs sourceIds",
    );
    if (sourceMap)
      quiz.sourceIds.forEach((id) =>
        requireValue(sourceMap.has(id), location, `unknown source ${id}`),
      );
  }
  if (quiz.sourceLocators)
    validateSourceLocators(quiz.sourceLocators, sourceMap || new Map(), location);
  if (quiz.stimulusBlocks !== undefined) {
    // Writing stimuli are source blocks: passages, or images and data tables
    // from the course's asset manifest (AP U.S. History SAQ 3 is non-text).
    validateBlocks(
      quiz.stimulusBlocks,
      assets,
      `${location}.stimulusBlocks`,
      new Set(),
      options,
    );
    // Free-response questions can also give tables, graphs, and definitions.
    for (const block of quiz.stimulusBlocks)
      requireValue(
        quiz.exerciseType === "frq"
          ? ["paragraph", "table", "list", "callout", "graph", "source"].includes(
              block.type,
            )
          : block.type === "source",
        location,
        quiz.exerciseType === "frq"
          ? "FRQ stimulusBlocks must be passages, paragraphs, tables, lists, callouts, or graphs"
          : "writing stimulusBlocks must be source excerpts",
      );
  }
  if (quiz.exerciseType && ["leq", "dbq", "skill", "frq"].includes(quiz.exerciseType)) {
    validateTypedWriting(quiz, topics, framework, unit, location, sourceMap, assets);
    return;
  }
  const parts = uniqueById(quiz.parts, location);
  requireValue(parts.size > 0, location, "writing quiz needs parts");
  requireValue(
    Array.isArray(quiz.scaffold) && quiz.scaffold.length > 0,
    location,
    "add a writing scaffold",
  );
  for (const step of quiz.scaffold) {
    requireText(step.label, location);
    requireText(step.text, location);
  }
  const themes = new Set((framework?.themes || []).map((theme) => theme.id));
  for (const part of parts.values()) {
    requireText(part.prompt, location);
    requireText(part.alternatives, location);
    for (const lens of part.lenses || [])
      requireValue(themes.has(lens), location, `unknown writing lens ${lens}`);
    requireValue(
      Array.isArray(part.criteria) && part.criteria.length > 0,
      location,
      "add review criteria",
    );
    part.criteria.forEach((criterion) => requireText(criterion, location));
    for (const key of ["answer", "prove", "explain"])
      requireText(part.model?.[key], location);
    for (const review of part.review || []) {
      const topic = topics.get(review.topicId);
      requireValue(
        topic?.lesson.status === "ready" &&
          topic.lesson.sections.some((section) => section.id === review.sectionId),
        location,
        `broken review destination ${review.topicId}/${review.sectionId}`,
      );
      requireText(review.label, location);
    }
  }
}

// Points for one free-response question on each AP Exam, from College Board exam pages.
const FRQ_POINTS = {
  precalculus: [6],
  calcab: [9],
  calcbc: [9],
  chem: [10, 4],
  apes: [10],
  psych: [7],
  macro: [10, 5],
  micro: [10, 5],
  phys1: [10, 12, 8],
  bio: [9, 4],
  gov: [3, 4, 6],
  stats: [10],
  hug: [7],
  lang: [6],
  lit: [6],
};

function validateTypedWriting(
  quiz,
  topics,
  framework,
  unit,
  location,
  sourceMap,
  assets = new Map(),
) {
  requireValue(
    Array.isArray(quiz.scaffold) && quiz.scaffold.length > 0,
    location,
    "typed writing needs a scaffold",
  );
  quiz.scaffold.forEach((step) => {
    requireText(step.label, location);
    requireText(step.text, location);
  });
  requireValue(
    Array.isArray(quiz.responseFields) && quiz.responseFields.length > 0,
    location,
    "typed writing needs responseFields",
  );
  uniqueById(quiz.responseFields, `${location}.responseFields`);
  quiz.responseFields.forEach((field) => {
    requireId(field.id, location);
    requireText(field.label, location);
    requireText(field.prompt, location);
    requireValue(
      field.required === undefined || typeof field.required === "boolean",
      location,
      "response field required must be boolean",
    );
  });
  requireValue(
    Array.isArray(quiz.rubric) && quiz.rubric.length > 0,
    location,
    "typed writing needs rubric",
  );
  uniqueById(quiz.rubric, `${location}.rubric`);
  quiz.rubric.forEach((criterion) => {
    requireId(criterion.id, location);
    requireText(criterion.label, location);
    requireValue(
      Number.isInteger(criterion.points) && criterion.points > 0,
      location,
      "rubric points must be positive",
    );
    requireText(criterion.guidance, location);
  });
  requireText(quiz.modelResponse, location);
  requireText(quiz.alternateModel, location);
  requireValue(
    Array.isArray(quiz.commonErrors) && quiz.commonErrors.length > 0,
    location,
    "typed writing needs commonErrors",
  );
  quiz.commonErrors.forEach((error) => requireText(error, location));
  if (quiz.exerciseType === "dbq") {
    requireValue(
      Array.isArray(quiz.documents) && quiz.documents.length === 7,
      location,
      "DBQ needs seven documents",
    );
    uniqueById(quiz.documents, `${location}.documents`);
    quiz.documents.forEach((document) => {
      requireId(document.id, location);
      requireText(document.label, location);
      // Documents are passages, or images such as cartoons and photographs.
      if (sourceMedium(document) === "image") {
        requireValue(
          assets.has(document.assetId),
          location,
          `unknown image ${document.assetId} in ${document.id}`,
        );
        requireText(document.alt, location);
        requireText(document.description, location);
        requireValue(
          document.content === undefined,
          location,
          `${document.id} is an image document and has no text content`,
        );
      } else {
        requireValue(
          sourceMedium(document) === "text",
          location,
          `${document.id} medium must be text or image`,
        );
        requireText(document.content, location);
      }
      requireText(document.sourceNote, location);
      requireValue(
        document.metadata && typeof document.metadata === "object",
        location,
        "DBQ document needs metadata",
      );
      requireText(document.metadata.author, location);
      requireText(document.metadata.date, location);
      requireText(document.metadata.setting, location);
      requireText(document.metadata.audience, location);
      requireText(document.metadata.rights, location);
      requireValue(
        ["verified", "blocked"].includes(document.status),
        location,
        "DBQ document status must be verified or blocked",
      );
      if (document.status === "verified") {
        // Released documents carry an exam-style source line and an edition.
        requireText(document.attribution, location);
        requireText(document.citation, location);
        requireValue(
          !/withheld|unresolved|to be (independently )?verified/i.test(
            `${document.content || document.description} ${document.metadata.author}`,
          ),
          location,
          `${document.id} is marked verified but still contains placeholder text`,
        );
      }
      if (document.sourceIds) {
        requireValue(
          Array.isArray(document.sourceIds) && document.sourceIds.length > 0,
          location,
          "DBQ document needs sourceIds",
        );
        if (sourceMap)
          document.sourceIds.forEach((id) =>
            requireValue(sourceMap.has(id), location, `unknown source ${id}`),
          );
      }
    });
    if (quiz.availability)
      requireValue(
        ["available", "blocked"].includes(quiz.availability),
        location,
        "invalid DBQ availability",
      );
    if (quiz.availability !== "blocked")
      requireValue(
        quiz.documents.every((document) => document.status === "verified"),
        location,
        "an available DBQ may contain only verified documents",
      );
  }
  if (quiz.exerciseType === "frq") {
    const total = quiz.rubric.reduce((sum, criterion) => sum + criterion.points, 0);
    const allowed = FRQ_POINTS[quiz.courseId];
    requireValue(allowed, location, `add ${quiz.courseId} to FRQ_POINTS`);
    requireValue(
      allowed.includes(total),
      location,
      `an FRQ rubric totals ${allowed.join(" or ")} points here, not ${total}`,
    );
    quiz.rubric.forEach((criterion) =>
      requireValue(
        quiz.responseFields.some((field) => field.id === criterion.field),
        location,
        `rubric row ${criterion.id} needs the field it scores`,
      ),
    );
  }
  if (quiz.exerciseType === "skill") {
    requireValue(
      Array.isArray(quiz.checklist) && quiz.checklist.length > 0,
      location,
      "skill drill needs checklist",
    );
    quiz.checklist.forEach((item) => requireText(item, location));
  }
  for (const field of quiz.responseFields) {
    for (const review of field.review || []) {
      const topic = topics.get(review.topicId);
      requireValue(
        topic?.lesson.status === "ready" &&
          topic.lesson.sections.some((section) => section.id === review.sectionId),
        location,
        `broken review destination ${review.topicId}/${review.sectionId}`,
      );
      requireText(review.label, location);
    }
  }
}

function normalizedStem(text) {
  return String(text).replace(/\s+/g, " ").trim().toLowerCase();
}

/**
 * Practice-test rules from a course's exam format. `sets` on the format's
 * multiple-choice section can set { min, max, media }; anything left out keeps
 * the World History defaults in PRACTICE_TEST.
 */
export function practiceTestRules(format) {
  const sets = format?.sections?.find((section) => section.kind === "mcq")?.sets || {};
  return {
    minPerStimulus: sets.min ?? PRACTICE_TEST.minPerStimulus,
    maxPerStimulus: sets.max ?? PRACTICE_TEST.maxPerStimulus,
    media: sets.media ?? PRACTICE_TEST.media,
  };
}

// A unit Practice Test mirrors the AP multiple-choice section: sets of questions
// that each depend on one stimulus, with no stand-alone items. By default a set
// has two to four questions on a text source; a course's exam format can
// require other set sizes and allow images and data tables.
export function validatePracticeTest(
  quiz,
  questions,
  location,
  rules = practiceTestRules(null),
) {
  const media = new Set(rules.media);
  requireValue(quiz.practiceTest === true, location, "not a practice test");
  requireValue(
    questions.length > 0 && questions.length <= PRACTICE_TEST.maxQuestions,
    location,
    `a practice test needs 1 to ${PRACTICE_TEST.maxQuestions} questions`,
  );
  const sets = new Map();
  const stems = new Set();
  let previous = null;
  for (const question of questions) {
    const at = `${location}: ${question.id}`;
    requireId(question.stimulusId, `${at} stimulusId`);
    const blocks = question.stimulusBlocks || [];
    requireValue(
      blocks.length > 0 &&
        blocks.every(
          (block) => block.type === "source" && media.has(sourceMedium(block)),
        ),
      at,
      `practice test questions need source stimulusBlocks (${[...media].join(", ")})`,
    );
    requireValue(
      blocks.some((block) => block.id === question.stimulusId),
      at,
      `stimulusId ${question.stimulusId} does not match a stimulus block`,
    );
    const signature = blocks.map((block) => block.id).join("+");
    const set = sets.get(question.stimulusId);
    if (set) {
      requireValue(
        set.signature === signature,
        at,
        `questions on ${question.stimulusId} must share the same stimulus blocks`,
      );
      requireValue(
        previous === question.stimulusId,
        at,
        `questions on ${question.stimulusId} must appear together`,
      );
      set.count += 1;
    } else sets.set(question.stimulusId, { signature, blocks, count: 1 });
    previous = question.stimulusId;
    const stem = normalizedStem(question.prompt);
    requireValue(!stems.has(stem), at, "question stem repeats within this test");
    stems.add(stem);
    requireValue(
      Array.isArray(question.choiceExplanations) &&
        question.choiceExplanations.length === question.choices.length,
      at,
      "practice test questions explain every choice",
    );
    requireValue(
      Number.isInteger(question.nearMissIndex),
      at,
      "practice test questions record their near-miss distractor",
    );
  }
  // A passage appears in only one set, so no excerpt is reused within a test.
  const owners = new Map();
  for (const [id, set] of sets)
    for (const block of set.blocks) {
      requireValue(
        !owners.has(block.id) || owners.get(block.id) === id,
        location,
        `excerpt ${block.id} appears in more than one stimulus set`,
      );
      owners.set(block.id, id);
    }
  for (const [id, set] of sets)
    requireValue(
      set.count >= rules.minPerStimulus && set.count <= rules.maxPerStimulus,
      location,
      `stimulus ${id} is used by ${set.count} questions; use ${rules.minPerStimulus} to ${rules.maxPerStimulus}`,
    );
  requireValue(
    [...sets.values()].some((set) =>
      set.blocks.some((block) => ["primary", "original"].includes(block.sourceType)),
    ),
    location,
    "a practice test needs at least one primary or original stimulus",
  );
  validateQuestionQuality(questions, location);
  return { questionCount: questions.length, setCount: sets.size };
}
