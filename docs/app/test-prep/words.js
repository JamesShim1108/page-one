// Vocabulary practice: short rounds of vocabulary in context. The reader predicts a meaning from the
// sentence before any choice appears, which is the method that Words in Context rewards.
// Each word comes back on the same spacing schedule as missed questions.
import { escapeHtml as esc, link, arrow, breadcrumbs } from "../ui.js";
import {
  browserStorage,
  createProgressStore,
  daysUntilTest,
  reviewDelay,
} from "./progress.js";
import { createRandom } from "./random.js";

export const WORDS_KEY = "page-one:test-prep:words";
export const ROUND_SIZE = 8;
const NEW_PER_ROUND = 5;
const MISSED_DELAY = 10 * 60 * 1000;
export const KNOWN_STREAK = 3;

const count = (value) => (Number.isInteger(value) && value >= 0 ? value : 0);

// Reads saved progress and drops anything that is not in the expected shape.
export function readWords(value) {
  const words = {};
  if (
    value &&
    typeof value === "object" &&
    value.words &&
    typeof value.words === "object"
  )
    for (const [id, entry] of Object.entries(value.words))
      if (/^[a-z-]+$/.test(id) && entry && Number.isFinite(entry.due))
        words[id] = {
          tries: count(entry.tries),
          streak: count(entry.streak),
          due: entry.due,
          last: Number.isFinite(entry.last) ? entry.last : 0,
        };
  return { version: 1, words };
}

export function recordWord(saved, id, correct, now, daysLeft = null) {
  const previous = saved.words[id];
  const streak = correct ? (previous?.streak || 0) + 1 : 0;
  return {
    ...saved,
    words: {
      ...saved.words,
      [id]: {
        tries: (previous?.tries || 0) + 1,
        streak,
        last: now,
        due: now + (correct ? reviewDelay(streak, daysLeft) : MISSED_DELAY),
      },
    },
  };
}

// Due words first, oldest first, and then new ones. If neither fills the round, the words
// that are due soonest come early.
export function pickRound(words, saved, now, random, size = ROUND_SIZE) {
  const seen = (word) => saved.words[word.id];
  const byDue = (a, b) => seen(a).due - seen(b).due;
  const due = words.filter((word) => seen(word) && seen(word).due <= now).sort(byDue);
  const fresh = random.shuffle(words.filter((word) => !seen(word)));
  const chosen = due.slice(0, size);
  chosen.push(
    ...fresh.slice(
      0,
      Math.min(chosen.length ? NEW_PER_ROUND : size, size - chosen.length),
    ),
  );
  if (chosen.length < size) {
    const later = words
      .filter((word) => seen(word) && !chosen.includes(word))
      .sort(byDue);
    chosen.push(...later.slice(0, size - chosen.length));
  }
  return random.shuffle(chosen);
}

export function wordCounts(words, saved, now) {
  const entries = words.map((word) => saved.words[word.id]).filter(Boolean);
  return {
    total: words.length,
    started: entries.length,
    known: entries.filter((entry) => entry.streak >= KNOWN_STREAK).length,
    due: entries.filter((entry) => entry.due <= now).length,
  };
}

export function createWordStore({
  storage = browserStorage(),
  now = () => Date.now(),
} = {}) {
  let value = readWords(null);
  try {
    value = readWords(JSON.parse(storage?.getItem(WORDS_KEY) || "null"));
  } catch {
    value = readWords(null);
  }
  return {
    get value() {
      return value;
    },
    now,
    record(id, correct, daysLeft) {
      value = recordWord(value, id, correct, now(), daysLeft);
      try {
        storage?.setItem(WORDS_KEY, JSON.stringify(value));
      } catch {
        // The round goes on if this browser will not save it.
      }
      return value;
    },
  };
}

const wordChoices = (word, random) =>
  random.shuffle([
    { word: word.id, meaning: word.meaning, correct: true },
    ...word.others.map((other) => ({ ...other, correct: false })),
  ]);

// The sentence with its blank, or with the word and the clue marked once it is answered.
function sentenceView(word, answered) {
  const mark = (text) =>
    answered
      ? esc(text).replace(
          esc(word.clue),
          `<mark class="tp-clue">${esc(word.clue)}</mark>`,
        )
      : esc(text);
  const [before, after] = word.sentence.split("___");
  const blank = answered
    ? `<strong class="tp-word-filled">${esc(word.id)}</strong>`
    : '<span class="tp-word-blank"><span class="visually-hidden">blank</span></span>';
  return `<p class="tp-word-sentence" id="tp-word-sentence" tabindex="-1">${mark(before)}${blank}${mark(after)}</p>`;
}

