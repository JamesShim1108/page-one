// Rules for the book that gets shorter. A section's state is worked out from its
// answers alone, so the same answers always give the same book. No DOM here.

export const BOOK_RECORD_KIND = "book-answers";
export const WORDS_PER_PAGE = 300;

// Right answers that fold a section to its takeaway, and that remove its last line.
export const FOLD_AT = 2;
export const CLEAR_AT = 4;

// Days to wait after each right answer before the next one can count. Two right answers
// on the same day never fold a section, and a folded section comes back after a week and
// again after three weeks.
const WAIT_DAYS = [0, 1, 7, 21];

export const sectionKey = (topicId, sectionId) => `${topicId}/${sectionId}`;

// "1.2, Dar al-Islam". The domains of the PSAT and SAT have no codes, and some titles
// already start with theirs.
export const named = (code, title, join = ", ") =>
  !code || title.startsWith(code) ? title : `${code}${join}${title}`;

const valid = (answer) =>
  typeof answer?.questionId === "string" &&
  typeof answer.section === "string" &&
  typeof answer.correct === "boolean" &&
  Number.isFinite(answer.at) &&
  ["string", "undefined"].includes(typeof answer.picked) &&
  ["string", "undefined"].includes(typeof answer.note);

// What a student chose, in quotation marks. Some choices on the SAT end with the comma or the
// colon that they test, and a period after it would change them.
export const quoted = (text) =>
  /[,;:?!]$/.test(text) ? `“${text}”` : `“${text.replace(/\.$/, "")}.”`;

// Joins lists of answers and drops repeats. Lines that this version cannot read are left
// out.
export function joinAnswers(...lists) {
  const joined = new Map();
  for (const answer of lists.flat().filter(valid))
    joined.set(`${answer.questionId}|${answer.at}`, answer);
  return [...joined.values()].sort((a, b) => a.at - b.at);
}

// Local midnight, some days after a moment. Counting calendar days instead of hours lets
// a student who studied late in the evening go on the next afternoon.
export function dayStart(at, days = 0) {
  const date = new Date(at);
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return date.getTime();
}

// Answers in the order in which they were given. In a test that is graded all at once,
// every answer has the same time; the misses go last, so that they count.
export function inOrder(answers) {
  return answers.toSorted((a, b) => a.at - b.at || Number(b.correct) - Number(a.correct));
}

// One section after its answers, oldest first. A miss opens the page again and starts the
// count over. A right answer that comes before the next check is due changes nothing.
export function sectionState(answers = []) {
  const state = { right: 0, due: 0, misses: 0, lastMissed: 0, lastAnswered: 0 };
  for (const { correct, at } of answers) {
    state.lastAnswered = at;
    if (!correct) {
      state.right = 0;
      state.due = 0;
      state.misses += 1;
      state.lastMissed = at;
    } else if (state.right < CLEAR_AT && at >= state.due) {
      state.right += 1;
      state.due = state.right < CLEAR_AT ? dayStart(at, WAIT_DAYS[state.right]) : 0;
    }
  }
  return {
    ...state,
    folded: state.right >= FOLD_AT,
    cleared: state.right >= CLEAR_AT,
  };
}

const wordsLeft = (section) =>
  section.cleared ? 0 : section.folded ? section.foldedWords : section.words;

export const pagesFor = (words) =>
  words ? Math.max(1, Math.round(words / WORDS_PER_PAGE)) : 0;

function totals(sections) {
  const count = (test) => sections.filter(test).length;
  return {
    pages: pagesFor(sections.reduce((sum, section) => sum + wordsLeft(section), 0)),
    open: count((section) => !section.folded),
    folded: count((section) => section.folded && !section.cleared),
    cleared: count((section) => section.cleared),
  };
}

// The first page that still has to be read, going on from where the student last was.
function nextToRead(sections) {
  const last = sections.reduce(
    (best, section, index) =>
      section.lastAnswered > (sections[best]?.lastAnswered || 0) ? index : best,
    -1,
  );
  const from = Math.max(0, last);
  return (
    [...sections.slice(from), ...sections.slice(0, from)].find(
      (section) => section.right === 0,
    ) || null
  );
}

