// Which questions a student keeps missing, and which sections they come from. AP
// courses and the PSAT/SAT tests both turn their saved answers into the same small
// record, so one set of rules picks the practice test and ranks the sections.
//
// record: { id, topicId, sectionId, answers, misses, streak, lastMissed }

export const WEAK_TEST_SIZE = 20;
// A question leaves the list after this many correct answers in a row.
export const RIGHT_TO_LEAVE = 2;

export const isWeak = (record) => record.misses > 0 && record.streak < RIGHT_TO_LEAVE;

// The most-missed question first. Between equals, the one missed more of the time,
// and then the one missed most recently.
export function weakRecords(records = []) {
  return records
    .filter(isWeak)
    .sort(
      (left, right) =>
        right.misses - left.misses ||
        right.misses / right.answers - left.misses / left.answers ||
        right.lastMissed - left.lastMissed ||
        left.id.localeCompare(right.id),
    );
}

export const weakTestIds = (records, size = WEAK_TEST_SIZE) =>
  weakRecords(records)
    .slice(0, size)
    .map((record) => record.id);

// One miss in one answer says less than eight in ten, so a small sample ranks lower.
const need = (row) => row.misses / (row.answers + 1);

export const sectionKey = (topicId, sectionId) => `${topicId}/${sectionId}`;

// Splits sections into the ones to work on, worst first, the ones going well, and the
// ones with no answers yet. The last two keep the order of the lesson.
export function rankSections(sections, records) {
  const rows = new Map(
    sections.map((section) => [
      sectionKey(section.topicId, section.id),
      { ...section, answers: 0, misses: 0, weak: 0 },
    ]),
  );
  for (const record of records) {
    const row = rows.get(sectionKey(record.topicId, record.sectionId));
    if (!row) continue;
    row.answers += record.answers;
    row.misses += record.misses;
    row.weak += isWeak(record) ? 1 : 0;
  }
  const all = [...rows.values()];
  return {
    work: all
      .filter((row) => row.weak)
      .sort((left, right) => need(right) - need(left) || right.weak - left.weak),
    well: all.filter((row) => row.answers && !row.weak),
    untried: all.filter((row) => !row.answers),
  };
}

export function weakCounts(records) {
  const counts = {};
  for (const record of records)
    if (isWeak(record)) counts[record.topicId] = (counts[record.topicId] || 0) + 1;
  return counts;
}
