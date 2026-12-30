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
  id: "apush-6",
  courseId: "apush",
  number: 6,
  title: "Period 6",
  period: "1865–1898",
  status: "ready",
  description:
    "Examine railroads, trusts, urbanization, labor conflict, and Populism to evaluate how industrialization transformed the country and who bore its costs.",
  quizzes: [
    {
      id: "apush-6-practice",
      courseId: "apush",
      unitId: "apush-6",
      title: "Unit 6 practice",
      quizType: "unit",
      selections: [
        mixed("6.6", ["q01", "q05"]),
        mixed("6.2", ["q02", "q05"]),
        mixed("6.7", ["q02", "q08"]),
        mixed("6.4", ["q02", "q06"]),
        mixed("6.9", ["q01", "q07"]),
        mixed("6.12", ["q04", "q06"]),
        mixed("6.3", ["q02", "q07"]),
        mixed("6.13", ["q01", "q04"]),
        mixed("6.5", ["q03", "q04"]),
        mixed("6.8", ["q04", "q05"]),
        mixed("6.11", ["q03", "q08"]),
        mixed("6.10", ["q01", "q07"]),
        mixed("6.1", ["q04", "q06"]),
        mixed("6.14", ["q02", "q06"]),
      ],
    },
    // The Practice Test mirrors the AP multiple-choice section: one selection
    // per stimulus set, in exam order.
    practiceTest(6, [
      practiceSet("6.2", ["t01", "t02", "t03"]),
      practiceSet("6.3", ["t01", "t02", "t03"]),
      practiceSet("6.4", ["t01", "t02", "t03"]),
      practiceSet("6.6", ["t01", "t02", "t03"]),
      practiceSet("6.8", ["t01", "t02", "t03"]),
      practiceSet("6.9", ["t01", "t02", "t03"]),
      practiceSet("6.12", ["t01", "t02", "t03"]),
      practiceSet("6.13", ["t01", "t02", "t03"]),
    ]),
  ],
};
