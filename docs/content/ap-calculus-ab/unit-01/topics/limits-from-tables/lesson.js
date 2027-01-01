import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.4", {
  summary:
    "How to estimate a limit from a table of values, and when a table can be misleading.",
  minutes: 7,
  learningGoals: ["LIM-1.C Estimate limits of functions."],
  bigIdea:
    "A table shows a limit when the outputs settle toward one number as the inputs close in on c from both sides.",
  context:
    "This is the third way to see a limit, after words and graphs. The AP Exam often gives a table for a function whose formula you never see.",
  sections: [
    section(
      "reading-tables",
      "Read inward from both ends.",
      [
        table(
          "Values of f near x = 2, where f(2) is undefined",
          ["x", "1.9", "1.99", "1.999", "2", "2.001", "2.01", "2.1"],
          [["f(x)", "2.61", "2.9601", "2.996", "undefined", "3.004", "3.0401", "3.41"]],
        ),
        "From the left, the outputs climb toward 3. From the right, they fall toward 3. So lim x→2 f(x) is about 3.",
        "The entry at x = 2 is not part of the evidence. The limit would still be 3 if the table listed f(2) = −50.",
        [
          "Say “approximately”",
          "A table lists only a few inputs, so it supports an estimate. Write lim x→2 f(x) ≈ 3 unless you also have a formula.",
        ],
      ],
      "Compare the trend from the left with the trend from the right, and ignore the entry at c.",
    ),
    section(
      "table-traps",
      "A table can mislead.",
      [
        "Inputs that are not close enough may hide the real trend. So can inputs chosen in an unlucky pattern.",
        table(
          "Values of g(x) = sin(π/x)",
          ["x", "0.1", "0.01", "0.001"],
          [["g(x)", "0", "0", "0"]],
        ),
        "The table suggests a limit of 0. But g oscillates between −1 and 1 near x = 0, and every input in the table happens to land where the sine is 0. The limit does not exist.",
        sort(
          "What does the table suggest?",
          "The inputs approach 5 from both sides. Decide what the outputs suggest about the limit.",
          ["The limit exists", "The limit does not exist"],
          [
            [
              "Left: 7.9, 7.99, 7.999. Right: 8.1, 8.01, 8.001.",
              0,
              "Both sides approach 8.",
            ],
            [
              "Left: 2.9, 2.99, 2.999. Right: 4.1, 4.01, 4.001.",
              1,
              "The sides approach 3 and 4.",
            ],
            [
              "Left: 100, 10,000, 1,000,000. Right: 100, 10,000, 1,000,000.",
              1,
              "The outputs grow without bound.",
            ],
            [
              "Left: 6.1, 6.01, 6.001. Right: 6.1, 6.01, 6.001. f(5) = 0.",
              0,
              "Both sides approach 6, and f(5) does not matter.",
            ],
          ],
        ),
      ],
      "A table gives evidence and not proof. Use inputs very close to c, from both sides.",
    ),
  ],
  terms: {
    "Numerical estimate": "A value suggested by a table of nearby inputs and outputs.",
    Converge: "To get closer and closer to a single number.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Estimating from data",
      body: "Free-response questions often give a table from an experiment. You will use the values nearest the input, exactly as you do here.",
      transferQuestion:
        "Your calculator shows f(0.001) = 0.4999999 and f(−0.001) = 0.4999999. What would you estimate for the limit at 0?",
      feedback: "About 0.5, because the outputs from both sides are very close to 1/2.",
    },
  ],
  sourceIds: ["khan", "fiveable", "albert"],
});
