// Builds one mixed practice set from a student's progress: some questions due for
// review, some from weak skills, and some from skills not tried yet, ordered so
// neighboring questions need different skills (interleaving).
import { scopeItems } from "./practice.js";
import { LEVELS, dueIds, skillLevel, skillScore } from "./progress.js";

export const SMART_SIZES = Object.freeze([5, 10, 20]);
const REVIEW_SHARE = 0.4;
const NEW_SHARE = 0.25;

// Difficulty follows the skill's level: enough challenge to learn from, without
// starting a new skill on its hardest questions.
const DIFFICULTY_FOR = {
  new: ["easy", "medium", "hard"],
  building: ["easy", "medium", "hard"],
  close: ["medium", "hard", "easy"],
  strong: ["hard", "medium", "easy"],
};

function shuffled(list, random) {
  const copy = [...list];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

export function testSkills(test, sectionId = "") {
  return test.sections
    .filter((section) => !sectionId || section.id === sectionId)
    .flatMap((section) =>
      section.domains.flatMap((domain) =>
        domain.skills.map((skill) => ({
          ...skill,
          sectionId: section.id,
          domainId: domain.id,
          domainTitle: domain.title,
        })),
      ),
    );
}

// No two neighbors share a skill when that can be avoided, and sections alternate
// when a set mixes them.
export function interleave(items) {
  const left = [...items];
  const ordered = [];
  while (left.length) {
    const last = ordered.at(-1);
    const remaining = new Map();
    for (const item of left)
      remaining.set(item.skillId, (remaining.get(item.skillId) || 0) + 1);
    let best = 0;
    let bestScore = -Infinity;
    left.forEach((item, index) => {
      const score =
        (last && item.skillId === last.skillId ? -100 : 0) +
        (last && item.sectionId !== last.sectionId ? 3 : 0) +
        (last && item.domainId !== last.domainId ? 2 : 0) +
        remaining.get(item.skillId) * 2;
      if (score > bestScore) {
        best = index;
        bestScore = score;
      }
    });
    ordered.push(...left.splice(best, 1));
  }
  return ordered;
}

export function buildSmartSet({
  items,
  test,
  progress,
  now,
  size = 10,
  sectionId = "",
  random = Math.random,
}) {
  const pool = scopeItems(items, test, { section: sectionId });
  const byId = new Map(pool.map((item) => [item.id, item]));
  const skills = testSkills(test, sectionId).filter((skill) => skill.itemCount);
  const chosen = new Map();
  const reasons = {};
  const add = (item, reason) => {
    if (!item || chosen.has(item.id) || chosen.size >= size) return false;
    chosen.set(item.id, item);
    reasons[item.id] = reason;
    return true;
  };

  // 1. Due reviews, oldest first.
  const reviews = dueIds(progress, now).filter((id) => byId.has(id));
  for (const id of reviews.slice(0, Math.ceil(size * REVIEW_SHARE)))
    add(byId.get(id), "review");

  // The best unused question for a skill: never tried first, then least recent.
  const nextFor = (skill) => {
    const order = DIFFICULTY_FOR[skillLevel(progress, skill.id)];
    const candidates = shuffled(
      pool.filter((item) => item.skillId === skill.id && !chosen.has(item.id)),
      random,
    );
    const rank = (item) =>
      (progress.items[item.id] ? 10 + progress.items[item.id].last / now : 0) +
      order.indexOf(item.difficulty);
    return candidates.sort((left, right) => rank(left) - rank(right))[0];
  };

  // 2. New skills, spread across domains.
  const untried = shuffled(
    skills.filter((skill) => skillLevel(progress, skill.id) === "new"),
    random,
  );
  const tried = skills
    .filter((skill) => skillLevel(progress, skill.id) !== "new")
    .sort(
      (left, right) => skillScore(progress, left.id) - skillScore(progress, right.id),
    );
  const spread = [];
  const waiting = [...untried];
  while (waiting.length) {
    const seen = new Set();
    for (let index = 0; index < waiting.length;) {
      if (seen.has(waiting[index].domainId)) index += 1;
      else {
        seen.add(waiting[index].domainId);
        spread.push(...waiting.splice(index, 1));
      }
    }
  }
  const newCount = tried.length ? Math.max(1, Math.round(size * NEW_SHARE)) : size;
  for (const skill of spread.slice(0, newCount)) add(nextFor(skill), "new");

  // 3. Weakest skills, going around again if there is room.
  const cycle = [
    ...tried.filter((skill) => LEVELS[skillLevel(progress, skill.id)].rank < 3),
    ...spread.slice(newCount),
    ...tried.filter((skill) => LEVELS[skillLevel(progress, skill.id)].rank === 3),
    ...spread.slice(0, newCount),
  ];
  for (let added = true; added && chosen.size < size;) {
    added = false;
    for (const skill of cycle) {
      const level = skillLevel(progress, skill.id);
      const reason = level === "new" ? "new" : level === "strong" ? "stretch" : "weak";
      if (add(nextFor(skill), reason)) added = true;
    }
  }
  return {
    ids: interleave([...chosen.values()]).map((item) => item.id),
    reasons,
    dueCount: reviews.length,
  };
}

export const REASON_LABELS = Object.freeze({
  review: "Due for review",
  weak: "Building this skill",
  new: "New skill",
  stretch: "Maintaining this skill",
});
