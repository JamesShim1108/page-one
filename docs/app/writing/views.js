import { mathKeysToggle } from "../mathkeys/keys.js";
import { isMathCourse } from "../math/courses.js";
import { escapeHtml as esc, link, breadcrumbs, contextCrumbs } from "../ui.js";
import { frameworkBadges, frameworkGuide } from "../views/framework.js";
import { maxResponseLength } from "./engine.js";
import { formatWritingExport } from "./export.js";
import { sharePanel } from "../share/views.js";
import { renderBlocks, renderSource } from "../blocks.js";

// Model answers may span paragraphs separated by blank lines.
function paragraphs(text) {
  return String(text || "")
    .split(/\n{2,}/)
    .map((paragraph) => `<p>${esc(paragraph)}</p>`)
    .join("");
}

export const wordCount = (text) => (text.trim() ? text.trim().split(/\s+/u).length : 0);
export const saveMessage = (store) => {
  if (store.storageState === "conflict")
    return "This draft changed in another tab. Your visible text is kept here until you choose a version.";
  if (store.storageState === "pending") return "Saving…";
  if (store.storageState === "saved") return "Saved in this browser.";
  if (store.storageState === "temporary") return "Saved for this tab.";
  if (store.storageState === "failed")
    return "Couldn't save the latest changes. Keep this tab open and copy your work before leaving.";
  return store.storageOK
    ? "Your draft will save in this browser as you work."
    : "Draft kept in memory only. This browser could not save it across a reload.";
};

function conflictNotice(store) {
  if (store.storageState !== "conflict" || !store.conflict) return "";
  const conflict = store.conflict;
  return `<aside class="storage-conflict note" role="alert"><strong>This work changed in another tab.</strong><p>Your visible response was not merged or overwritten. ${conflict.reset ? "The saved record was cleared elsewhere." : "A separate recovery copy was saved when possible."}</p><div class="actions">${conflict.remoteRecord ? '<button type="button" class="btn secondary" data-writing-action="resolve-saved">Use saved version</button>' : ""}<button type="button" class="btn secondary" data-writing-action="keep-separate">Keep my version separate</button><button type="button" class="text-button" data-writing-action="copy-conflict">Copy my version</button></div></aside>`;
}

function fieldsFor(quiz) {
  return (
    quiz.responseFields ||
    quiz.parts.map((part) => ({ ...part, label: part.prompt, required: true }))
  );
}

function typeLabel(quiz) {
  return (
    {
      saq: "Short answer with a source",
      leq: "Long essay",
      dbq: "Document-based question",
      skill: "Skill drill",
      frq: "Free-response question",
    }[quiz.exerciseType] || "Short-answer question"
  );
}

function responseField(field, draft, framework, math = false) {
  const placeholder =
    field.placeholder ||
    (field.required === false
      ? "Optional planning notes."
      : "Write your response here. Use specific evidence and explain the connection.");
  const help =
    field.help ||
    (field.required === false
      ? "Optional planning space. It is not included in the self-assessment total."
      : "");
  return `<section class="writing-part">
    <div class="writing-part-heading">${/^[a-z]\d?$/i.test(field.id) ? `<span class="part-letter" aria-hidden="true">${esc(field.id.toUpperCase())}</span>` : ""}
      <label for="writing-${esc(field.id)}"><span class="visually-hidden">${esc(field.label)}. </span>${esc(field.prompt)}</label>
    </div>${frameworkBadges(field.lenses, framework)}
    <textarea id="writing-${esc(field.id)}" name="${esc(field.id)}" data-writing-part="${esc(field.id)}" rows="${field.rows || 8}"${math ? " data-math-input" : ""}
      data-maxlength="${maxResponseLength}" spellcheck="true" ${field.required === false ? "" : "required"} ${draft.reviewed ? "readonly" : ""} aria-describedby="writing-${esc(field.id)}-help"
      placeholder="${esc(placeholder)}">${esc(draft.responses[field.id])}</textarea>
    ${math && !draft.reviewed ? `<div class="writing-math-row">${mathKeysToggle(`writing-${field.id}`)}</div>` : ""}
    <div class="writing-field-meta"><small id="writing-${esc(field.id)}-help" data-default-text="${esc(help)}">${esc(help)}</small>
      <small id="writing-${esc(field.id)}-count">${wordCount(draft.responses[field.id])} words</small>
    </div>
  </section>`;
}

