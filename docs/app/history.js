import { escapeHtml as esc, link, breadcrumbs } from "./ui.js";
import { sessionPath } from "./session/config.js";
import { weakSpotsPath } from "./weak-spots/views.js";

function dateLabel(value) {
  if (!value) return "Date not recorded";
  const date = new Date(value);
  return Number.isNaN(date.valueOf())
    ? "Date not recorded"
    : new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(date);
}

function attemptState(attempt) {
  if (attempt.status === "complete" || attempt.complete) return "Complete";
  if (attempt.status === "abandoned") return "Abandoned";
  return "In progress";
}

// Short sessions and weak-spot tests have no quiz page of their own.
export function attemptPath(attempt) {
  const quiz = attempt.quizId || attempt.activityId || "activity";
  const attemptId = attempt.attemptId || quiz;
  const done = attempt.status === "complete" || attempt.complete;
  const view = done ? "results" : "quiz";
  const { kind, sessionConfig, scopeId, topicId } = attempt.provenance || {};
  if (kind === "weak-spots" && scopeId)
    return weakSpotsPath(scopeId, topicId, { attempt: attemptId, view });
  if (kind === "custom-session" && sessionConfig)
    return sessionPath(sessionConfig, { attemptId, view });
  return `/${view}/${quiz}?attempt=${encodeURIComponent(attemptId)}`;
}

function provenanceLabel(attempt, index, groupSize) {
  if (attempt.provenance?.kind === "legacy-migration") return "Earlier saved attempt";
  if (attempt.provenance?.kind === "imported") return "Imported attempt";
  if (attempt.selectionKind === "review" || attempt.mode === "weak")
    return "Review session";
  return index === groupSize - 1
    ? "First recorded attempt in this browser"
    : "Repeat attempt";
}

function resultLabel(attempt) {
  if (attempt.status !== "complete" && !attempt.complete) return "";
  if (Number.isInteger(attempt.questionCount)) {
    if (attempt.scoreKnown === false || !Number.isInteger(attempt.correct))
      return "Result not available for this saved record.";
    return `${attempt.correct} / ${attempt.questionCount} correct · ${Math.round((attempt.correct / Math.max(attempt.questionCount, 1)) * 100)}%${attempt.unanswered ? ` · ${attempt.unanswered} unanswered` : ""}`;
  }
  const ids = attempt.orderedQuestionIds || attempt.ids || [];
  const questions = Object.fromEntries(
    (attempt.questionSnapshot?.questions || []).map((question) => [
      question.id,
      question,
    ]),
  );
  if (!ids.length || ids.some((id) => !Number.isInteger(questions[id]?.correctAnswer)))
    return "Result not available for this saved record.";
  let answered = 0;
  let correct = 0;
  for (const id of ids) {
    const response =
      attempt.responses?.[id] ||
      (Object.hasOwn(attempt.answers || {}, id)
        ? { selectedChoiceIndex: attempt.answers[id] }
        : null);
    const selected = Number.isInteger(response?.selectedChoiceIndex)
      ? response.selectedChoiceIndex
      : response?.selected;
    if (!Number.isInteger(selected)) continue;
    answered += 1;
    if (selected === questions[id]?.correctAnswer) correct += 1;
  }
  return `${correct} / ${ids.length} correct · ${Math.round((correct / Math.max(ids.length, 1)) * 100)}%${answered < ids.length ? ` · ${ids.length - answered} unanswered` : ""}`;
}

// Combines per-attempt skill tallies. Questions can repeat across attempts, so
// this describes practice in this browser rather than a calibrated estimate.
export function skillTotals(attempts = []) {
  const totals = new Map();
  for (const attempt of attempts) {
    if (attempt.status !== "complete" && !attempt.complete) continue;
    for (const [id, skill] of Object.entries(attempt.skills || {})) {
      const total = totals.get(id) || {
        id,
        label: skill.label || id,
        code: skill.code || "",
        correct: 0,
        total: 0,
        attempts: 0,
      };
      total.correct += Number(skill.correct) || 0;
      total.total += Number(skill.total) || 0;
      total.attempts += 1;
      totals.set(id, total);
    }
  }
  return [...totals.values()]
    .filter((item) => item.total > 0)
    .sort(
      (left, right) =>
        String(left.code).localeCompare(String(right.code), undefined, {
          numeric: true,
        }) || left.label.localeCompare(right.label),
    );
}

