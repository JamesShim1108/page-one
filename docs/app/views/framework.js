import { escapeHtml as esc } from "../ui.js";

export function frameworkBadges(ids = [], framework) {
  if (!framework || !ids.length) return "";
  return `<div class="inspect-badges" aria-label="${esc(framework.name)} lenses">
    ${ids
      .map((id) => {
        const theme = framework.themes.find((item) => item.id === id);
        return `<span title="${esc(theme.title)}"><b>${esc(id)}</b> ${esc(theme.shortTitle)}</span>`;
      })
      .join("")}
  </div>`;
}

export function frameworkGuide(framework) {
  if (!framework) return "";
  return `<details class="inspect-guide">
    <summary>${esc(framework.title)}</summary><p>${esc(framework.intro)}</p>
    <dl>${framework.themes
      .map(
        (theme) => `
      <div><dt><span>${esc(theme.id)}</span>${esc(theme.title)}</dt>
      <dd>${esc(theme.question)}<br><small>${esc(theme.example)}</small></dd></div>
    `,
      )
      .join("")}</dl><p class="muted">${esc(framework.sourceNote)}</p>
  </details>`;
}

export function writingInvite(unit, { offlineReading = false } = {}) {
  if (!unit.writingQuizzes?.length) return "";
  const kinds = {
    saq: "Short answer",
    leq: "Long essay",
    dbq: "Document-based essay",
    skill: "Skill practice",
  };
  // Math courses practice free-response questions rather than evidence-based essays.
  const frqOnly = unit.writingQuizzes.every((quiz) => quiz.exerciseType === "frq");
  if (offlineReading)
    return `<section class="writing-invite" id="writing" data-reading-section="writing"><h2>Writing practice needs a connection</h2><p>Your saved reading pack excludes writing activities and answer tasks. Reconnect to open this practice.</p></section>`;
  return `<section class="writing-invite" id="writing" data-reading-section="writing">
    <h2>${frqOnly ? "Free-response practice" : "Writing practice"}</h2>
    <p>Write a response, score it against the rubric, and compare it with a sample.</p>
    <ul class="writing-invite-list">${unit.writingQuizzes
      .map((quiz) => ({
        ...quiz,
        name: quiz.topic || quiz.title,
        kind: kinds[quiz.exerciseType] || (quiz.points ? `${quiz.points} points` : ""),
      }))
      .map((quiz) =>
        quiz.availability === "blocked"
          ? `<li>${esc(quiz.name)} <span class="muted">Not ready yet</span></li>`
          : `<li><a href="#/writing/${esc(quiz.id)}">${esc(quiz.name)}${quiz.kind ? ` <span>${esc(quiz.kind)}</span>` : ""}</a></li>`,
      )
      .join("")}</ul>
  </section>`;
}

export function sourceList(sources) {
  return sources
    .map(
      (source) =>
        `<li>${source.url ? `<a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.label)}</a>` : esc(source.label)}</li>`,
    )
    .join("");
}

export function sourceLabel(sources = [], id = "") {
  return sources.find((source) => source.id === id)?.label || id;
}

export function sourceLabels(sources = [], ids = []) {
  return ids
    .map((id) => sourceLabel(sources, id))
    .filter(Boolean)
    .join(" · ");
}
