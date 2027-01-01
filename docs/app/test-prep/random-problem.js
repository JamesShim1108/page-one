// Random problems: one question at a time from everything on the test, checked the
// moment a choice is tapped. The filters and the picker are plain functions, so tests
// run without a browser; session.js shows the questions.
import { escapeHtml as esc } from "../ui.js";
import { scopeItems } from "./practice.js";
import { testSkills } from "./smart-set.js";

export const RANDOM_LEVELS = Object.freeze([
  ["", "Any level"],
  ["easy", "Easy"],
  ["medium", "Medium"],
  ["hard", "Hard"],
]);
// About one math problem in four is made from a template, so its numbers are new.
const NEW_NUMBERS_SHARE = 0.25;

// Keeps only filters that the test has. A skill decides its own section.
export function readFilters(test, { section = "", skill = "", level = "" } = {}) {
  const known = testSkills(test).find((entry) => entry.id === skill);
  const sectionId = known
    ? known.sectionId
    : test.sections.some((entry) => entry.id === section)
      ? section
      : "";
  return {
    section: sectionId,
    skill: known ? known.id : "",
    level: RANDOM_LEVELS.some(([id]) => id === level) ? level : "",
  };
}

export const filterQuery = ({ section, skill, level }) =>
  new URLSearchParams(
    Object.entries({
      mode: "random",
      section: skill ? "" : section,
      skill,
      level,
    }).filter(([, value]) => value),
  ).toString();

export function randomPool(items, test, { section, skill, level }) {
  return scopeItems(items, test, { section, skill, domain: "" }).filter(
    (item) => !level || item.difficulty === level,
  );
}

/**
 * The next problem: { id }, or { generate: skillId } for one with new numbers.
 * Problems never answered before come first, then the ones answered longest ago.
 * Nothing repeats in a session until every problem in the pool has been shown.
 */
export function pickRandom({
  items,
  test,
  filters,
  shown = [],
  progress = { items: {} },
  canGenerate = () => false,
  random = Math.random,
}) {
  const pool = randomPool(items, test, filters);
  if (!pool.length) return null;
  const used = new Set(shown);
  const fresh = pool.filter((item) => !used.has(item.id));
  const choose = (list) => list[Math.floor(random() * list.length)];
  const source = fresh.length ? fresh : pool.filter((item) => item.id !== shown.at(-1));
  const next = choose(source.length ? source : pool);
  if (
    !filters.level &&
    canGenerate(next.skillId) &&
    (!fresh.length || random() < NEW_NUMBERS_SHARE)
  )
    return { generate: next.skillId };
  const untried = source.filter((item) => !progress.items[item.id]);
  if (untried.length) return { id: choose(untried).id };
  const oldest = [...source].sort(
    (left, right) =>
      (progress.items[left.id]?.last || 0) - (progress.items[right.id]?.last || 0),
  );
  return { id: choose(oldest.slice(0, Math.max(1, Math.ceil(oldest.length / 3)))).id };
}

// Correct answers in a row, counted back from the latest one.
export function streakOf(results) {
  let streak = 0;
  for (let index = results.length - 1; index >= 0 && results[index]; index -= 1)
    streak += 1;
  return streak;
}

export function filterBar(test, items, filters) {
  const count = randomPool(items, test, filters).length;
  const chips = [["", "Both"], ...test.sections.map((s) => [s.id, s.title])]
    .map(
      ([id, title]) =>
        `<button type="button" class="tp-chip" data-tp-filter="section" data-value="${esc(id)}" aria-pressed="${filters.section === id}">${esc(title)}</button>`,
    )
    .join("");
  const skills = test.sections
    .filter((section) => !filters.section || section.id === filters.section)
    .flatMap((section) =>
      section.domains.map(
        (domain) =>
          `<optgroup label="${esc(domain.title)}">${domain.skills.map((skill) => `<option value="${esc(skill.id)}" ${filters.skill === skill.id ? "selected" : ""}>${esc(skill.title)}</option>`).join("")}</optgroup>`,
      ),
    )
    .join("");
  return `<section class="tp-filters" aria-label="Choose what to practice">
    <div class="tp-filter-chips" role="group" aria-label="Section">${chips}</div>
    <div class="tp-filter-selects">
      <label><span>Skill</span> <select data-tp-filter="skill"><option value="">Any skill</option>${skills}</select></label>
      <label><span>Level</span> <select data-tp-filter="level">${RANDOM_LEVELS.map(([id, title]) => `<option value="${id}" ${filters.level === id ? "selected" : ""}>${title}</option>`).join("")}</select></label>
      <span class="muted tp-filter-count" aria-live="polite">${count} ${count === 1 ? "problem" : "problems"}</span>
    </div>
  </section>`;
}

export function randomTally(results) {
  if (!results.length)
    return `<p class="tp-tally">Select an answer to see immediately whether it is correct and why.</p>`;
  const right = results.filter(Boolean).length;
  const streak = streakOf(results);
  return `<p class="tp-tally" aria-live="polite"><span><strong>${right}</strong> of ${results.length} correct</span>${streak > 1 ? `<span class="tp-streak"><strong>${streak}</strong> in a row</span>` : ""}</p>`;
}