function reviewPart(part, draft) {
  return `<article class="writing-review-part"><h3>Part ${esc(part.id.toUpperCase())}</h3>
    <ul>${part.criteria.map((criterion) => `<li>${esc(criterion)}</li>`).join("")}</ul>
    <details class="model-answer"><summary>Show one model APE response</summary>
      <dl>${[
        ["answer", "Answer"],
        ["prove", "Prove"],
        ["explain", "Explain"],
      ]
        .map(
          ([key, label]) =>
            `<div><dt>${label}</dt><dd>${esc(part.model[key])}</dd></div>`,
        )
        .join("")}</dl>
      <p>${esc(part.alternatives)}</p>
    </details>
    <fieldset class="self-score"><legend>Your assessment of part ${esc(part.id.toUpperCase())}</legend>
      ${[
        [1, "Meets the criteria: 1 point"],
        [0, "Needs revision: 0 points"],
      ]
        .map(
          ([value, label]) =>
            `<label><input aria-label="${esc(part.id.toUpperCase())}: ${esc(label)}" type="radio" name="writing-score-${esc(part.id)}" data-writing-score="${esc(part.id)}" value="${value}" ${draft.scores[part.id] === value ? "checked" : ""}>${label}</label>`,
        )
        .join("")}
    </fieldset>
    <div class="writing-review-links">${(part.review || []).map((review) => link(`/topic/${review.topicId}?section=${review.sectionId}`, `Review ${esc(review.label)}`)).join("")}</div>
  </article>`;
}

export function scoreMessage(store, quiz = null) {
  const total = store.engine.total(store.draft);
  const maximum = store.engine.rubric.reduce(
    (sum, criterion) => sum + criterion.points,
    0,
  );
  return total === null
    ? "Your self-review score: assess every rubric category to see your total."
    : `Your self-review score: ${total} / ${maximum}. This is your assessment, not an automatic grade.`;
}

const points = (count) => `${count} point${count === 1 ? "" : "s"}`;

function rubricRow(criterion, store) {
  // One point is a yes-or-no question, so it asks that. Larger rows ask for a number.
  const labels = criterion.points === 1 ? ["Not yet earned", "Earned"] : null;
  return `<article><h4>${esc(criterion.label)} · ${points(criterion.points)}</h4><p>${esc(criterion.guidance)}</p><fieldset class="self-score"><legend class="visually-hidden">Self-assess ${esc(criterion.label)}</legend>${Array.from(
    { length: criterion.points + 1 },
    (_, value) =>
      `<label><input aria-label="${esc(criterion.label)}: ${labels ? `${labels[value]}, ` : ""}${points(value)}" type="radio" name="writing-score-${esc(criterion.id)}" data-writing-score="${esc(criterion.id)}" value="${value}" ${store.draft.scores[criterion.id] === value ? "checked" : ""}>${labels ? labels[value] : value}</label>`,
  ).join("")}</fieldset></article>`;
}

const reviewLinks = (reviews) => {
  const seen = new Map(
    reviews.map((review) => [`${review.topicId}?section=${review.sectionId}`, review]),
  );
  return `<div class="writing-review-links">${[...seen]
    .map(([path, review]) => link(`/topic/${path}`, `Review ${esc(review.label)}`))
    .join(" ")}</div>`;
};

// A free-response question is reviewed one part at a time: your answer, what earns each
// point, and then the model answer for that part.
function partReview(field, model, quiz, store) {
  const answer = (store.draft.responses[field.id] || "").trim();
  return `<section class="frq-review-part"><h3>${esc(field.label)}</h3>
    <blockquote class="frq-your-answer"><p class="eyebrow">Your answer</p>${answer ? paragraphs(answer) : '<p class="muted">You left this part blank.</p>'}</blockquote>
    <div class="typed-rubric">${quiz.rubric
      .filter((criterion) => criterion.field === field.id)
      .map((criterion) => rubricRow(criterion, store))
      .join("")}</div>
    <details class="model-answer"><summary>Show a model answer</summary><p>${esc(model)}</p></details>
  </section>`;
}

