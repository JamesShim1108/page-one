// Moves PSAT/SAT progress between browsers with a file, and clears it. Practice records
// live only in this browser, so a student who changes devices needs a way to take them.
import { escapeHtml as esc } from "../ui.js";
import { joinAnswers } from "../book/engine.js";
import {
  MISS_REASONS,
  PROGRESS_KEY,
  browserStorage,
  emptyProgress,
  readProgress,
} from "./progress.js";
import { answersBefore, cleanAnswers, readAnswers, writeAnswers } from "./answer-list.js";
import { LESSONS_KEY, mergeLessons, readLessons } from "./lesson-progress.js";
import { WORDS_KEY, readWords } from "./words.js";

export const TRANSFER_FORMAT = "page-one-sat-progress";
export const MAX_TRANSFER_BYTES = 4 * 1024 * 1024;
const PREFIX = "page-one:test-prep:";

const read = (storage, key) => {
  try {
    return JSON.parse(storage?.getItem(key) || "null");
  } catch {
    return null;
  }
};
const whole = (value, limit = 1e6) =>
  Number.isInteger(value) && value >= 0 && value <= limit ? value : 0;
const time = (value) => (Number.isFinite(value) && value >= 0 ? value : 0);
const entries = (value) =>
  Object.entries(value || {}).filter(([key]) => /^[a-z0-9-]{1,80}$/.test(key));

// A file can hold anything, so only known fields with sensible values are kept.
export function cleanProgress(value) {
  const progress = readProgress(value);
  const reasons = new Set(MISS_REASONS.map((reason) => reason.id));
  const clean = { ...emptyProgress(), testDate: progress.testDate };
  for (const [id, item] of entries(progress.items))
    if (item && typeof item.skill === "string" && /^[a-z0-9-]+$/.test(item.skill))
      clean.items[id] = {
        skill: item.skill,
        tries: whole(item.tries),
        ...(Number.isInteger(item.misses)
          ? { misses: Math.min(whole(item.misses), whole(item.tries)) }
          : {}),
        streak: whole(item.streak, 100),
        correct: item.correct === true,
        last: time(item.last),
        due: time(item.due),
        ...(reasons.has(item.why) ? { why: item.why } : {}),
      };
  for (const [id, skill] of entries(progress.skills)) {
    if (!skill) continue;
    clean.skills[id] = {
      tries: whole(skill.tries),
      right: Math.min(whole(skill.right), whole(skill.tries)),
      last: time(skill.last),
      recent: (Array.isArray(skill.recent) ? skill.recent : []).filter(
        (pair) => Array.isArray(pair) && pair.length === 2 && pair.every(Number.isFinite),
      ),
    };
  }
  for (const [day, count] of entries(progress.days))
    if (/^\d{4}-\d{2}-\d{2}$/.test(day)) clean.days[day] = whole(count, 10_000);
  for (const [id, count] of entries(progress.whys))
    if (reasons.has(id)) clean.whys[id] = whole(count);
  for (const [id, seconds] of entries(progress.pace))
    if (Array.isArray(seconds))
      clean.pace[id] = seconds.filter((value) => whole(value, 3600));
  return clean;
}

const mergeBy = (left, right, better) => {
  const merged = { ...left };
  for (const [key, value] of Object.entries(right))
    if (!(key in merged) || better(value, merged[key])) merged[key] = value;
  return merged;
};

// Loading the same file twice changes nothing: each record keeps its newer or fuller copy.
export function mergeProgress(current, incoming) {
  const more = (a, b) => a > b;
  return {
    ...current,
    items: mergeBy(current.items, incoming.items, (a, b) => a.last > b.last),
    skills: mergeBy(current.skills, incoming.skills, (a, b) => a.tries > b.tries),
    days: mergeBy(current.days, incoming.days, more),
    whys: mergeBy(current.whys, incoming.whys, more),
    pace: mergeBy(current.pace, incoming.pace, (a, b) => a.length > b.length),
    testDate: current.testDate || incoming.testDate,
  };
}

export function exportTransfer(storage = browserStorage(), now = new Date()) {
  const progress = cleanProgress(read(storage, PROGRESS_KEY));
  return JSON.stringify(
    {
      format: TRANSFER_FORMAT,
      version: 1,
      saved: now.toISOString(),
      progress,
      answers: cleanAnswers(readAnswers(storage, progress.items)),
      words: readWords(read(storage, WORDS_KEY)),
      lessons: readLessons(read(storage, LESSONS_KEY)),
    },
    null,
    1,
  );
}

