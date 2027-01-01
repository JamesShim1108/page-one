// What a student has practiced, kept in this browser only. The rules are plain
// functions over one plain object, so tests run without a browser; the store at
// the bottom is the only part that touches localStorage. It also keeps every answer
// for the books that get shorter (see answer-list.js).
//
// Why it works this way (see handbook/test-prep.md for sources):
//   - Retrieval: progress comes only from answering, never from reading.
//   - Spacing: each correct answer pushes the next review further away; a miss
//     brings it back soon.
//   - Honest confidence: a correct guess does not count as knowing it.

import { createAnswerList, itemAnswer } from "./answer-list.js";

export const PROGRESS_KEY = "page-one:test-prep:progress";
export const PROGRESS_VERSION = 1;
export const DAY = 24 * 60 * 60 * 1000;

// Days until the next review after 1, 2, 3... correct answers in a row.
export const REVIEW_DAYS = Object.freeze([1, 3, 7, 16, 35]);
const MISS_DELAY = 10 * 60 * 1000;
const RECENT_LIMIT = 12;
const DAYS_KEPT = 120;
const PACE_KEPT = 40;
// A longer gap means that the student stepped away, so it is not a pace.
export const PACE_LIMIT = 300;
const PACE_LEAST = 3; // Faster than anyone reads: a slip or a test tap

export const MISS_REASONS = Object.freeze([
  {
    id: "concept",
    label: "Did not know the method",
    advice: "Open the skill guide first.",
    plan: "Read the skill guide before you practice, and then try two questions from it.",
  },
  {
    id: "misread",
    label: "Misread the question",
    advice: "Underline what the question asks for.",
    plan: "Before reading the choices, restate the question in your own words.",
  },
  {
    id: "slip",
    label: "Careless error",
    advice: "Spend ten seconds checking your answer before continuing.",
    plan: "Reserve ten seconds at the end of each question to check your answer against it.",
  },
  {
    id: "trap",
    label: "Chose a distractor",
    advice: "Identify the common error before you choose next time.",
    plan: "Before you choose, identify the most plausible incorrect answer and explain why it is wrong.",
  },
]);

export const LEVELS = Object.freeze({
  new: { rank: 0, label: "Not started" },
  building: { rank: 1, label: "Building" },
  close: { rank: 2, label: "In progress" },
  strong: { rank: 3, label: "Strong" },
});

export const emptyProgress = () => ({
  version: PROGRESS_VERSION,
  items: {},
  skills: {},
  days: {},
  whys: {}, // How often each reason for a miss was chosen
  pace: {}, // Seconds spent on recent questions, by section
  testDate: "",
});

const isObject = (value) =>
  Boolean(value) && typeof value === "object" && !Array.isArray(value);

// Anything unreadable becomes an empty record instead of breaking the page.
export function readProgress(value) {
  if (!isObject(value) || value.version !== PROGRESS_VERSION) return emptyProgress();
  return {
    version: PROGRESS_VERSION,
    items: isObject(value.items) ? value.items : {},
    skills: isObject(value.skills) ? value.skills : {},
    days: isObject(value.days) ? value.days : {},
    whys: isObject(value.whys) ? value.whys : {},
    pace: isObject(value.pace) ? value.pace : {},
    testDate: /^\d{4}-\d{2}-\d{2}$/.test(value.testDate) ? value.testDate : "",
  };
}