const commonErrors = (quiz) =>
  `<h3>Common errors to avoid</h3><ul>${quiz.commonErrors.map((error) => `<li>${esc(error)}</li>`).join("")}</ul>`;

function typedReview(quiz, store) {
  const fields = fieldsFor(quiz);
  const models = quiz.modelResponse.split(/\n{2,}/);
  const byPart = quiz.exerciseType === "frq" && models.length === fields.length;
  const rubric = byPart
    ? `${fields.map((field, index) => partReview(field, models[index], quiz, store)).join("")}
    <section class="frq-review-part"><h3>Alternative response</h3><p>${esc(quiz.alternateModel)}</p>${commonErrors(quiz)}</section>`
    : `<div class="typed-rubric"><h3>Rubric</h3>${quiz.rubric.map((criterion) => rubricRow(criterion, store)).join("")}</div>
    <details class="model-answer"><summary>Show the annotated model</summary>${paragraphs(quiz.modelResponse)}${quiz.modelNotes?.length ? `<h3>Why this model earns its points</h3><ul class="model-notes">${quiz.modelNotes.map((note) => `<li><strong>${esc(note.label)}.</strong> ${esc(note.text)}</li>`).join("")}</ul>` : ""}<h3>Another defensible route</h3><p>${esc(quiz.alternateModel)}</p>${commonErrors(quiz)}</details>`;
  return `<section class="writing-review" id="writing-review" tabindex="-1" aria-labelledby="writing-review-title">
    <h2 id="writing-review-title">Score your response</h2>
    <p>${byPart ? "Score each part before viewing its model answer." : "Use the rubric as a checklist."} Apply the rubric as strictly as an AP reader would.</p>
    <p id="writing-score" class="note" role="status">${scoreMessage(store, quiz)}</p>
    ${rubric}
    ${reviewLinks(fields.flatMap((field) => field.review || []))}
    <button type="button" class="btn" data-writing-action="revise">Revise responses</button>
    <p class="muted">Revising keeps your writing and clears the self-check scores.</p>
  </section>`;
}

function legacyReview(quiz, store) {
  return `<section class="writing-review" id="writing-review" tabindex="-1" aria-labelledby="writing-review-title">
    <h2 id="writing-review-title">Score your response</h2>
    <p>Each part is worth one self-assessed point. Look for a direct answer, accurate evidence, and a clear explanation. Other defensible answers may also earn credit.</p>
    <p id="writing-score" class="note" role="status">${scoreMessage(store, quiz)}</p>
    ${quiz.parts.map((part) => reviewPart(part, store.draft)).join("")}
    <button type="button" class="btn" data-writing-action="revise">Revise responses</button>
    <p class="muted">Revising keeps your writing and clears the self-check scores.</p>
  </section>`;
}

function documentPacket(quiz, assets = {}) {
  if (quiz.exerciseType !== "dbq") return "";
  return `<section class="document-packet" aria-labelledby="document-packet-title"><h2 id="document-packet-title">Document packet</h2>
    ${quiz.availability === "blocked" ? `<p class="note"><strong>Unavailable until source verification is complete.</strong> The packet remains visible as an authoring record; the unresolved source list is recorded below.</p>` : ""}
    <div class="document-list">${quiz.documents.map((document, index) => (document.attribution ? verifiedDocument(document, index, assets) : `<details class="document-card"><summary>Document ${index + 1}: ${esc(document.label)}${document.status === "blocked" ? " · blocked" : ""}</summary><p>${esc(document.content)}</p><dl><div><dt>Author</dt><dd>${esc(document.metadata.author)}</dd></div><div><dt>Date</dt><dd>${esc(document.metadata.date)}</dd></div><div><dt>Setting / audience</dt><dd>${esc(document.metadata.setting)} · ${esc(document.metadata.audience)}</dd></div><div><dt>Rights / source</dt><dd>${esc(document.metadata.rights)} ${esc(document.sourceNote)}</dd></div></dl></details>`)).join("")}</div></section>`;
}

