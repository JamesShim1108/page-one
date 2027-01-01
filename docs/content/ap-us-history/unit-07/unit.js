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
  id: "apush-7",
  courseId: "apush",
  number: 7,
  title: "Period 7",
  period: "1890–1945",
  status: "ready",
  description:
    "Examine imperialism, Progressive reform, two world wars, the culture of the 1920s, and the Great Depression as the nation became a world power.",
  quizzes: [
    {
      id: "apush-7-practice",
      courseId: "apush",
      unitId: "apush-7",
      title: "Unit 7 practice",
      quizType: "unit",
      selections: [
        mixed("7.4", ["q01", "q04"]),
        mixed("7.2", ["q01", "q06"]),
        mixed("7.10", ["q01", "q05"]),
        mixed("7.6", ["q02", "q05"]),
        mixed("7.9", ["q01", "q03"]),
        mixed("7.5", ["q02", "q06"]),
        mixed("7.12", ["q03", "q06"]),
        mixed("7.8", ["q04", "q06"]),
        mixed("7.3", ["q03", "q07"]),
        mixed("7.13", ["q04", "q08"]),
        mixed("7.7", ["q02", "q04"]),
        mixed("7.11", ["q01", "q05"]),
        mixed("7.14", ["q01", "q03"]),
        mixed("7.1", ["q04", "q06"]),
        mixed("7.15", ["q02", "q04"]),
      ],
    },
    // The Practice Test mirrors the AP multiple-choice section: one selection
    // per stimulus set, in exam order.
    practiceTest(7, [
      practiceSet("7.2", ["t01", "t02", "t03"]),
      practiceSet("7.4", ["t01", "t02", "t03"]),
      practiceSet("7.5", ["t01", "t02", "t03"]),
      practiceSet("7.6", ["t01", "t02", "t03"]),
      practiceSet("7.9", ["t01", "t02", "t03"]),
      practiceSet("7.10", ["t01", "t02", "t03"]),
      practiceSet("7.11", ["t01", "t02", "t03"]),
      practiceSet("7.12", ["t01", "t02", "t03"]),
    ]),
  ],
};