export function dayKey(time) {
  const date = new Date(time);
  const pad = (number) => String(number).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function daysUntilTest(progress, now) {
  if (!progress.testDate) return null;
  const target = new Date(`${progress.testDate}T00:00:00`).getTime();
  const today = new Date(`${dayKey(now)}T00:00:00`).getTime();
  const days = Math.round((target - today) / DAY);
  return Number.isFinite(days) && days >= 0 ? days : null;
}

// Longer gaps suit a far-off test and shorter ones a near test, so no review is
// ever scheduled past a fifth of the time left.
export function reviewDelay(streak, daysLeft = null) {
  const days = REVIEW_DAYS[Math.min(Math.max(streak, 1), REVIEW_DAYS.length) - 1];
  const cap = daysLeft === null ? Infinity : Math.max(1, Math.round(daysLeft / 5));
  return Math.min(days, cap) * DAY;
}

// Records saved before misses were counted only say whether the last answer was wrong.
export const missCount = (record) =>
  Number.isInteger(record?.misses) ? record.misses : record?.correct === false ? 1 : 0;

const DIFFICULTY_WEIGHT = { easy: 0.8, medium: 1, hard: 1.25 };

// Records one checked answer. Generated questions count toward their skill but
// are not scheduled, because that exact question never comes back.
export function recordAnswer(
  progress,
  item,
  { correct, guessed = false, seconds = null, sectionId = item.sectionId, now },
) {
  const previous = progress.items[item.id];
  const streak = correct && !guessed ? (previous?.streak || 0) + 1 : 0;
  const delay = correct
    ? reviewDelay(streak || 1, daysUntilTest(progress, now))
    : MISS_DELAY;
  const items = item.generated
    ? progress.items
    : {
        ...progress.items,
        [item.id]: {
          skill: item.skillId,
          tries: (previous?.tries || 0) + 1,
          misses: missCount(previous) + (correct ? 0 : 1),
          streak,
          correct,
          last: now,
          due: now + delay,
          ...(!correct && previous?.why ? { why: previous.why } : {}),
        },
      };
  const skill = progress.skills[item.skillId] || { tries: 0, right: 0, recent: [] };
  const today = dayKey(now);
  const days = { ...progress.days, [today]: (progress.days[today] || 0) + 1 };
  const kept = Object.keys(days).sort().slice(-DAYS_KEPT);
  const timed = sectionId && seconds >= PACE_LEAST && seconds <= PACE_LIMIT;
  const pace = timed
    ? {
        ...progress.pace,
        [sectionId]: [...(progress.pace?.[sectionId] || []), Math.round(seconds)].slice(
          -PACE_KEPT,
        ),
      }
    : progress.pace;
  return {
    ...progress,
    items,
    pace,
    skills: {
      ...progress.skills,
      [item.skillId]: {
        tries: skill.tries + 1,
        right: skill.right + (correct ? 1 : 0),
        last: now,
        recent: [
          ...skill.recent,
          [correct ? (guessed ? 0.5 : 1) : 0, DIFFICULTY_WEIGHT[item.difficulty] || 1],
        ].slice(-RECENT_LIMIT),
      },
    },
    days: Object.fromEntries(kept.map((key) => [key, days[key]])),
  };
}

// One reason per miss: choosing again before the next try replaces the first choice.
export function setMissReason(progress, itemId, why) {
  const record = progress.items[itemId];
  if (!record || !MISS_REASONS.some((reason) => reason.id === why)) return progress;
  const whys = { ...progress.whys };
  if (record.explained) whys[record.why] = Math.max(0, (whys[record.why] || 0) - 1);
  whys[why] = (whys[why] || 0) + 1;
  return {
    ...progress,
    whys,
    items: { ...progress.items, [itemId]: { ...record, why, explained: true } },
  };
}

// The middle value, so that one long question does not distort the pace.
export function usualPace(progress, sectionId) {
  const times = [...(progress.pace?.[sectionId] || [])].sort((a, b) => a - b);
  if (times.length < 5) return null;
  const middle = Math.floor(times.length / 2);
  return times.length % 2
    ? times[middle]
    : Math.round((times[middle - 1] + times[middle]) / 2);
}

export function skillScore(progress, skillId) {
  const recent = progress.skills[skillId]?.recent;
  if (!recent?.length) return null;
  let total = 0;
  let weight = 0;
  recent.forEach(([value, difficulty], index) => {
    const share = difficulty * (0.6 + (0.4 * (index + 1)) / recent.length);
    total += value * share;
    weight += share;
  });
  return total / weight;
}

// A few lucky answers are not mastery, so "Strong" needs at least six.
export function skillLevel(progress, skillId) {
  const score = skillScore(progress, skillId);
  if (score === null) return "new";
  const tries = progress.skills[skillId].recent.length;
  if (score >= 0.85 && tries >= 6) return "strong";
  if (score >= 0.6 && tries >= 3) return "close";
  return "building";
}

export const missedIds = (progress) =>
  Object.keys(progress.items)
    .filter((id) => progress.items[id].correct === false)
    .sort((left, right) => progress.items[right].last - progress.items[left].last);

export const dueIds = (progress, now) =>
  Object.keys(progress.items)
    .filter((id) => progress.items[id].due <= now)
    .sort((left, right) => progress.items[left].due - progress.items[right].due);

// The last seven days, oldest first, for the small activity row.
export function week(progress, now) {
  return Array.from({ length: 7 }, (_, index) => {
    const time = now - (6 - index) * DAY;
    return { key: dayKey(time), time, count: progress.days[dayKey(time)] || 0 };
  });
}

export function missReasonCounts(progress) {
  return MISS_REASONS.map((reason) => ({
    ...reason,
    count: progress.whys?.[reason.id] || 0,
  }))
    .filter((reason) => reason.count)
    .sort((left, right) => right.count - left.count);
}

export function browserStorage() {
  try {
    return globalThis.localStorage || null;
  } catch {
    return null; // Private windows can refuse storage; practice still works.
  }
}

export function createProgressStore({
  storage = browserStorage(),
  now = () => Date.now(),
} = {}) {
  const load = () => {
    try {
      return readProgress(JSON.parse(storage?.getItem(PROGRESS_KEY) || "null"));
    } catch {
      return emptyProgress();
    }
  };
  let value = load();
  let saved = true;
  const list = createAnswerList({ storage });
  function save(next) {
    value = next;
    try {
      if (!storage) throw new Error("no storage");
      storage.setItem(PROGRESS_KEY, JSON.stringify(value));
      saved = true;
    } catch {
      saved = false;
    }
    return value;
  }
  return {
    get value() {
      return value;
    },
    get saved() {
      return saved;
    },
    now,
    // For the books: every answer, and whether the last one reached this browser.
    get answers() {
      return list.read(value.items);
    },
    get answersSaved() {
      return saved && list.saved;
    },
    addAnswer: (line) => list.add(line, value.items),
    reload: () => (value = load()),
    // `response` is what the student answered. A generated question never comes back, and a
    // correct guess proves nothing, so neither one goes in the list.
    record(item, result) {
      const at = result.now ?? now();
      const { correct, guessed, response } = result;
      if (!item.generated && !(correct && guessed))
        list.add(itemAnswer(item, { correct, response, at }), value.items);
      return save(recordAnswer(value, item, { ...result, now: at }));
    },
    explainMiss: (itemId, why) => save(setMissReason(value, itemId, why)),
    setTestDate: (testDate) => save(readProgress({ ...value, testDate })),
    clear: () => save(emptyProgress()),
  };
}
