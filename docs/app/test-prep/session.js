// PSAT/SAT practice sessions. These modes share one controller:
//   practice: a skill, domain, or section, one item at a time with feedback
//   smart:    a short mixed set chosen from the student's progress
//   missed:   questions last answered incorrectly
//   endless:  generated math questions for one skill, until the student stops
//   random:   any question on the test, checked as soon as a choice is tapped
//   retest:   an untimed test of the questions missed most, scored at the end
//   module:   a timed set drawn by the test's domain mix, scored at the end
// Answers live in this tab only. What each answer says about a skill is saved by
// progress.js in this browser.
import { escapeHtml as esc, link, arrow, breadcrumbs } from "../ui.js";
import {
  gridInEntryProblem,
  checkResponse,
  scaleLabel,
  NOT_AFFILIATED,
} from "./engine.js";
import { itemView } from "./views.js";
import { check, respond, retry } from "./controller.js";
import {
  createProgressStore,
  MISS_REASONS,
  missedIds,
  PACE_LIMIT,
  skillLevel,
} from "./progress.js";
import {
  buildSmartSet,
  interleave,
  REASON_LABELS,
  SMART_SIZES,
  testSkills,
} from "./smart-set.js";
import { generateForSkill, templatesFor } from "./generators.js";
import {
  filterBar,
  filterQuery,
  pickRandom,
  randomTally,
  readFilters,
} from "./random-problem.js";
import { WEAK_TEST_SIZE, weakTestIds } from "../weak-spots/rank.js";
import { testRecords } from "../weak-spots/records.js";
import { weakSpotsPath } from "../weak-spots/views.js";
import {
  drawModule,
  formatClock,
  scopeItems,
  scopeLabel,
  sectionEstimate,
  summarize,
  targetPace,
} from "./practice.js";

const WARNING_MS = 5 * 60 * 1000;
// Moving between questions focuses the top of the card, so a reading passage
// above the question stays in view.
const QUESTION_TOP = ".tp-item .question-meta";

function crumbs(test, label) {
  return breadcrumbs([
    ["Home", "/"],
    ["PSAT / SAT", "/test-prep"],
    [test.title, `/test-prep/${test.id}`],
    [label],
  ]);
}

const button = (
  action,
  label,
  { secondary = false, extra = "", disabled = false } = {},
) =>
  `<button type="button" class="btn ${secondary ? "secondary" : ""}" data-tp-session="${esc(action)}" ${extra} ${disabled ? "disabled" : ""}>${label}</button>`;

function percent(correct, total) {
  return total ? Math.round((correct / total) * 100) : 0;
}

function groupTable(caption, rows) {
  if (!rows.length) return "";
  return `<div class="tp-table-wrap"><table class="tp-table tp-results-table"><caption>${esc(caption)}</caption>
    <thead><tr><th scope="col">Area</th><th scope="col">Correct</th><th scope="col">Share</th></tr></thead>
    <tbody>${rows.map((row) => `<tr><th scope="row">${esc(row.title)}</th><td>${row.correct} of ${row.total}</td><td>${percent(row.correct, row.total)}%</td></tr>`).join("")}</tbody>
  </table></div>`;
}

function reviewList(summary, numberLabel = "Question") {
  return `<div class="tp-review-list">${summary.results
    .map(({ item, correct, answered }, index) => {
      const status = correct ? "Correct" : answered ? "Incorrect" : "Not answered";
      return `<details class="tp-review-item ${correct ? "is-correct" : "is-missed"}"><summary><span>${numberLabel} ${index + 1} · ${esc(item.skillTitle)}</span><span class="tp-review-status">${status}</span></summary>
      ${itemView(item, reviewState(item, summary.responses[item.id]), { heading: "h3", number: index + 1, mode: "review", footer: "" })}</details>`;
    })
    .join("")}</div>`;
}

function reviewState(item, response) {
  const result = checkResponse(item, response);
  return {
    response: response ?? "",
    checked: true,
    problem: null,
    result: { correct: result.correct, answered: result.answered },
  };
}

const LIVE_MODES = ["smart", "missed", "endless", "random"];
// A tap or a click checks a random problem at once. Arrow keys only move the choice.
const TAP_MS = 800;

