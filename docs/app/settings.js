import { breadcrumbs, escapeHtml as esc } from "./ui.js";
import { readingSettingsPanel } from "./reading/preferences.js";

function storageExplanation(adapter) {
  if (adapter.storageMode === "temporary")
    return {
      title: "Temporary tab mode",
      text: "New work is kept only in this tab's temporary storage. Existing saved work is not copied into this mode.",
      action: "Return to saved browser mode",
    };
  if (adapter.availability === "persistent")
    return {
      title: "Saved in this browser",
      text: "Page One is using this browser's local storage. There is no account or cloud sync, so another browser or device will not see this work.",
      action: "Use this tab temporarily",
    };
  if (adapter.availability === "session")
    return {
      title: "Saved for this browser session",
      text: "Persistent storage was unavailable, so new work is using session storage. It may not survive a browser restart.",
      action: "Use this tab temporarily",
    };
  return {
    title: "Kept in memory only",
    text: "This browser did not provide usable storage. Keep the tab open or copy important work before leaving.",
    action: "Use this tab temporarily",
  };
}

function countFor(records, predicate) {
  return records.filter(predicate).length;
}

function resetButton(scope, label, detail, records) {
  const count = countFor(records, (record) => {
    if (scope === "all")
      return record.kind !== "reset-state" && record.kind !== "migration";
    if (scope.startsWith("course:")) return record.namespace === scope;
    if (scope === "recent") return record.kind === "recent";
    if (scope === "preferences") return record.kind === "preferences";
    return false;
  });
  return `<div class="settings-action"><div><h3>${esc(label)}</h3><p>${esc(detail)}</p></div>${count ? `<button type="button" class="btn secondary" aria-label="Clear: ${esc(label)}" data-settings-action="prepare-reset" data-settings-scope="${esc(scope)}">Clear</button>` : '<span class="muted">Nothing saved</span>'}</div>`;
}

function confirmation(scope) {
  const label =
    scope === "all"
      ? "everything"
      : scope === "recent"
        ? "recent pages"
        : scope === "preferences"
          ? "reading settings"
          : `private work in ${scope.replace(/^course:/, "the ")} `;
  return `<div class="settings-confirm" role="alert"><p>Clear ${esc(label)}? This cannot restore the deleted work.</p><div class="actions"><button type="button" class="btn" data-settings-action="confirm-reset" data-settings-scope="${esc(scope)}">Confirm and clear</button><button type="button" class="btn secondary" data-settings-action="cancel-reset">Cancel</button></div></div>`;
}

export function settingsPage({
  courses = [],
  adapter,
  records = [],
  resetScope = null,
  feedback = "",
  readingPreferences = {},
  backup = null,
  offline = null,
}) {
  const storage = storageExplanation(adapter);
  return `<div class="container settings-page">${breadcrumbs([["Home", "/"], ["Settings"]])}
    <header class="page-intro"><h1>Settings</h1><p>Your work is saved in this browser. There is no account.</p></header>
    ${feedback ? `<p class="note" role="status">${esc(feedback)}</p>` : ""}
    <section class="settings-section" aria-labelledby="reading-settings-title"><h2 id="reading-settings-title">Reading</h2>${readingSettingsPanel(readingPreferences)}</section>
    ${offline?.page?.() || ""}
    ${backup?.page?.() || ""}
    <section class="settings-section" aria-labelledby="storage-title"><h2 id="storage-title">${esc(storage.title)}</h2><p>${esc(storage.text)} It is not encrypted and may be lost if this device is reset.</p><button type="button" class="btn secondary" data-settings-action="toggle-mode">${esc(storage.action)}</button></section>
    <section class="settings-section" aria-labelledby="clear-title"><h2 id="clear-title">Clear saved work</h2><p>These actions cannot be undone. To keep a copy, first download a file under “Move your work.” Clearing removes work from this browser only, not from any backups maintained by a school.</p>
      ${resetScope ? confirmation(resetScope) : ""}
      <div class="settings-actions">
        ${resetButton("preferences", "Reading settings", "Restore the default text size and spacing. Your progress is not affected.", records)}
        ${resetButton("recent", "Recent pages", "Clear the “Recently opened” list. Drafts and quiz attempts are not affected.", records)}
        ${courses
          .filter(
            (course) =>
              course.status === "ready" &&
              countFor(records, (record) => record.namespace === `course:${course.id}`),
          )
          .map((course) =>
            resetButton(
              `course:${course.id}`,
              course.shortTitle,
              `Delete quiz attempts, drafts, ${course.book ? "term progress, and your book" : "and term progress"} for this course.`,
              records,
            ),
          )
          .join("")}
        ${resetButton("all", "Everything", "Delete all drafts, attempts, term progress, PSAT and SAT progress, and calculator history in this browser. Your reading settings are not affected.", records)}
      </div>
    </section>
  </div>`;
}
