import { escapeHtml as esc } from "../ui.js";
import { BACKUP_CATEGORIES, CATEGORY_LABELS, formatBytes } from "./format.js";

function checkboxList(items, selected, attribute, labels = {}) {
  return items
    .map(
      (item) =>
        `<label class="backup-choice"><input type="checkbox" ${attribute}="${esc(item)}" ${selected.has(item) ? "checked" : ""}> <span>${esc(labels[item] || item)}</span></label>`,
    )
    .join("");
}

function importPreview(preview) {
  if (!preview) return "";
  if (!preview.ok)
    return `<aside class="backup-message note" role="alert"><strong>Import preview unavailable.</strong><p>${esc(preview.reason)}</p></aside>`;
  const summary = preview.plan?.summary || {};
  const detailRows = (preview.plan?.details || [])
    .filter((item) => item.action !== "duplicate")
    .slice(0, 12)
    .map(
      (item) =>
        `<li><code>${esc(item.key)}</code> · ${esc(item.action === "keep-both" ? "kept as a separate local copy" : item.action.replaceAll("-", " "))}</li>`,
    )
    .join("");
  return `<aside class="backup-preview" aria-labelledby="backup-preview-title"><h3 id="backup-preview-title">Nothing has changed yet</h3><p>${summary.imported || 0} new · ${summary.duplicates || 0} duplicate${summary.duplicates === 1 ? "" : "s"} · ${summary.preservedConflicts || 0} preserved conflict${summary.preservedConflicts === 1 ? "" : "s"} · ${summary.replaced || 0} replacement${summary.replaced === 1 ? "" : "s"} · ${summary.unsupported || 0} unsupported.</p>${preview.unsupported?.length ? `<p class="muted">Items that this version cannot read are skipped.</p>` : ""}${detailRows ? `<ul class="backup-preview-list">${detailRows}</ul>` : ""}<label class="backup-strategy">If both devices have the same item<select data-backup-strategy><option value="keep-both" ${preview.strategy === "keep-both" ? "selected" : ""}>Keep both (recommended)</option><option value="replace" ${preview.strategy === "replace" ? "selected" : ""}>Replace what is on this device</option></select></label><p class="muted">Only the items listed above are affected.</p><div class="actions"><button type="button" class="btn" data-backup-action="commit-import">Add these to this device</button><button type="button" class="btn secondary" data-backup-action="clear-import">Cancel</button></div></aside>`;
}

export function backupPanel(state) {
  const categorySet = new Set(state.categories);
  const courseSet = new Set(state.courseIds);
  return `<section class="settings-section backup-card" aria-labelledby="backup-title"><h2 id="backup-title">Move your work to another device</h2><p>Download a file here, and open it on the other device. The file is never sent to us, and it is not encrypted.</p><div class="backup-grid"><fieldset class="backup-kinds"><legend>What to include</legend>${checkboxList(BACKUP_CATEGORIES, categorySet, "data-backup-category", CATEGORY_LABELS)}</fieldset><details class="backup-courses"${courseSet.size < state.availableCourseIds.length ? " open" : ""}><summary>Courses: ${courseSet.size === state.availableCourseIds.length ? "all of them" : `${courseSet.size} of ${state.availableCourseIds.length}`}</summary><fieldset><legend class="visually-hidden">Courses to include</legend>${checkboxList(state.availableCourseIds, courseSet, "data-backup-course", state.courseLabels)}</fieldset></details></div><p class="settings-fine">${state.exportRecordCount} saved item${state.exportRecordCount === 1 ? "" : "s"}, about ${formatBytes(state.exportBytes)}${state.exportHasInvalid ? ". Some older items cannot be included." : ""}</p><div class="actions"><button type="button" class="btn" data-backup-action="download-export">Download file</button><label class="btn secondary backup-file-label">Open a file<input type="file" accept="application/json,.json" data-backup-file></label></div><p class="muted" data-backup-status role="status" aria-live="polite">${esc(state.feedback || "")}</p>${importPreview(state.importPreview)}</section>`;
}