// A released document reads like an exam document: number, source line, text.
function verifiedDocument(document, index, assets = {}) {
  return `<article class="document-card document-card--verified" id="${esc(document.id)}"><h3>Document ${index + 1}</h3>${renderSource({ sourceType: document.sourceType || "primary", attribution: document.attribution, text: document.content, medium: document.medium, assetId: document.assetId, alt: document.alt, description: document.description, citation: document.citation, note: document.note }, undefined, assets)}</article>`;
}

function promptContext(quiz, className = "") {
  const steps = quiz.scaffold?.length
    ? `<div class="ape-steps">${quiz.scaffold.map((step) => `<div><b>${esc(step.label)}</b><span>${esc(step.text)}</span></div>`).join("")}</div>`
    : "";
  return `<div class="writing-context ${className}">
    <div class="writing-prompt"><h2>${esc(quiz.promptTitle)}</h2><p>${esc(quiz.prompt)}</p></div>
    ${quiz.sourceContext ? `<aside class="note"><strong>${esc(quiz.sourceContext.label)}:</strong> ${esc(quiz.sourceContext.text)}</aside>` : ""}
    <details class="writing-help"><summary>How to answer</summary><p>${esc(quiz.instructions)}</p>${steps}</details>
  </div>`;
}

// Sources stay visible at every width; the prompt disclosure collapses on phones.
function writingStimulus(quiz, assets = {}) {
  return quiz.stimulusBlocks?.length
    ? `<section class="writing-stimulus" aria-label="${quiz.exerciseType === "frq" ? "Given information" : "Sources"}">${renderBlocks(quiz.stimulusBlocks, assets)}</section>`
    : "";
}

function saveActions(store) {
  return `<div class="writing-save-actions" data-writing-save-actions ${store.storageState === "failed" ? "" : "hidden"}><button type="button" class="btn secondary" data-writing-action="retry-save">Retry save</button><button type="button" class="text-button" data-writing-action="copy-draft">Copy draft</button></div>`;
}

function dateLabel(value) {
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? "Date unavailable" : date.toLocaleString();
}

function previewFields(payload) {
  const fields = payload.promptSnapshot?.responseFields;
  if (Array.isArray(fields) && fields.length) return fields;
  return Object.keys(payload.responses || {}).map((id) => ({ id, label: `Part ${id}` }));
}

function responsePreview(
  payload,
  heading,
  restore = false,
  mapped = false,
  recoveryId = "",
) {
  const action = restore
    ? '<button type="button" class="btn secondary" data-writing-action="restore-checkpoint" data-checkpoint-id="' +
      esc(payload.checkpointId) +
      '">Restore this version</button>'
    : mapped
      ? '<button type="button" class="btn secondary" data-writing-action="use-recovery" data-recovery-id="' +
        esc(recoveryId) +
        '">Use mapped fields</button>'
      : '<button type="button" class="text-button" data-writing-action="copy-recovery">Copy this version</button>';
  return `<section class="writing-version-preview" aria-live="polite"><div class="writing-version-head"><div><p class="eyebrow">${heading}</p><p class="muted">${dateLabel(payload.createdAt)} · ${esc(payload.reason || "Saved version")}</p></div><div class="writing-save-actions">${action}<button type="button" class="text-button" data-writing-action="close-preview">Close preview</button></div></div>${previewFields(
    payload,
  )
    .map(
      (field) =>
        `<article><h4>${esc(field.label || field.prompt || field.id)}</h4><pre>${esc(payload.responses?.[field.id] || "")}</pre></article>`,
    )
    .join("")}</section>`;
}

