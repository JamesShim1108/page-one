import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.11", {
  summary:
    "How to use a confidence interval to evaluate a claim about a difference in proportions.",
  minutes: 5,
  learningGoals: [
    "3.11.A Interpret a confidence interval for a difference between population proportions.",
    "3.11.B Justify a claim based on the interval.",
  ],
  bigIdea:
    "Zero means “no difference.” If zero is not in the interval, the data say that there is one.",
  context:
    "You built the interval in Topic 3.10: (0.076, 0.324) for missed appointments, without a text minus with a text.",
  sections: [
    section(
      "say-it",
      "Say what it means.",
      [
        "“We are 95% confident that the interval (0.076, 0.324) contains the difference in the proportions of patients like these who would miss an appointment without a text and with a text.”",
        table(
          "What the signs tell you, for p₁ − p₂",
          ["The interval is", "Then", "Example"],
          [
            ["All positive", "There is evidence that p₁ is greater", "(0.076, 0.324)"],
            ["All negative", "There is evidence that p₂ is greater", "(−0.21, −0.05)"],
            [
              "On both sides of 0",
              "There is not convincing evidence of a difference",
              "(−0.04, 0.09)",
            ],
          ],
        ),
        [
          "Turn it into plain words",
          "“Between 7.6 and 32.4 percentage points more patients miss their appointment when they get no text.” Say which group is higher.",
        ],
      ],
      "Name both groups, and say which one is higher.",
    ),
    section(
      "zero",
      "Zero, and other claims.",
      [
        sort(
          "What does the interval show?",
          "Each is a 95% interval for p₁ − p₂.",
          [
            "Evidence that p₁ is greater",
            "Evidence that p₂ is greater",
            "No convincing evidence",
          ],
          [
            ["(0.02, 0.11)", 0, "Every value is positive."],
            ["(−0.15, −0.03)", 1, "Every value is negative."],
            ["(−0.01, 0.20)", 2, "Zero is inside, though only just."],
            ["(−0.08, 0.07)", 2, "Zero is near the middle."],
          ],
        ),
        "You can test other claims in the same way. A company that sells reminder software says, “Our texts cut missed appointments by 10 percentage points.” Since 0.10 is in the interval (0.076, 0.324), the claim is plausible. If the company said 40 points, the data would be evidence against it.",
      ],
      "Find the claimed difference. Is it in the interval?",
    ),
    section(
      "not-proof",
      "Zero inside is not proof of no difference.",
      [
        "An interval of (−0.01, 0.20) includes zero. It also includes 0.15, which would be a large difference. The right words are “not convincing evidence of a difference,” and not “there is no difference.”",
        "A larger sample gives a narrower interval, which might settle the question.",
      ],
      "“No evidence of a difference” is not “evidence of no difference.”",
    ),
  ],
  terms: {
    "Percentage point":
      "The unit for a difference between two percents. From 20% to 40% is 20 percentage points.",
    "Contains zero":
      "Said of an interval for a difference that includes no difference as a plausible value.",
    "Plausible difference": "Any value inside the interval for p₁ − p₂.",
  },
  connections: [
    {
      type: "Words matter",
      title: "Percent or percentage points?",
      body: "Missed appointments fell from 40% to 20%.",
      transferQuestion:
        "Which is right: “They fell by 20 percent,” “by 20 percentage points,” or “by 50 percent”?",
      feedback:
        "The second and the third. The difference 40 − 20 is 20 percentage points. The decrease as a part of the start is 20/40, or 50 percent. A confidence interval for p₁ − p₂ is always about percentage points.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
