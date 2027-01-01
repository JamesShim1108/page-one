import { image, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("4.8", {
  summary:
    "How to use a confidence interval to evaluate a claim about a difference in means.",
  minutes: 5,
  learningGoals: [
    "4.8.A Interpret a confidence interval in context for the difference between two population means.",
    "4.8.B Justify a claim based on the interval.",
  ],
  bigIdea:
    "If 0 is outside, there is convincing evidence of a difference. The interval also tells you how large it may be.",
  context:
    "Everything from Topic 4.3 still holds. Now the value to look for is nearly always 0.",
  sections: [
    section(
      "interpret",
      "Read the signs",
      [
        "A 95% interval for the difference in mean commute, city − suburb, is (−14, −6) minutes. City minus suburb is negative, so city commutes are shorter.",
        "Write: “We are 95% confident that the interval from −14 to −6 minutes contains the difference in mean commute (city − suburb) for all workers in the city and in the suburbs.” You may then add in plain words that the city mean is 6 to 14 minutes shorter.",
      ],
      "Negative: the second mean is larger.",
    ),
    section(
      "claim",
      "Where is zero?",
      [
        image(
          "around-zero",
          "Three intervals above a number line, with a dashed line at 0 marked no difference. A goes from 1.3 to 7.9 and is convincing: greater than 0. B goes from −2.1 to 5.4 and is not convincing: 0 is inside. C goes from −7.2 to −3.0 and is convincing: less than 0.",
          "Three intervals for a difference. Original drawing by Page One.",
          [
            "The middle of interval B is above 0. Why is that not enough?",
            "The middle is only the best single guess. The interval says that a difference of 0, or even a negative one, is also plausible.",
          ],
        ),
        [
          "Zero inside is not proof of equality",
          "An interval of (−2.1, 5.4) contains 0. It also contains 5. You have not shown that the means are equal. You have shown that you do not know.",
        ],
        "Next, ask about size. An interval of (0.4, 1.1) pounds leaves 0 out, so there is a difference. It is also at most about a pound. Both facts belong in an honest answer.",
      ],
      "Outside: a difference. Inside: not enough evidence.",
    ),
    section(
      "cause",
      "What may you say about cause?",
      [
        sort(
          "What does the design allow?",
          "Each study finds an interval that leaves out 0. What claim does it support?",
          ["A cause", "Only a difference"],
          [
            [
              "Volunteers are assigned at random to two diets.",
              0,
              "Random assignment balances other differences.",
            ],
            [
              "A random sample of coffee drinkers is compared with one of tea drinkers.",
              1,
              "The people chose for themselves.",
            ],
            [
              "Plots of land are assigned at random to two fertilizers.",
              0,
              "This is an experiment.",
            ],
            [
              "Students who chose to take music are compared with those who did not.",
              1,
              "They may differ in many other ways.",
            ],
          ],
        ),
      ],
      "Random assignment: cause. Random sampling: the whole population.",
    ),
  ],
  terms: {
    "No difference":
      "The case in which μ₁ − μ₂ = 0, which is the value to look for in the interval.",
    "Practical importance":
      "Whether a difference is large enough to matter in real life.",
    "Random assignment":
      "The use of chance to decide which treatment each subject receives.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Flip the order",
      body: "One student finds the interval for girls − boys, (3, 9). Another finds it for boys − girls from the same data.",
      transferQuestion:
        "What interval does the second student get, and do the two students disagree?",
      feedback:
        "(−9, −3). They do not disagree. Both say that the mean for girls is 3 to 9 higher. This is why the order of subtraction has to be written down.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
