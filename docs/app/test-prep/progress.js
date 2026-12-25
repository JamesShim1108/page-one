// What a student has practiced, kept in this browser only. The rules are plain
// functions over one plain object, so tests run without a browser; the store at
// the bottom is the only part that touches localStorage.
//
// Why it works this way (see handbook/test-prep.md for sources):
//   - Retrieval: progress comes only from answering, never from reading.
//   - Spacing: each correct answer pushes the next review further away; a miss
//     brings it back soon.
//   - Honest confidence: a correct guess does not count as knowing it.

export const PROGRESS_KEY = "page-one:test-prep:progress";
export const PROGRESS_VERSION = 1;
export const DAY = 24 * 60 * 60 * 1000;

// Days until the next review after 1, 2, 3... correct answers in a row.
export const REVIEW_DAYS = Object.freeze([1, 3, 7, 16, 35]);
const MISS_DELAY = 10 * 60 * 1000;
const RECENT_LIMIT = 12;
const DAYS_KEPT = 120;

export const MISS_REASONS = Object.freeze([
  { id: "concept", label: "Didn’t know how", advice: "Open the skill guide first." },
  { id: "misread", label: "Misread it", advice: "Underline what the question asks for." },
  {
    id: "slip",
    label: "Careless slip",
    advice: "Do a ten-second check before moving on.",
  },
  {
    id: "trap",
    label: "Fell for a trap",
    advice: "Name the trap before you choose next time.",
  },
]);

export const LEVELS = Object.freeze({
  new: { rank: 0, label: "Not started" },
  building: { rank: 1, label: "Building" },
  close: { rank: 2, label: "Getting there" },
  strong: { rank: 3, label: "Strong" },
});

export const emptyProgress = () => ({
  version: PROGRESS_VERSION,
  items: {},
  skills: {},
  days: {},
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

const DIFFICULTY_WEIGHT = { easy: 0.8, medium: 1, hard: 1.25 };

// Records one checked answer. Generated questions count toward their skill but
// are not scheduled, because that exact question never comes back.
export function recordAnswer(progress, item, { correct, guessed = false, now }) {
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
  return {
    ...progress,
    items,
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

export function setMissReason(progress, itemId, why) {
  const record = progress.items[itemId];
  if (!record || !MISS_REASONS.some((reason) => reason.id === why)) return progress;
  return { ...progress, items: { ...progress.items, [itemId]: { ...record, why } } };
}

// 0 to 1, weighting harder questions and recent answers more. Null until tried.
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
    count: Object.values(progress.items).filter((record) => record.why === reason.id)
      .length,
  })).filter((reason) => reason.count);
}

function browserStorage() {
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
  let value = emptyProgress();
  let saved = true;
  try {
    value = readProgress(JSON.parse(storage?.getItem(PROGRESS_KEY) || "null"));
  } catch {
    value = emptyProgress();
  }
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
    record: (item, result) =>
      save(recordAnswer(value, item, { ...result, now: result.now ?? now() })),
    explainMiss: (itemId, why) => save(setMissReason(value, itemId, why)),
    setTestDate: (testDate) => save(readProgress({ ...value, testDate })),
    clear: () => save(emptyProgress()),
  };
}