export function createTestPrepSession({
  testPrep,
  test,
  items,
  params,
  repaint,
  progress = createProgressStore(),
}) {
  const scope = {
    section: params.get("section") || "",
    domain: params.get("domain") || "",
    skill: params.get("skill") || "",
  };
  const wanted = params.get("mode");
  // A retest runs like a module, with answers at the end, but has no timer or estimate.
  const retest = wanted === "retest";
  const mode = wanted === "module" || retest ? "module" : "practice";
  const retestIds = () =>
    interleave(
      weakTestIds(testRecords(items, test, progress.value, scope)).map((id) =>
        byId.get(id),
      ),
    ).map((item) => item.id);
  const kind = LIVE_MODES.includes(wanted) ? wanted : "scope";
  // These two go on until the student stops, one new question at a time.
  const unending = kind === "endless" || kind === "random";
  let filters = readFilters(test, {
    section: params.get("section"),
    skill: params.get("skill"),
    level: params.get("level"),
  });
  const skillsById = new Map(testSkills(test).map((skill) => [skill.id, skill]));
  const byId = new Map(items.map((item) => [item.id, item]));
  const label = retest
    ? `Areas to improve: ${scope.domain || scope.section || scope.skill ? scopeLabel(test, scope) : test.title}`
    : mode === "module"
      ? `${scopeLabel(test, { section: scope.section })} module`
      : kind === "smart"
        ? `${scope.section ? `${scopeLabel(test, { section: scope.section })} ` : ""}mixed set`.replace(
            /^m/,
            "M",
          )
        : kind === "missed"
          ? "Missed questions"
          : kind === "random"
            ? "Random problem"
            : scopeLabel(test, scope);
  const section = test.sections.find((entry) => entry.id === scope.section);
  let pendingFocus = "";

  // Practice state
  let reasons = {};
  let generatedCount = 0;
  function newQuestion(skillId) {
    const item = generateForSkill(skillsById.get(skillId), test.id, {
      round: generatedCount,
    });
    generatedCount += 1;
    if (item) byId.set(item.id, item);
    return item;
  }
  function nextRandom(shownIds) {
    const next = pickRandom({
      items,
      test,
      filters,
      shown: shownIds,
      progress: progress.value,
      canGenerate: (skillId) => templatesFor(skillId, test.id).length > 0,
    });
    return next?.generate ? newQuestion(next.generate)?.id : next?.id;
  }
  function pickIds() {
    if (retest) return retestIds();
    if (mode === "module") return [];
    if (kind === "random") {
      const first = nextRandom([]);
      return first ? [first] : [];
    }
    if (kind === "smart") {
      const size = Number(params.get("size"));
      const set = buildSmartSet({
        items,
        test,
        progress: progress.value,
        now: progress.now(),
        size: SMART_SIZES.includes(size) ? size : 10,
        sectionId: scope.section,
      });
      reasons = set.reasons;
      return set.ids;
    }
    if (kind === "missed") {
      const inTest = new Set(scopeItems(items, test, scope).map((item) => item.id));
      return missedIds(progress.value).filter((id) => inTest.has(id));
    }
    if (kind === "endless") {
      const first = skillsById.has(scope.skill) && newQuestion(scope.skill);
      return first ? [first.id] : [];
    }
    return scopeItems(items, test, scope).map((item) => item.id);
  }
  const practiceIds = pickIds();
  const states = new Map(practiceIds.map((id) => [id, retry()]));
  // When the question on screen first appeared, and seconds used on each one.
  let shown = { id: "", at: 0 };
  const seconds = new Map();
  // Marked before checking, so a lucky guess is not mistaken for knowing it.
  const guesses = new Set();
  const whys = new Map();

  // Shared position and module state
  let ids = [...practiceIds];
  let index = 0;
  let phase = mode === "module" && !retest ? "intro" : "active";
  let responses = {};
  let flags = new Set();
  let timed = !retest;
  let timerHidden = false;
  let deadline = 0;
  let timeUp = false;

  const current = () => byId.get(ids[index]);
  const focusAfter = (selector) => {
    pendingFocus = selector;
    repaint();
  };

  function startModule() {
    ids =
      drawModule(items, test, scope.section, Math.random, {
        seen: progress.value.items,
      }) || [];
    index = 0;
    responses = {};
    flags = new Set();
    timeUp = false;
    deadline = timed ? Date.now() + section.moduleMinutes * 60 * 1000 : 0;
    phase = "active";
    focusAfter(QUESTION_TOP);
  }

  function finish() {
    if (mode === "module" && phase !== "results")
      for (const id of ids) {
        const result = checkResponse(byId.get(id), responses[id]);
        if (result.answered)
          progress.record(byId.get(id), {
            correct: result.correct,
            response: responses[id],
          });
      }
    phase = "results";
    focusAfter("#tp-results-title");
  }

  // ---- Views

  function intro() {
    const scale = scaleLabel(test);
    const ready = section && drawModule(items, test, scope.section);
    if (!ready)
      return `<section class="empty-state"><h2>This module is not ready yet.</h2><p>More items are needed in every domain before a full module can be drawn.</p>${link(`/test-prep/${test.id}`, "Back to skills", "btn")}</section>`;
    return `<section class="tp-module-intro" aria-labelledby="tp-module-title">
      <dl class="tp-facts">
        <div><dt>Questions</dt><dd>${section.moduleSize}, drawn by the ${esc(test.title)} domain mix</dd></div>
        <div><dt>Time</dt><dd>${section.moduleMinutes} minutes, the length of one official module</dd></div>
        <div><dt>Result</dt><dd>Correct count by domain, and a practice estimate on the ${esc(test.title)} section scale (${esc(scale.section)})</dd></div>
      </dl>
      <label class="tp-check"><input type="checkbox" data-tp-session-toggle="timed" ${timed ? "checked" : ""}> Use the ${section.moduleMinutes}-minute timer</label>
      <p class="muted">Answers stay in this tab only. Reloading or leaving the page ends the module. Each question can be changed until you submit, and explanations appear afterward. This is one module, not the adaptive two-module test.</p>
      <div class="actions">${button("start", `Start module ${arrow}`)}</div>
    </section>`;
  }

  function clock() {
    if (!deadline) return "";
    const remaining = deadline - Date.now();
    return `<div class="tp-clock ${remaining <= WARNING_MS ? "is-warning" : ""}" role="timer" aria-live="off">
      <span data-tp-clock ${timerHidden ? "hidden" : ""}>${formatClock(remaining)}</span>${timerHidden ? '<span class="muted">Timer hidden</span>' : ""}
      <button type="button" class="text-button" data-tp-session="toggle-timer">${timerHidden ? "Show" : "Hide"}</button></div>`;
  }

  function navigator() {
    return `<ol class="tp-navigator" aria-label="Questions">${ids
      .map((id, position) => {
        const answered = String(responses[id] ?? "").trim() !== "";
        const state = [
          position === index ? "is-current" : "",
          answered ? "is-answered" : "",
          flags.has(id) ? "is-flagged" : "",
        ].join(" ");
        const words = [
          answered ? "answered" : "unanswered",
          flags.has(id) ? "flagged" : "",
        ]
          .filter(Boolean)
          .join(", ");
        return `<li><button type="button" class="tp-nav-item ${state}" data-tp-session="goto" data-index="${position}" aria-label="Question ${position + 1}, ${words}" ${position === index && phase === "active" ? 'aria-current="step"' : ""}>${position + 1}</button></li>`;
      })
      .join("")}</ol>`;
  }

  const moduleBar = () =>
    retest ? "" : `<div class="tp-module-bar"><span>${esc(label)}</span>${clock()}</div>`;

  function moduleActive() {
    if (!ids.length) return emptyPractice();
    const item = current();
    const last = index === ids.length - 1;
    const flagged = flags.has(item.id);
    const footer = [
      index > 0 ? button("prev", "Previous", { secondary: true }) : "",
      button("flag", flagged ? "Clear flag" : "Flag for review", {
        secondary: true,
        extra: `aria-pressed="${flagged}"`,
      }),
      last
        ? button("review", `Review answers ${arrow}`)
        : button("next", `Next ${arrow}`),
    ].join("");
    return `${moduleBar()}
      ${itemView(item, { response: responses[item.id] ?? "", problem: item.format === "grid-in" && responses[item.id] ? gridInEntryProblem(responses[item.id]) : null }, { number: index + 1, total: ids.length, mode: "test", footer })}`;
  }

  function moduleReview() {
    const unanswered = ids.filter(
      (id) => String(responses[id] ?? "").trim() === "",
    ).length;
    return `${moduleBar()}
      <section class="question-card tp-module-review" aria-labelledby="tp-review-title">
        <h2 id="tp-review-title">Check your work</h2>
        <p>${unanswered ? `${unanswered} ${unanswered === 1 ? "question is" : "questions are"} unanswered.` : "Every question has an answer."} ${flags.size ? `${flags.size} flagged for review.` : ""} Choose a number to return to it.</p>
        ${navigator()}
        <p class="muted tp-nav-legend"><span class="tp-key is-answered"></span> Answered <span class="tp-key is-flagged"></span> Flagged</p>
        <div class="actions">${button("back", "Back to questions", { secondary: true })}${button("submit", retest ? "Submit test" : "Submit module")}</div>
      </section>`;
  }

  function moduleResults() {
    const set = ids.map((id) => byId.get(id));
    const summary = { ...summarize(test, set, responses), responses };
    if (retest)
      return `<section class="tp-results" aria-labelledby="tp-results-title">
      <h2 id="tp-results-title" tabindex="-1">${summary.correct} of ${summary.total} correct</h2>
      <p class="muted">A question is removed from this test after you answer it correctly twice in a row. ${progress.saved ? "Your areas to improve have been updated on this device." : "This browser is not saving progress, so your areas to improve will not be updated."}</p>
      ${nextStep(summary)}
      ${groupTable("By skill", summary.bySkill)}
      <h3>Review every question</h3>${reviewList(summary)}
      <div class="actions">${button("restart", "Make a new test")}${link(weakSpotsPath(test.id, scope.domain), "Back to areas to improve", "btn secondary")}</div>
    </section>`;
    const estimate = sectionEstimate(test, summary.correct, summary.total);
    return `<section class="tp-results" aria-labelledby="tp-results-title">
      <h2 id="tp-results-title" tabindex="-1">${timeUp ? "Time is up. " : ""}${summary.correct} of ${summary.total} correct</h2>
      <div class="tp-estimate"><p class="eyebrow">${esc(estimate.label)}</p>
        <p class="tp-estimate-range">${estimate.low}–${estimate.high}</p>
        <p>${esc(test.title)} ${esc(section.title)} section scale, ${estimate.min}–${estimate.max}.</p>
        <p class="muted">Not an official score. This band comes only from the share correct on one non-adaptive module. Official scoring uses two adaptive modules and question difficulty, so a real score can fall outside it.</p></div>
      ${groupTable("By domain", summary.byDomain)}
      <h3>Review every question</h3>${reviewList(summary)}
      <div class="actions">${button("restart", "Start a new module")}${link(`/test-prep/${test.id}`, "Back to skills", "btn secondary")}</div>
      <p class="muted">${esc(NOT_AFFILIATED)}</p>
    </section>`;
  }

  function emptyPractice() {
    if (retest)
      return `<section class="empty-state"><h2>No missed questions are available.</h2><p>This test is built from questions you miss, up to ${WEAK_TEST_SIZE} at a time.</p>${link(weakSpotsPath(test.id, scope.domain), "Back to areas to improve", "btn")}</section>`;
    if (kind === "missed")
      return `<section class="empty-state"><h2>No questions to retry.</h2><p>Questions you miss will remain here until you answer them correctly.</p>${link(`/test-practice/${test.id}?mode=smart`, "Start a mixed set", "btn")}</section>`;
    return `<section class="empty-state"><h2>No practice items are available.</h2><p>Items for this skill are still being written.</p>${link(`/test-prep/${test.id}`, "Back to skills", "btn")}</section>`;
  }

  // Under the explanation: say why it was missed, then try the same idea again.
  function afterAnswer(item, state) {
    const guideLink = link(
      `/test-skill/${test.id}?skill=${item.skillId}`,
      "Open the skill guide",
      "text-link",
    );
    const again =
      kind !== "endless" && templatesFor(item.skillId, test.id).length
        ? button("similar", "Try a similar question", { secondary: true })
        : "";
    if (state.result?.correct && !guesses.has(item.id))
      return again ? `<div class="tp-after">${again}</div>` : "";
    const chosen = whys.get(item.id);
    const advice = MISS_REASONS.find((reason) => reason.id === chosen)?.advice || "";
    const why =
      state.result?.correct || item.generated
        ? ""
        : `<fieldset class="tp-why"><legend>What caused the error?</legend>${MISS_REASONS.map((reason) => `<button type="button" class="tp-chip" data-tp-why="${reason.id}" aria-pressed="${chosen === reason.id}">${esc(reason.label)}</button>`).join("")}<p aria-live="polite">${esc(advice)}</p></fieldset>`;
    return `<div class="tp-after">${why}<div class="tp-after-links">${again}${guideLink}</div></div>`;
  }

  function progressBar() {
    if (kind === "random")
      return `${filterBar(test, items, filters)}${randomTally(ids.filter((id) => states.get(id).checked).map((id) => states.get(id).result?.correct === true))}`;
    if (kind === "endless") {
      const checked = [...states.values()].filter((entry) => entry.checked);
      const right = checked.filter((entry) => entry.result?.correct).length;
      return `<p class="tp-progress">${checked.length ? `${right} of ${checked.length} correct so far` : "Each problem uses new values. You may stop at any time."}</p>`;
    }
    return `<div class="tp-dots" role="img" aria-label="Question ${index + 1} of ${ids.length}">${ids
      .map((id, position) => {
        const state = states.get(id);
        const mark = !state.checked
          ? ""
          : state.result?.correct
            ? "is-right"
            : "is-missed";
        return `<i class="${mark} ${position === index ? "is-current" : ""}"></i>`;
      })
      .join("")}</div>`;
  }

  function practiceActive() {
    if (!ids.length && kind === "random")
      return `${filterBar(test, items, filters)}<section class="empty-state"><h2>No problems match.</h2><p>Choose another level or skill.</p></section>`;
    if (!ids.length) return emptyPractice();
    const item = current();
    const state = states.get(item.id);
    if (shown.id !== item.id) shown = { id: item.id, at: Date.now() };
    const last = index === ids.length - 1;
    const previous = index > 0 ? button("prev", "Previous", { secondary: true }) : "";
    const forward =
      unending && last
        ? `${button("finish", "End practice", { secondary: true })}${button("more", `${kind === "random" ? "Next" : "Next question"} ${arrow}`)}`
        : last
          ? button("finish", `See results ${arrow}`)
          : button("next", `Next ${arrow}`);
    const skip =
      unending && last
        ? button("more", "Skip", { secondary: true })
        : button(last ? "finish" : "next", last ? "Finish" : "Skip", { secondary: true });
    const footer = state.checked
      ? `${previous}${forward}`
      : `${unending ? "" : previous}${skip}`;
    const guess = `<label class="tp-guess"><input type="checkbox" data-tp-guess ${guesses.has(item.id) ? "checked" : ""}> I’m guessing</label>`;
    return `${progressBar()}
      ${itemView(item, state, {
        number: index + 1,
        total: unending ? null : ids.length,
        instant: kind === "random",
        footer,
        tag: item.generated ? "New values" : REASON_LABELS[reasons[item.id]] || "",
        before: guess,
        after: afterAnswer(item, state),
      })}`;
  }

  // The skill to work on next: missed in this set, and weakest overall.
  function nextStep(summary) {
    const missed = summary.bySkill.filter((row) => row.correct < row.total);
    if (!missed.length) return "";
    const target = missed.sort(
      (left, right) => left.correct / left.total - right.correct / right.total,
    )[0];
    return `<aside class="tp-next-step"><p class="eyebrow">Best next step</p><p><strong>${esc(target.title)}</strong> accounted for the most errors in this set. The guide takes about three minutes.</p>${link(`/test-skill/${test.id}?skill=${target.id}`, `Open the guide ${arrow}`, "btn")}</aside>`;
  }

  // Time per question in this set, beside the time that test day allows.
  function paceNote(set) {
    const rows = test.sections
      .map((entry) => {
        const times = set
          .filter((item) => skillsById.get(item.skillId)?.sectionId === entry.id)
          .map((item) => seconds.get(item.id))
          .filter((time) => time && time <= PACE_LIMIT);
        if (times.length < 2) return null;
        const average = times.reduce((sum, time) => sum + time, 0) / times.length;
        return `<div><dt>${esc(entry.title)}</dt><dd><strong>${Math.round(average)} s</strong> each. Test day allows about ${targetPace(entry)} s.</dd></div>`;
      })
      .filter(Boolean);
    if (!rows.length) return "";
    return `<section class="tp-pace" aria-labelledby="tp-pace-title"><h3 id="tp-pace-title">Your pace</h3><dl>${rows.join("")}</dl><p class="muted">Prioritize accuracy first. Speed develops with practice.</p></section>`;
  }

  function practiceResults() {
    const shown = unending ? ids.filter((id) => states.get(id).checked) : ids;
    const set = shown.map((id) => byId.get(id));
    const checkedResponses = Object.fromEntries(
      shown.map((id) => [id, states.get(id).checked ? states.get(id).response : ""]),
    );
    const summary = {
      ...summarize(test, set, checkedResponses),
      responses: checkedResponses,
    };
    const strong = summary.bySkill.filter(
      (row) => skillLevel(progress.value, row.id) === "strong",
    ).length;
    const again =
      kind === "scope"
        ? "Practice again"
        : kind === "smart"
          ? "Another set"
          : "Start again";
    return `<section class="tp-results" aria-labelledby="tp-results-title">
      <h2 id="tp-results-title" tabindex="-1">${summary.correct} of ${summary.total} correct</h2>
      <p class="muted">${summary.answered} of ${summary.total} checked. Practice shows accuracy only; timed modules give a practice estimate.${strong ? ` ${strong} ${strong === 1 ? "skill here is" : "skills here are"} now strong.` : ""} ${progress.saved ? "Your skill map is updated on this device." : "This browser is not saving progress, so your skill map will not update."}</p>
      ${nextStep(summary)}
      ${paceNote(set)}
      ${kind === "smart" ? "" : groupTable("By skill", summary.bySkill)}
      <h3>Review</h3>${reviewList(summary)}
      <div class="actions">${button("restart", again)}${link(`/test-prep/${test.id}`, "Back to skills", "btn secondary")}</div>
    </section>`;
  }

  function page() {
    const body =
      mode === "module"
        ? { intro, active: moduleActive, review: moduleReview, results: moduleResults }[
            phase
          ]()
        : phase === "results"
          ? practiceResults()
          : practiceActive();
    const eyebrow = retest
      ? `${test.title} · Practice test`
      : mode === "module"
        ? `${test.title} · Timed module`
        : `${test.title} · Practice`;
    return `<div class="container tp-page tp-session" data-tp-phase="${esc(phase)}">${crumbs(test, label)}
      <div class="page-intro tp-session-intro"><p class="eyebrow">${esc(eyebrow)}</p><h1 id="tp-module-title">${esc(label)}</h1></div>
      ${body}
    </div>`;
  }

  // ---- Interactions

  function act(action, target) {
    if (action === "start") return startModule();
    if (action === "restart") {
      if (retest) {
        ids = retestIds();
        index = 0;
        responses = {};
        flags = new Set();
        phase = "active";
        return focusAfter(QUESTION_TOP);
      }
      if (mode === "module") {
        phase = "intro";
        deadline = 0;
        return focusAfter("h1");
      }
      guesses.clear();
      whys.clear();
      seconds.clear();
      shown = { id: "", at: 0 };
      if (kind !== "scope") ids = pickIds();
      else ids = [...practiceIds];
      for (const id of ids) states.set(id, retry());
      index = 0;
      phase = "active";
      return focusAfter(QUESTION_TOP);
    }
    if (action === "more" || action === "similar") {
      const id =
        action === "more" && kind === "random"
          ? nextRandom(ids)
          : newQuestion(current().skillId)?.id;
      if (!id) return undefined;
      // A skipped problem leaves the list, so it can come up again later.
      const kept =
        kind === "random" ? ids.filter((entry) => states.get(entry).checked) : ids;
      const at = kind === "random" ? kept.length : index + 1;
      ids = [...kept.slice(0, at), id, ...kept.slice(at)];
      index = at - 1;
      states.set(id, retry());
      index += 1;
      return focusAfter(QUESTION_TOP);
    }
    if (action === "next") {
      index = Math.min(ids.length - 1, index + 1);
      return focusAfter(QUESTION_TOP);
    }
    if (action === "prev") {
      index = Math.max(0, index - 1);
      return focusAfter(QUESTION_TOP);
    }
    if (action === "flag") {
      const id = ids[index];
      if (flags.has(id)) flags.delete(id);
      else flags.add(id);
      return focusAfter('[data-tp-session="flag"]');
    }
    if (action === "review") {
      phase = "review";
      return focusAfter("#tp-review-title");
    }
    if (action === "back") {
      phase = "active";
      return focusAfter(QUESTION_TOP);
    }
    if (action === "goto") {
      index = Number(target.dataset.index) || 0;
      phase = "active";
      return focusAfter(QUESTION_TOP);
    }
    if (action === "submit" || action === "finish") return finish();
    if (action === "toggle-timer") {
      timerHidden = !timerHidden;
      return focusAfter('[data-tp-session="toggle-timer"]');
    }
    return undefined;
  }

  function setFilter(name, value) {
    // Choosing another section clears a skill that belongs to the old one.
    filters = readFilters(test, {
      ...filters,
      ...(name === "section" ? { skill: "" } : {}),
      [name]: value,
    });
    globalThis.history?.replaceState?.(
      null,
      "",
      `#/test-practice/${test.id}?${filterQuery(filters)}`,
    );
    const kept = ids.filter((id) => states.get(id)?.checked);
    const next = nextRandom(kept);
    ids = next ? [...kept, next] : [];
    index = Math.max(0, ids.length - 1);
    if (next) states.set(next, retry());
  }

  // Checks the question on screen and saves what it says about the skill.
  function grade(id) {
    const next = check(byId.get(id), states.get(id));
    states.set(id, next);
    if (next.checked) {
      // Only the first try is timed. A retry starts from the explanation.
      const time = seconds.has(id) ? null : (Date.now() - shown.at) / 1000;
      if (time) seconds.set(id, time);
      const { skillId } = byId.get(id);
      progress.record(byId.get(id), {
        correct: next.result.correct,
        response: next.response,
        guessed: guesses.has(id),
        seconds: time,
        sectionId: skillsById.get(skillId)?.sectionId,
      });
    }
    return next.checked;
  }

  function enhance() {
    const root = document.getElementById("main");
    if (!root) return () => {};
    // Keep the timer bar below the sticky site header.
    const placeBar = () =>
      document.documentElement.style.setProperty(
        "--tp-bar-top",
        `${document.querySelector(".site-header")?.offsetHeight || 0}px`,
      );
    placeBar();
    window.addEventListener("resize", placeBar);
    if (pendingFocus) {
      root.querySelector(pendingFocus)?.setAttribute("tabindex", "-1");
      const target = root.querySelector(pendingFocus);
      target?.focus({ preventScroll: true });
      // Focus alone can leave a new screen's heading under the site header. A control
      // that was just used stays where it is, unless it is out of view.
      const top = target?.getBoundingClientRect().top;
      const header = document.querySelector(".site-header")?.offsetHeight || 0;
      const opens = [QUESTION_TOP, "#tp-results-title", "#tp-review-title", "h1"];
      const lowest = window.innerHeight * (opens.includes(pendingFocus) ? 0.6 : 0.95);
      // An explanation opens in the middle of the screen, with the choices still in view.
      if (pendingFocus === ".answer-feedback" && top > window.innerHeight * 0.55)
        window.scrollTo({ top: window.scrollY + top - window.innerHeight * 0.45 });
      else if (target && (top < header + 12 || top > lowest))
        window.scrollTo({ top: window.scrollY + top - header - 28 });
      pendingFocus = "";
    }
    let tappedAt = 0;
    const onPointer = () => (tappedAt = Date.now());
    const onClick = (event) => {
      const chip = event.target.closest?.("button[data-tp-filter]");
      if (chip) {
        setFilter(chip.dataset.tpFilter, chip.dataset.value);
        return focusAfter(
          `[data-tp-filter="section"][data-value="${CSS.escape(chip.dataset.value)}"]`,
        );
      }
      const target = event.target.closest?.("[data-tp-session]");
      const why = event.target.closest?.("[data-tp-why]");
      if (why) {
        whys.set(ids[index], why.dataset.tpWhy);
        progress.explainMiss(ids[index], why.dataset.tpWhy);
        focusAfter(`[data-tp-why="${why.dataset.tpWhy}"]`);
      } else if (target) act(target.dataset.tpSession, target);
      else if (event.target.closest?.('[data-tp-action="retry"]')) {
        states.set(ids[index], retry());
        focusAfter("[data-tp-choice], [data-tp-entry]");
      }
    };
    const onChange = (event) => {
      if (event.target.matches?.("select[data-tp-filter]")) {
        const name = event.target.dataset.tpFilter;
        setFilter(name, event.target.value);
        return focusAfter(`select[data-tp-filter="${name}"]`);
      }
      if (event.target.matches?.('[data-tp-session-toggle="timed"]')) {
        timed = event.target.checked;
        return;
      }
      if (event.target.matches?.("[data-tp-guess]")) {
        if (event.target.checked) guesses.add(ids[index]);
        else guesses.delete(ids[index]);
        return;
      }
      if (!event.target.matches?.("[data-tp-choice]") || phase !== "active") return;
      const id = ids[index];
      if (mode === "module") responses[id] = event.target.value;
      else {
        states.set(id, respond(event.target.value));
        if (kind === "random" && Date.now() - tappedAt < TAP_MS && grade(id))
          return focusAfter(".answer-feedback");
        focusAfter(`[data-tp-choice][value="${CSS.escape(event.target.value)}"]`);
      }
    };
    const onInput = (event) => {
      if (!event.target.matches?.("[data-tp-entry]") || phase !== "active") return;
      const id = ids[index];
      const value = event.target.value;
      const form = event.target.closest("form");
      if (mode === "module") {
        responses[id] = value;
        const live = form.querySelector("[data-tp-live]");
        const problem = value.trim() ? gridInEntryProblem(value) : null;
        if (live) live.textContent = problem || "";
        event.target.toggleAttribute("aria-invalid", Boolean(problem));
      } else {
        states.set(id, respond(value));
        const submit = form.querySelector('button[type="submit"]');
        if (submit) submit.disabled = value.trim() === "";
      }
    };
    const onSubmit = (event) => {
      if (!event.target.matches?.("form[data-tp-item]")) return;
      event.preventDefault();
      if (mode === "module") {
        // Enter in a grid-in moves on, as Next would.
        if (index < ids.length - 1) act("next");
        else act("review");
        return;
      }
      const id = ids[index];
      focusAfter(grade(id) ? ".answer-feedback" : "[data-tp-entry]");
    };
    root.addEventListener("pointerup", onPointer);
    root.addEventListener("click", onClick);
    root.addEventListener("change", onChange);
    root.addEventListener("input", onInput);
    root.addEventListener("submit", onSubmit);

    let timer = 0;
    const live =
      mode === "module" && ids.length > 0 && ["active", "review"].includes(phase);
    if (live && deadline) {
      timer = setInterval(() => {
        const remaining = deadline - Date.now();
        if (remaining <= 0) {
          clearInterval(timer);
          timeUp = true;
          finish();
          return;
        }
        const element = root.querySelector("[data-tp-clock]");
        if (element) element.textContent = formatClock(remaining);
        root
          .querySelector(".tp-clock")
          ?.classList.toggle("is-warning", remaining <= WARNING_MS);
      }, 1000);
    }
    const onLeave = (event) => {
      event.preventDefault();
      event.returnValue = "";
    };
    if (live) window.addEventListener("beforeunload", onLeave);
    return () => {
      window.removeEventListener("resize", placeBar);
      clearInterval(timer);
      window.removeEventListener("beforeunload", onLeave);
      root.removeEventListener("pointerup", onPointer);
      root.removeEventListener("click", onClick);
      root.removeEventListener("change", onChange);
      root.removeEventListener("input", onInput);
      root.removeEventListener("submit", onSubmit);
    };
  }

  return {
    page,
    enhance,
    title: `${label} · ${test.title}`,
    // Exposed for tests.
    debug: () => ({ phase, ids: [...ids], index, responses: { ...responses } }),
    act,
    setFilter,
    setResponse: (value) => {
      if (mode === "module") responses[ids[index]] = value;
      else states.set(ids[index], respond(value));
    },
    checkCurrent: () => {
      const id = ids[index];
      states.set(id, check(byId.get(id), states.get(id)));
    },
  };
}