export function createWordGym({
  test,
  words,
  repaint,
  store = createWordStore(),
  progress = createProgressStore().value,
  seed = String(Date.now()),
}) {
  const random = createRandom(seed);
  const daysLeft = daysUntilTest(progress, store.now());
  let state;

  function start() {
    const round = pickRound(words, store.value, store.now(), random);
    state = {
      round,
      choices: round.map((word) => wordChoices(word, random)),
      index: 0,
      shown: false,
      picked: null,
      results: [],
    };
  }
  start();

  const current = () => state.round[state.index];

  function questionView() {
    const word = current();
    const choices = state.choices[state.index];
    const answered = state.picked !== null;
    const right = answered && choices[state.picked].correct;
    const options = `<ul class="tp-word-choices">${choices
      .map((choice, index) => {
        const mark = !answered
          ? ""
          : choice.correct
            ? "is-right"
            : index === state.picked
              ? "is-wrong"
              : "is-other";
        const note = answered
          ? `<span class="tp-word-meaning">${esc(choice.meaning)}</span>`
          : "";
        const spoken =
          mark === "is-right"
            ? " (the answer)"
            : mark === "is-wrong"
              ? " (your choice)"
              : "";
        const body = `<b>${esc(choice.word)}<span class="visually-hidden">${spoken}</span></b>${note}`;
        return `<li>${answered ? `<div class="tp-word-choice ${mark}">${body}</div>` : `<button type="button" class="tp-word-choice" data-tp-word="${index}">${body}</button>`}</li>`;
      })
      .join("")}</ul>`;
    return `<section class="tp-word-card" aria-labelledby="tp-word-sentence">
      <p class="tp-word-count">${state.index + 1} of ${state.round.length}</p>
      ${sentenceView(word, answered)}
      ${
        !state.shown
          ? `<p class="tp-word-prompt">Which word could complete the blank? Predict a word before viewing the choices.</p>
             <button type="button" class="btn" data-tp-word-show>I have one. Show the choices</button>`
          : `${answered ? "" : '<p class="tp-word-prompt">Which choice is closest in meaning to your word?</p>'}${options}`
      }
      ${
        answered
          ? `<div class="tp-word-result" role="status"><p><strong>${right ? "Correct." : "Incorrect."}</strong> The clue is “${esc(word.clue)}.”${right ? "" : " This word will reappear soon."}</p>
             <button type="button" class="btn" data-tp-word-next>${state.index + 1 < state.round.length ? `Next word ${arrow}` : `Review this round ${arrow}`}</button></div>`
          : ""
      }
    </section>`;
  }

  function summaryView() {
    const right = state.results.filter((result) => result.correct).length;
    const counts = wordCounts(words, store.value, store.now());
    const row = ({ word, correct }) =>
      `<li class="${correct ? "is-right" : "is-wrong"}"><b>${esc(word.id)}</b><span>${esc(word.meaning)}</span><i>${correct ? "Learned" : "To review"}</i></li>`;
    return `<section class="tp-word-card" aria-labelledby="tp-word-done"><h2 id="tp-word-done" tabindex="-1">${right} of ${state.results.length}</h2>
      <p>${right === state.results.length ? "All correct. These words will reappear in a few days to reinforce them." : "Missed words will reappear in about ten minutes, and the others in a few days."}</p>
      <ul class="tp-word-list">${state.results.map(row).join("")}</ul>
      <p class="muted">You have begun ${counts.started} of ${counts.total} words and know ${counts.known} well. A word counts as known after ${KNOWN_STREAK} correct answers in a row, spread over days.</p>
      <div class="actions"><button type="button" class="btn" data-tp-word-again>Another round ${arrow}</button>${link(`/test-practice/${test.id}?skill=rw-words-in-context`, "Try test questions", "btn secondary")}</div>
    </section>`;
  }

  const body = () => (state.index >= state.round.length ? summaryView() : questionView());

  function page() {
    return `<div class="container tp-page tp-words">
      ${breadcrumbs([
        ["Home", "/"],
        ["PSAT / SAT", "/test-prep"],
        [test.title, `/test-prep/${test.id}`],
        ["Vocabulary practice"],
      ])}
      <div class="page-intro"><p class="eyebrow">Reading and Writing</p><h1>Vocabulary practice</h1>
        <p>Read the sentence, predict a word, and then select an answer. Each sentence contains a context clue.</p></div>
      <div data-tp-word-stage>${body()}</div>
    </div>`;
  }

  function enhance() {
    const root = document.getElementById("main");
    if (!root) return () => {};
    const redraw = (focus) => {
      root.querySelector("[data-tp-word-stage]").innerHTML = body();
      root.querySelector(focus)?.focus({ preventScroll: focus !== "#tp-word-done" });
    };
    const onClick = (event) => {
      const at = (selector) => event.target.closest?.(selector);
      if (at("[data-tp-word-show]")) {
        state.shown = true;
        redraw("[data-tp-word]");
      } else if (at("[data-tp-word]")) {
        state.picked = Number(at("[data-tp-word]").dataset.tpWord);
        const correct = state.choices[state.index][state.picked].correct;
        store.record(current().id, correct, daysLeft);
        state.results.push({ word: current(), correct });
        redraw("[data-tp-word-next]");
      } else if (at("[data-tp-word-next]")) {
        state.index += 1;
        state.shown = false;
        state.picked = null;
        redraw(state.index < state.round.length ? "#tp-word-sentence" : "#tp-word-done");
      } else if (at("[data-tp-word-again]")) {
        start();
        redraw("#tp-word-sentence");
      }
    };
    root.addEventListener("click", onClick);
    return () => root.removeEventListener("click", onClick);
  }

  return { title: `Vocabulary practice · ${test.title}`, page, enhance, repaint };
}