export function bookState(book, answers, now) {
  const bySection = new Map();
  for (const answer of inOrder(answers)) {
    if (!bySection.has(answer.section)) bySection.set(answer.section, []);
    bySection.get(answer.section).push(answer);
  }
  const units = book.units.map((unit) => {
    const topics = unit.topics.map((topic) => {
      const sections = topic.sections.map((section) => {
        const key = sectionKey(topic.id, section.id);
        const given = bySection.get(key) || [];
        return {
          ...section,
          key,
          topicId: topic.id,
          topicCode: topic.code,
          topicTitle: topic.title,
          unitNumber: unit.number,
          answers: given,
          ...sectionState(given),
        };
      });
      return { ...topic, sections, ...totals(sections) };
    });
    return { ...unit, topics, ...totals(topics.flatMap((topic) => topic.sections)) };
  });
  const sections = units
    .flatMap((unit) => unit.topics)
    .flatMap((topic) => topic.sections);
  const waiting = sections.filter((section) => section.right > 0 && !section.cleared);
  const due = waiting.filter((section) => section.due <= now);
  const later = waiting.filter((section) => section.due > now);
  const all = totals(sections);
  return {
    units,
    sections,
    ...all,
    startPages: pagesFor(book.words),
    started: sections.some((section) => section.answers.length > 0),
    due: due.toSorted((a, b) => a.due - b.due),
    nextDue: later.length ? Math.min(...later.map((section) => section.due)) : 0,
    next: nextToRead(sections),
    // Nothing is left to prove for the first time, and what remains fits on one page.
    finished: all.open === 0 && all.pages <= 1,
  };
}

// The question that this student has not seen for the longest time. Easier questions come
// first while there are unseen ones, because the build lists them in that order.
export function chooseQuestion(section) {
  const seen = new Map(section.answers.map((answer) => [answer.questionId, answer.at]));
  return section.questionIds.toSorted(
    (a, b) => (seen.get(a) || 0) - (seen.get(b) || 0),
  )[0];
}

// The version of a typed question to ask: one that the student has not seen, or the one
// seen longest ago.
export function chooseVariant(section, questionId, count) {
  const seen = section.answers.filter((answer) => answer.questionId === questionId);
  const recent = new Set(seen.slice(1 - count).map((answer) => answer.variant));
  const turns = Array.from(
    { length: count },
    (_, index) => (seen.length + index) % count,
  );
  return turns.find((variant) => !recent.has(variant)) ?? turns[0];
}

// Choices change places each time a question comes back, so that a student cannot answer
// from the position of the right choice.
export function choiceOrder(questionId, count, turn) {
  let seed = 2166136261;
  for (const character of `${questionId}:${turn}`)
    seed = Math.imul(seed ^ character.charCodeAt(0), 16777619) >>> 0;
  const order = Array.from({ length: count }, (_, index) => index);
  for (let index = count - 1; index > 0; index -= 1) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const other = Math.floor((seed / 4294967296) * (index + 1));
    [order[index], order[other]] = [order[other], order[index]];
  }
  return order;
}

// Margin notes: the latest miss on each question, newest first.
export function marginNotes(section, limit = 3) {
  const latest = new Map();
  for (const answer of section.answers)
    if (!answer.correct && answer.note) latest.set(answer.questionId, answer);
  return [...latest.values()].toSorted((a, b) => b.at - a.at).slice(0, limit);
}

// The order in which sections go on the one-page sheet: the ones missed most, then the
// ones never proved, taken in turn from each unit, and then the folded ones.
export function sheetOrder(state) {
  const place = new Map(
    state.units.flatMap((unit) =>
      unit.topics
        .flatMap((topic) => topic.sections)
        .map((section, index) => [section.key, index]),
    ),
  );
  const left = state.sections.filter((section) => !section.cleared);
  const pool = left.length
    ? left
    : state.sections.filter((section) => section.misses > 0);
  return pool.toSorted(
    (a, b) =>
      b.misses - a.misses ||
      b.lastMissed - a.lastMissed ||
      Number(a.folded) - Number(b.folded) ||
      place.get(a.key) - place.get(b.key) ||
      a.unitNumber - b.unitNumber,
  );
}
