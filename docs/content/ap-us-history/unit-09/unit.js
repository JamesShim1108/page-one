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
  id: "apush-9",
  courseId: "apush",
  number: 9,
  title: "Period 9",
  period: "1980–present",
  status: "ready",
  description:
    "Examine the conservative movement, the end of the Cold War, the digital revolution, and the nation’s changing global role after September 11.",
  quizzes: [
    {
      id: "apush-9-practice",
      courseId: "apush",
      unitId: "apush-9",
      title: "Unit 9 practice",
      quizType: "unit",
      selections: [
        mixed("9.2", ["q01", "q03", "q05"]),
        mixed("9.3", ["q02", "q03", "q05"]),
        mixed("9.4", ["q03", "q04"]),
        mixed("9.5", ["q01", "q04", "q07"]),
        mixed("9.6", ["q02", "q03", "q05"]),
        mixed("9.1", ["q03", "q04"]),
        mixed("9.7", ["q02", "q05"]),
      ],
    },
    // The Practice Test mirrors the AP multiple-choice section: one selection
    // per stimulus set, in exam order.
    practiceTest(9, [
      practiceSet("9.2", ["t01", "t02", "t03"]),
      practiceSet("9.3", ["t01", "t02", "t03"]),
      practiceSet("9.5", ["t01", "t02", "t03"]),
      practiceSet("9.6", ["t01", "t02", "t03"]),
    ]),
  ],
};
