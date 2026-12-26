import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.3", {
  summary:
    "An interval is a list of values that could reasonably be true. A claim is either on the list or off it.",
  minutes: 6,
  learningGoals: [
    "4.3.A Interpret a confidence interval in context for a population mean or mean difference.",
    "4.3.B Justify a claim based on a confidence interval.",
    "4.3.C Identify the relationships among sample size, width, confidence level, and margin of error.",
  ],
  bigIdea: "Values inside the interval are plausible. Values outside are not.",
  context:
    "The wording is nearly the same as in Topic 3.4. Change “proportion” to “mean,” and keep the rest.",
  sections: [
    section(
      "interpret",
      "Say what it means",
      [
        "A 95% interval for the mean sleep of all students at a school is (6.4, 7.0) hours. Write: “We are 95% confident that the interval (6.4, 7.0) contains the mean sleep, in hours, of all students at the school.”",
        [
          "People or a mean?",
          "It is wrong to say that 95% of students sleep between 6.4 and 7.0 hours. Many sleep 5, and some sleep 9. The interval is about where the average lies.",
        ],
      ],
      "Name the mean and the population.",
    ),
    section(
      "level",
      "What 95% describes",
      [
        "Think of 200 researchers who each take a random sample and make a 95% interval. About 190 of the intervals will contain μ, and about 10 will miss it. No one can tell which ones have missed.",
        "So the 95% belongs to the method. Once your interval is made, it either contains μ or it does not. Do not call it a 95% chance.",
      ],
      "The method works 95% of the time.",
    ),
    section(
      "claim",
      "Judge a claim",
      [
        sort(
          "What does the interval say?",
          "Each case gives a claim and a 95% interval. Is there convincing evidence for the claim?",
          ["Convincing evidence", "Not convincing"],
          [
            [
              "Claim: the mean is greater than 12. Interval: (12.1, 14.9).",
              0,
              "Every value is greater than 12.",
            ],
            [
              "Claim: the mean is less than 1,000. Interval: (962, 995).",
              0,
              "Every value is less than 1,000.",
            ],
            [
              "Claim: scores changed, on average. Interval for the mean difference: (−1.2, 4.6).",
              1,
              "0 is inside, so no change is plausible.",
            ],
            [
              "Claim: the mean is greater than 50. Interval: (48.7, 57.2).",
              1,
              "Some plausible values are below 50.",
            ],
          ],
        ),
        "For a mean difference, look for 0. If 0 is inside, you have not shown a change. You have also not shown that there is no change.",
      ],
      "Is the value in question inside or outside?",
    ),
    section(
      "width",
      "What makes it wide",
      [
        table(
          "Change one thing at a time",
          ["Change", "Margin of error", "Width"],
          [
            ["Higher confidence level", "larger", "wider"],
            ["Larger sample", "smaller", "narrower"],
            ["Four times the sample", "about half", "about half"],
          ],
        ),
        "The width is roughly proportional to 1/√n. An interval from 40 people that is 8 wide would be about 4 wide with 160 people.",
      ],
      "Confidence costs width. Data buy it back.",
    ),
  ],
  terms: {
    "Confidence level":
      "The percent of intervals, over many samples, that would contain the parameter.",
    "Plausible value": "A value of the parameter that the interval does not rule out.",
    Width:
      "The distance from one end of the interval to the other, which is twice the margin of error.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Fix the sentence",
      body: "“There is a 95% probability that the true mean is between 6.4 and 7.0.”",
      transferQuestion: "Why does this lose the point, and what should replace it?",
      feedback:
        "The mean of the population is a fixed number, and so are 6.4 and 7.0, so there is nothing left to chance. Write, “We are 95% confident that the interval from 6.4 to 7.0 hours contains the mean sleep of all students at the school.”",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