function skillTotalsView(attempts, courseId) {
  if (!courseId) return "";
  const totals = skillTotals(attempts);
  if (!totals.length) return "";
  const weakest = totals
    .filter((item) => item.total >= 4)
    .sort((left, right) => left.correct / left.total - right.correct / right.total)[0];
  return `<section class="skill-breakdown history-skills" aria-labelledby="history-skills-title"><div class="section-heading"><h2 id="history-skills-title">AP skills across completed attempts</h2><span>This browser only</span></div><div class="table-wrap" role="region" tabindex="0" aria-label="Skill accuracy across attempts"><table><thead><tr><th scope="col">Skill</th><th scope="col">Correct</th><th scope="col">Accuracy</th><th scope="col">Attempts</th></tr></thead><tbody>${totals
    .map((item) => {
      const percent = Math.round((item.correct / item.total) * 100);
      return `<tr><th scope="row">${item.code ? `<span class="skill-code">${esc(item.code)}</span> ` : ""}${esc(item.label)}</th><td>${item.correct} / ${item.total}</td><td><span class="skill-bar" aria-hidden="true"><span style="width:${percent}%"></span></span>${percent}%</td><td>${item.attempts}</td></tr>`;
    })
    .join(
      "",
    )}</tbody></table></div><p class="muted">${weakest ? `Lowest so far with at least four answers: <strong>${esc(weakest.label)}</strong>. ` : ""}A question counts each time that you answer it.</p></section>`;
}

export function historyPage({ courses = [], attempts = [], courseId = "", quizId = "" }) {
  const course = courses.find((item) => item.id === courseId);
  const filtered = attempts.filter(
    (attempt) =>
      (!courseId || attempt.courseId === courseId) &&
      (!quizId || attempt.quizId === quizId),
  );
  const groups = new Map();
  for (const attempt of filtered) {
    const key = attempt.quizId || attempt.activityId || "unknown";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(attempt);
  }
  for (const group of groups.values())
    group.sort(
      (left, right) =>
        new Date(right.completedAt || right.startedAt || 0) -
        new Date(left.completedAt || left.startedAt || 0),
    );
  const rows = [...groups.values()]
    .flatMap((group) =>
      group.map((attempt, index) => ({ attempt, index, groupSize: group.length })),
    )
    .sort(
      (left, right) =>
        new Date(right.attempt.completedAt || right.attempt.startedAt || 0) -
        new Date(left.attempt.completedAt || left.attempt.startedAt || 0),
    );
  return `<div class="history-page"><div class="history-inner">
    ${breadcrumbs(course ? [["Courses", "/courses"], [course.shortTitle, `/course/${course.id}`], ["History"]] : [["Home", "/"], ["History"]])}
    <header class="history-heading"><h1>Your quizzes</h1><p>Every quiz that you have started in this browser.</p></header>
    ${
      attempts.length || courseId
        ? `<nav class="history-filters" aria-label="History course filter"><span>Course:</span>${link("/history", "All courses", !courseId ? "active" : "text-link")}${courses
            .filter(
              (item) =>
                item.id === courseId ||
                attempts.some((attempt) => attempt.courseId === item.id),
            )
            .map((item) =>
              link(
                `/history?course=${encodeURIComponent(item.id)}`,
                item.shortTitle,
                item.id === courseId ? "active" : "text-link",
              ),
            )
            .join("")}</nav>`
        : ""
    }
    ${skillTotalsView(filtered, courseId)}
    ${
      rows.length
        ? `<div class="history-list" role="list">${rows
            .map(({ attempt, index, groupSize }) => {
              const quiz = attempt.quizId || attempt.activityId || "activity";
              const href = attemptPath(attempt);
              const action =
                attempt.status === "complete" || attempt.complete
                  ? "View results"
                  : attempt.status === "abandoned"
                    ? "Continue"
                    : "Resume";
              const mode = attempt.feedbackMode === "test" ? "Test" : "Practice";
              const questionCount =
                attempt.questionCount ??
                (attempt.orderedQuestionIds || attempt.ids || []).length;
              const answered =
                attempt.answered ??
                (attempt.responses
                  ? Object.keys(attempt.responses).length
                  : Object.keys(attempt.answers || {}).length);
              return `<article class="history-item" role="listitem"><div class="history-item-heading"><div><p class="eyebrow">${esc(provenanceLabel(attempt, index, groupSize))}</p><h2>${esc(attempt.activityTitle || attempt.quizTitle || quiz)}</h2></div><span class="pill">${esc(attemptState(attempt))}</span></div><p class="history-meta">${esc(mode)} · ${attempt.selectionKind === "review" ? "Review session" : "Full selected set"} · ${dateLabel(attempt.completedAt || attempt.startedAt)}</p><p class="history-result">${esc(resultLabel(attempt) || `${questionCount} questions · ${answered} selected`)}</p>${link(href, `${action} →`, "btn secondary")}</article>`;
            })
            .join("")}</div>`
        : `<div class="empty-state"><h2>No quizzes yet</h2><p>Start any quiz, and it will be listed here with your score.</p>${link(course ? `/course/${course.id}` : "/courses", course ? "Return to course" : "Browse courses", "btn")}</div>`
    }
  </div></div>`;
}
