import { escapeHtml as esc, arrow, breadcrumbs, link } from "../ui.js";
import { sessionShare } from "./config.js";
import { sharePanel } from "../share/views.js";

const COUNTS = [5, 10, 15, 20, 30, 50];
const many = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

// The line beside the start button.
export function sessionSummary(preview) {
  const count = preview?.questionIds?.length || 0;
  if (!count) return { title: "No topics chosen", detail: "Choose at least one topic." };
  const topics = Object.values(preview.allocation || {}).filter((ids) => ids.length);
  return {
    title: `${many(count, "question")} from ${many(topics.length, "topic")}`,
    detail: preview.shortage
      ? "These topics contain no additional questions. Add a topic to include more."
      : preview.repeatedCount
        ? `You have seen ${preview.repeatedCount === count ? "all" : preview.repeatedCount} of them before.`
        : "",
  };
}

export const unitCount = (chosen, total) =>
  chosen ? `${chosen} of ${total} chosen` : many(total, "topic");

function unitGroup(unit, topics, selected, only) {
  const chosen = topics.filter((topic) => selected.has(topic.topicId)).length;
  const rows = topics
    .map(
      (topic) =>
        `<li><label><input type="checkbox" name="topics" value="${esc(topic.topicId)}" ${selected.has(topic.topicId) ? "checked" : ""}><span class="session-code">${esc(topic.code || "")}</span><span>${esc(topic.title)}</span></label></li>`,
    )
    .join("");
  return `<details class="session-unit" data-session-unit-group ${chosen || only ? "open" : ""}>
    <summary><span class="session-unit-name">${unit ? `${esc(String(unit.number))}. ${esc(unit.title)}` : "Topics"}</span><span class="session-unit-count" data-session-unit-count>${unitCount(chosen, topics.length)}</span></summary>
    <label class="session-whole"><input type="checkbox" data-session-unit ${chosen === topics.length ? "checked" : ""}><span>Entire unit</span></label>
    <ul>${rows}</ul>
  </details>`;
}

export function sessionPage({
  courses = [],
  course = null,
  units = [],
  pools = [],
  config,
  preview,
  activeAttempt = null,
  notice = "",
  share = null,
} = {}) {
  const topicMap = new Map();
  for (const pool of pools)
    if (!topicMap.has(pool.topicId)) topicMap.set(pool.topicId, pool);
  const topics = [...topicMap.values()];
  const byUnit = Map.groupBy
    ? Map.groupBy(topics, (topic) => topic.unitId)
    : topics.reduce(
        (groups, topic) =>
          groups.set(topic.unitId, [...(groups.get(topic.unitId) || []), topic]),
        new Map(),
      );
  const selected = new Set(config.topicIds);
  const counts = [...new Set([...COUNTS, config.count])].sort((a, b) => a - b);
  const activeLink = activeAttempt
    ? `/session?course=${encodeURIComponent(config.courseId)}&topics=${encodeURIComponent(config.topicIds.join(","))}&count=${config.count}&mode=${config.mode}&attempt=${encodeURIComponent(activeAttempt.attemptId)}&view=quiz`
    : "";
  const shareState = share || sessionShare(config);
  const summary = sessionSummary(preview);
  const ready = courses.filter(
    (item) =>
      item.id === config.courseId ||
      (item.status === "ready" && item.readyTopicCount !== 0),
  );
  return `<div class="container session-page">${breadcrumbs([
    ["Courses", "/courses"],
    ...(course ? [[course.shortTitle, `/course/${course.id}`]] : []),
    ["Short session"],
  ])}
    <header class="page-intro"><h1>Short session</h1><p>Combine questions from selected topics in one course.</p></header>
    ${notice ? `<p class="session-notice" role="status">${esc(notice)}</p>` : ""}
    ${activeAttempt ? `<aside class="session-resume"><p>Your previous session is unfinished.</p>${link(activeLink, "Continue session", "btn secondary")}</aside>` : ""}
    ${
      topics.length
        ? `<form class="session-builder" data-session-builder>
      <div class="session-builder-grid">
        <label class="session-field"><span>Course</span><select name="course">${ready.map((item) => `<option value="${esc(item.id)}" ${item.id === config.courseId ? "selected" : ""}>${esc(item.title)}</option>`).join("")}</select></label>
        <label class="session-field"><span>Length</span><select name="count" data-session-count>${counts.map((value) => `<option value="${value}" ${config.count === value ? "selected" : ""}>${many(value, "question")}</option>`).join("")}</select></label>
      </div>
      <fieldset class="session-topics"><legend>Topics</legend>${[...byUnit]
        .map(([unitId, group]) =>
          unitGroup(
            units.find((item) => item.id === unitId),
            group,
            selected,
            byUnit.size === 1,
          ),
        )
        .join("")}</fieldset>
      <fieldset class="session-mode"><legend>Show answers</legend><label><input type="radio" name="mode" value="practice" ${config.mode === "practice" ? "checked" : ""}> After each question</label><label><input type="radio" name="mode" value="test" ${config.mode === "test" ? "checked" : ""}> At the end</label></fieldset>
      ${preview?.hasExposure ? `<label class="session-preference"><input type="checkbox" name="preferUnseen" ${config.preferUnseen ? "checked" : ""}> <span>Prioritize questions I have not seen</span></label>` : ""}
      <div class="session-start"><p aria-live="polite" data-session-summary><strong>${summary.title}</strong><span>${summary.detail}</span></p><button type="submit" class="btn" data-session-submit ${preview?.questionIds?.length ? "" : "disabled"}>Start ${arrow}</button></div>
    </form>
    <div data-session-share>${shareState.withinLimit ? sharePanel({ path: shareState.path, title: "Short practice session", label: "Share these topics. Your answers are not included." }) : ""}</div>`
        : `<section class="empty-state"><h2>No topics yet</h2><p>This course has no lessons yet. Choose another one.</p>${link("/courses", "Browse courses", "btn")}</section>`
    }
  </div>`;
}