function writingHistory(store) {
  const checkpoints = store.checkpoints || [];
  const recoveries = store.recoveryRecords || [];
  const notice = store.recoveryNotice;
  const recoveryPreview = store.recoveryPreview;
  const recoveryPreviewRecord = recoveryPreview
    ? recoveries.find(
        (record) => record.payload?.recoveryId === recoveryPreview.recoveryId,
      )
    : null;
  return `<section id="writing-history" class="writing-history" aria-labelledby="writing-history-title"><div class="writing-history-heading"><div><h2 id="writing-history-title">Earlier versions</h2><p class="muted">Page One keeps up to 10 automatic local checkpoints for recovery. This is not an account backup.</p></div>${store.clearPending ? "" : '<button type="button" class="text-button" data-writing-action="prepare-clear">Clear this draft</button>'}</div>${notice ? `<aside class="note" role="status">${esc(notice.message)}${notice.retryable ? ' <button type="button" class="text-button" data-writing-action="retry-recovery">Retry recovery</button>' : ""}</aside>` : ""}${store.clearPending ? '<aside class="note" role="alert"><strong>Clear this draft?</strong><p>The current response will be replaced with a blank draft after a recovery checkpoint is created.</p><div class="actions"><button type="button" class="btn" data-writing-action="confirm-clear">Clear draft</button><button type="button" class="btn secondary" data-writing-action="cancel-clear">Cancel</button></div></aside>' : ""}${checkpoints.length ? `<ul class="writing-history-list">${checkpoints.map((checkpoint) => `<li><span>${dateLabel(checkpoint.createdAt)} · ${esc(checkpoint.reason || "checkpoint")}</span><button type="button" class="text-button" data-writing-action="preview-checkpoint" data-checkpoint-id="${esc(checkpoint.checkpointId)}">View version</button></li>`).join("")}</ul>` : '<p class="muted">No earlier checkpoint is available yet.</p>'}${recoveries.length ? `<div class="writing-recovery-list"><h3>Prompt versions needing review</h3><p class="muted">These responses were kept because their prompt version or fields no longer match this activity.</p><ul>${recoveries.map((record) => `<li><span>${dateLabel(record.payload?.createdAt || record.updatedAt)} · ${esc(record.payload?.reason || "Earlier prompt")}</span><span class="writing-save-actions"><button type="button" class="text-button" data-writing-action="preview-recovery" data-recovery-id="${esc(record.recordId)}">View recovery</button>${store.canMapRecovery(record.recordId) ? `<button type="button" class="text-button" data-writing-action="use-recovery" data-recovery-id="${esc(record.recordId)}">Use mapped fields</button>` : ""}</span></li>`).join("")}</ul></div>` : ""}${store.checkpointPreview ? responsePreview(store.checkpointPreview, "CHECKPOINT", true) : ""}${recoveryPreview ? responsePreview(recoveryPreview, "RECOVERED RESPONSE", false, Boolean(recoveryPreviewRecord && store.canMapRecovery(recoveryPreviewRecord.recordId)), recoveryPreviewRecord?.recordId || "") : ""}</section>`;
}

function exportPanel(quiz, store) {
  const snapshot = store.draft.promptSnapshot;
  const title =
    quiz.headline || quiz.title || snapshot?.promptTitle || "Writing response";
  const text = formatWritingExport({
    title,
    promptSnapshot: snapshot,
    responses: store.draft.responses,
    reviewed: store.draft.reviewed,
    scores: store.draft.scores,
  });
  return `<details class="writing-export"><summary>Copy or download response</summary><p>Preview the plain text before copying or downloading. It includes your current in-memory response, even if the latest save is still pending.</p><div class="writing-export-options"><label><input type="checkbox" data-writing-export-option="prompt"> Include the authored prompt</label><label><input type="checkbox" data-writing-export-option="review" ${store.draft.reviewed ? "" : "disabled"}> Include self-review${store.draft.reviewed ? "" : " after review"}</label></div><textarea id="writing-export-preview" readonly aria-label="Writing export preview" rows="10">${esc(text)}</textarea><div class="writing-save-actions"><button type="button" class="btn secondary" data-writing-action="copy-response">Copy response</button><button type="button" class="btn secondary" data-writing-action="download-response">Download text</button></div><p id="writing-export-status" class="muted" role="status" aria-live="polite"></p></details>`;
}

