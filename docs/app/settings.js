import { breadcrumbs, escapeHtml as esc, link } from "./ui.js";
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
      text: "Page One is using this browser's local storage. There is no account or cloud sync, so another browser will not see this work.",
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
  return `<div class="settings-action"><div><h3>${esc(label)}</h3><p>${esc(detail)}</p><small>${count ? `${count} saved item${count === 1 ? "" : "s"}` : "Nothing saved"}</small></div><button type="button" class="btn secondary" data-settings-action="prepare-reset" data-settings-scope="${esc(scope)}">Clear</button></div>`;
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
  return `<div class="settings-confirm" role="alert"><p>Clear ${esc(label)}? This cannot restore the deleted work.</p><div class="actions"><button type="button" class="btn" data-settings-action="confirm-reset" data-settings-scope="${esc(scope)}">Yes, clear it</button><button type="button" class="btn secondary" data-settings-action="cancel-reset">Cancel</button></div></div>`;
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
    <section class="settings-card reading-settings-card" aria-labelledby="reading-settings-title"><h2 id="reading-settings-title">Reading settings</h2><p>Change the size and spacing of lesson text.</p>${readingSettingsPanel(readingPreferences)}</section>
    <section class="settings-card" aria-labelledby="storage-title"><h2 id="storage-title">${esc(storage.title)}</h2><p>${esc(storage.text)}</p><p class="muted">It is not copied to your other devices, and it is not encrypted. If your school resets this device, it may be lost.</p><button type="button" class="btn secondary" data-settings-action="toggle-mode">${esc(storage.action)}</button></section>
    <section class="settings-card" aria-labelledby="clear-title"><h2 id="clear-title">Clear saved work</h2><p>You cannot undo these. To keep a copy first, export your data below.</p>
      ${resetScope ? confirmation(resetScope) : ""}
      <div class="settings-actions">
        ${resetButton("preferences", "Reset reading settings", "Go back to the usual text size and spacing. Your progress stays.", records)}
        ${resetButton("recent", "Clear recent pages", "Empty the “Recently opened” list. Drafts and quiz attempts stay.", records)}
        ${courses
          .filter(
            (course) =>
              course.status === "ready" &&
              countFor(records, (record) => record.namespace === `course:${course.id}`),
          )
          .map((course) =>
            resetButton(
              `course:${course.id}`,
              `Clear ${course.shortTitle} work`,
              "Delete quiz attempts, drafts, and term progress for this course.",
              records,
            ),
          )
          .join("")}
        ${resetButton("all", "Clear everything", "Delete all drafts, attempts, term progress, PSAT and SAT progress, and calculator history in this browser. Your reading settings stay.", records)}
      </div>
    </section>
    ${backup?.page?.() || ""}
    ${offline?.page?.() || ""}
    <section class="settings-card"><h2>On a school device</h2><p>Clearing your work here deletes it from this browser. It cannot delete copies that your school keeps in its own backups.</p>${link("/courses", "Back to courses", "btn secondary")}</section>
  </div>`;
}