export function importTransfer(text, storage = browserStorage()) {
  if (text.length > MAX_TRANSFER_BYTES)
    return { ok: false, message: "That file is too large to be a progress file." };
  let file;
  try {
    file = JSON.parse(text);
  } catch {
    file = null;
  }
  if (file?.format !== TRANSFER_FORMAT || file.version !== 1)
    return { ok: false, message: "That is not a Page One PSAT/SAT progress file." };
  const incoming = cleanProgress(file.progress);
  const words = readWords(file.words);
  const current = cleanProgress(read(storage, PROGRESS_KEY));
  const progress = mergeProgress(current, incoming);
  // Files saved before the books existed have only the last answer to each question.
  const answers = joinAnswers(
    readAnswers(storage, current.items),
    file.answers ? cleanAnswers(file.answers) : answersBefore(incoming.items),
  );
  const merged = {
    version: 1,
    words: mergeBy(
      readWords(read(storage, WORDS_KEY)).words,
      words.words,
      (a, b) => a.last > b.last,
    ),
  };
  // Files saved before lessons existed have none, and that is fine.
  const lessons = mergeLessons(
    readLessons(read(storage, LESSONS_KEY)),
    readLessons(file.lessons),
  );
  try {
    storage.setItem(LESSONS_KEY, JSON.stringify(lessons));
    storage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    storage.setItem(WORDS_KEY, JSON.stringify(merged));
    writeAnswers(storage, answers);
  } catch {
    return { ok: false, message: "This browser would not save the file’s progress." };
  }
  const questions = Object.keys(incoming.items).length;
  const count = Object.keys(words.words).length;
  return {
    ok: true,
    message: `Loaded ${questions} ${questions === 1 ? "question" : "questions"} and ${count} ${count === 1 ? "word" : "words"}. Anything newer on this device was kept.`,
  };
}

// Removes progress, books, words, lessons, and any full test in progress.
export function clearTestPrep(storage = browserStorage()) {
  if (!storage) return 0;
  const keys = [];
  for (let index = 0; index < storage.length; index += 1) {
    const key = storage.key(index);
    if (key?.startsWith(PREFIX)) keys.push(key);
  }
  keys.forEach((key) => storage.removeItem(key));
  return keys.length;
}

export function transferPanel({ open = false, confirming = false, message = "" } = {}) {
  return `<details class="tp-how tp-transfer" ${open ? "open" : ""}><summary>Move or clear your progress</summary>
    <p>Your answers, reviews, books, words, and finished lessons are kept in this browser only. To use them on another device, save a file here and load it on the other device.</p>
    <div class="actions"><button type="button" class="btn secondary" data-tp-transfer="save">Save a file</button>
      <label class="btn secondary tp-transfer-file">Load a file<input type="file" accept="application/json,.json" data-tp-transfer-file></label>
      <button type="button" class="text-button" data-tp-transfer="clear">Clear progress</button></div>
    ${confirming ? '<div class="note" role="alert"><p>Clear all PSAT/SAT progress in this browser, including your books, words, finished lessons, and any full test in progress? This cannot be undone.</p><div class="actions"><button type="button" class="btn" data-tp-transfer="confirm">Confirm and clear</button><button type="button" class="btn secondary" data-tp-transfer="cancel">Cancel</button></div></div>' : ""}
    <p class="tp-transfer-message" role="status">${esc(message)}</p></details>`;
}

export function mountTransfer(root, reload) {
  const panel = root.querySelector(".tp-transfer");
  if (!panel) return () => {};
  const show = (state, focus = "") => {
    const holder = document.createElement("div");
    holder.innerHTML = transferPanel({ open: true, ...state });
    root.querySelector(".tp-transfer").replaceWith(holder.firstElementChild);
    if (focus) root.querySelector(focus)?.focus();
  };
  const save = () => {
    try {
      const url = URL.createObjectURL(
        new Blob([exportTransfer()], { type: "application/json;charset=utf-8" }),
      );
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `page-one-sat-progress-${new Date().toISOString().slice(0, 10)}.json`;
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(url), 0);
      show({ message: "Your download has started. Page One did not upload anything." });
    } catch {
      show({ message: "The download could not start in this browser." });
    }
  };
  const onClick = (event) => {
    const action = event.target.closest?.("[data-tp-transfer]")?.dataset.tpTransfer;
    if (action === "save") save();
    else if (action === "clear")
      show({ confirming: true }, '[data-tp-transfer="cancel"]');
    else if (action === "cancel") show({}, '[data-tp-transfer="clear"]');
    else if (action === "confirm") {
      clearTestPrep();
      reload({ open: true, message: "Your PSAT/SAT progress was cleared." });
    }
  };
  const onChange = async (event) => {
    const input = event.target.closest?.("[data-tp-transfer-file]");
    const file = input?.files?.[0];
    if (!file) return;
    const result =
      file.size > MAX_TRANSFER_BYTES
        ? { ok: false, message: "That file is too large to be a progress file." }
        : importTransfer(await file.text());
    if (result.ok) reload({ open: true, message: result.message });
    else show({ message: result.message });
  };
  root.addEventListener("click", onClick);
  root.addEventListener("change", onChange);
  return () => {
    root.removeEventListener("click", onClick);
    root.removeEventListener("change", onChange);
  };
}