function blockedWritingPage(data) {
  const { quiz, unit } = data;
  return `<div class="container writing-page">${breadcrumbs(contextCrumbs(data, "Writing practice"))}
    <header class="writing-head"><p class="eyebrow">Unit ${unit.number}, document-based question</p>
      <h1>${esc(quiz.headline)}</h1><p class="writing-meta">Unavailable pending source verification</p>${sharePanel({ path: `/writing/${quiz.id}`, title: quiz.promptTitle || quiz.headline, label: "Share this prompt without a response or draft." })}${link(`/print?course=${encodeURIComponent(quiz.courseId)}&kind=writing&writing=${encodeURIComponent(quiz.id)}`, "Print preview", "text-link")}</header>
    <section class="writing-paper blocked-writing" aria-labelledby="blocked-writing-title">
      <h2 id="blocked-writing-title">These documents are not ready yet</h2>
      <p>The seven documents are withheld until each author, date, edition or translation, locator, and reuse-rights record is independently verified. No unverified quotation is presented as evidence.</p>
      ${quiz.unresolvedSources?.length ? `<h3>Open source checks</h3><ul>${quiz.unresolvedSources.map((source) => `<li>${esc(source)}</li>`).join("")}</ul>` : ""}
      <p class="muted">The prompt and rubric remain in the authoring audit. Return to the Unit ${unit.number} hub for the available SAQ, LEQ, and skill practice.</p>
      ${link(`/unit/${unit.id}`, `Return to Unit ${unit.number}`, "btn")}
    </section>
  </div>`;
}

export function writingPage(data, store) {
  const { quiz, unit, framework } = data;
  if (quiz.availability === "blocked") return blockedWritingPage(data);
  const fields = fieldsFor(quiz);
  const typed = Boolean(quiz.exerciseType && quiz.exerciseType !== "saq");
  const review = store.draft.reviewed
    ? typed
      ? typedReview(quiz, store)
      : legacyReview(quiz, store)
    : "";
  return `<div class="container writing-page">${breadcrumbs(contextCrumbs(data, "Writing practice"))}
    <header class="writing-head"><p class="eyebrow">Unit ${unit.number}</p>
      ${quiz.exerciseType === "frq" ? `<h1>${esc(quiz.title)}</h1><p class="lede">${esc(quiz.headline)}</p>` : `<h1>${esc(quiz.headline)}</h1>`}<p class="writing-meta">${typeLabel(quiz)}${fields.length > 1 ? ` · ${fields.length} parts` : ""} · No timer</p>
    </header>
    <div class="writing-layout"><div class="writing-paper">
      ${promptContext(quiz, "writing-context--wide")}
      <details class="writing-prompt-disclosure" open><summary>Prompt</summary>${promptContext(quiz)}</details>
      ${writingStimulus(quiz, data.assets || {})}
      ${documentPacket(quiz, data.assets || {})}
      <form class="writing-form">${fields.map((field) => responseField(field, store.draft, framework, isMathCourse(quiz.courseId))).join("")}
        ${conflictNotice(store)}
        <div class="writing-save-row"><p id="writing-save" class="muted" role="status" aria-live="polite">${saveMessage(store)}</p>${saveActions(store)}</div>
        ${store.draft.reviewed ? '<p class="note">Your responses are below, next to the rubric. Choose Revise responses to change them.</p>' : `<button class="btn" type="submit">Review my response${fields.length === 1 ? "" : "s"}</button><p class="writing-review-note">Shows the rubric and a model answer.</p>`}
      </form>${review}${writingHistory(store)}${exportPanel(quiz, store)}
      <details class="lesson-tools writing-tools"><summary>Print or share</summary>${sharePanel({ path: `/writing/${quiz.id}`, title: quiz.promptTitle || quiz.headline, label: "Share this prompt without a response or draft." })}${link(`/print?course=${encodeURIComponent(quiz.courseId)}&kind=writing&writing=${encodeURIComponent(quiz.id)}`, "Print preview", "text-link")}</details>
    </div><aside class="writing-sidebar">${quiz.sidebar ? `<div class="side-note"><h2>${esc(quiz.sidebar.title)}</h2>${quiz.sidebar.paragraphs.map((text) => `<p>${esc(text)}</p>`).join("")}</div>` : ""}${frameworkGuide(framework)}<p class="writing-disclosure">${esc(quiz.note)}</p></aside></div>
  </div>`;
}
