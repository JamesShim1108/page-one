// Unit metadata and unit-level question selections. The number, title, and
// period match the CED (see ../ced.js); the build checks them. Topic order comes
// from each lesson's order field.
import { practiceSet, practiceTest } from "../kit.js";

const mixed = (code, ids) => ({
  topicId: `apush-${code.replace(".", "-")}`,
  questionIds: ids.map((id) => `apush-${code.replace(".", "-")}-${id}`),
});

export const unit = {
  schemaVersion: 1,
  id: "apush-8",
  courseId: "apush",
  number: 8,
  title: "Period 8",
  period: "1945–1980",
  status: "ready",
  description:
    "Examine the Cold War, suburbanization, the civil rights movement, and Vietnam, and explain why public confidence in government declined.",
  quizzes: [
    {
      id: "apush-8-practice",
      courseId: "apush",
      unitId: "apush-8",
      title: "Unit 8 practice",
      quizType: "unit",
      selections: [
        mixed("8.2", ["q01", "q06"]),
        mixed("8.6", ["q03", "q05"]),
        mixed("8.10", ["q04", "q07"]),
        mixed("8.4", ["q03", "q05"]),
        mixed("8.8", ["q02", "q04"]),
        mixed("8.9", ["q03", "q05"]),
        mixed("8.3", ["q03", "q05"]),
        mixed("8.7", ["q01", "q03"]),
        mixed("8.11", ["q03", "q06"]),
        mixed("8.13", ["q02", "q04"]),
        mixed("8.14", ["q02", "q06"]),
        mixed("8.5", ["q02", "q06"]),
        mixed("8.12", ["q03", "q07"]),
        mixed("8.1", ["q04", "q05"]),
        mixed("8.15", ["q02", "q04"]),
      ],
    },
    // The Practice Test mirrors the AP multiple-choice section: one selection
    // per stimulus set, in exam order.
    practiceTest(8, [
      practiceSet("8.2", ["t01", "t02", "t03"]),
      practiceSet("8.4", ["t01", "t02", "t03"]),
      practiceSet("8.6", ["t01", "t02", "t03"]),
      practiceSet("8.7", ["t01", "t02", "t03"]),
      practiceSet("8.9", ["t01", "t02", "t03"]),
      practiceSet("8.10", ["t01", "t02", "t03"]),
      practiceSet("8.13", ["t01", "t02", "t03"]),
      practiceSet("8.14", ["t01", "t02", "t03"]),
    ]),
  ],
};
