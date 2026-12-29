import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.4", {
  summary:
    "What “95% confident” means, what it does not mean, and how to use an interval to judge a claim.",
  minutes: 7,
  learningGoals: [
    "3.4.A Interpret a confidence interval in context for a population proportion.",
    "3.4.B Justify a claim based on a confidence interval.",
    "3.4.C Identify the relationships among sample size, width, confidence level, and margin of error.",
  ],
  bigIdea:
    "The 95% belongs to the method. It is not a probability about the interval in your hand.",
  context:
    "Two sentences in this lesson are worth learning by heart. The exam asks for them again and again.",
  sections: [
    section(
      "two-sentences",
      "Two sentences.",
      [
        table(
          "Interpret the interval, or interpret the level",
          ["The question asks you to", "Write"],
          [
            [
              "Interpret the interval",
              "We are 95% confident that the interval (0.522, 0.678) contains the proportion of all students at the university who cook at least once a week.",
            ],
            [
              "Interpret the confidence level",
              "If we took many random samples of this size and made an interval from each one, about 95% of the intervals would contain the true proportion.",
            ],
          ],
        ),
        image(
          "confidence-level",
          "Twenty horizontal intervals, one for each of 20 random samples. A vertical line marks the true proportion. Nineteen of the intervals cross the line. One interval, drawn in red, misses it.",
          "Twenty samples and twenty intervals. The parameter stays still, and the intervals move.",
          [
            "How could you tell that your own interval is the red one?",
            "You could not. In real life, you have one interval and no vertical line. You know only that the method works about 95% of the time.",
          ],
        ),
      ],
      "One sentence is about this interval. The other is about the method.",
    ),
    section(
      "wrong-sentences",
      "Sentences that lose the point.",
      [
        sort(
          "Right or wrong?",
          "The interval is (0.522, 0.678), at 95% confidence.",
          ["Right", "Wrong"],
          [
            [
              "“There is a 95% probability that p is between 0.522 and 0.678.”",
              1,
              "p is a fixed number. It is in the interval or it is not.",
            ],
            [
              "“95% of students cook between 0.522 and 0.678 of the time.”",
              1,
              "The interval is about a proportion of students and not about how often each one cooks.",
            ],
            [
              "“We are 95% confident that the interval contains the proportion of all students who cook weekly.”",
              0,
              "It names the parameter and the population.",
            ],
            [
              "“95% of all samples have a p̂ between 0.522 and 0.678.”",
              1,
              "The interval estimates p. It does not describe other samples.",
            ],
          ],
        ),
        [
          "Say who",
          "“We are 95% confident that the proportion is between…” is not enough. Say the proportion of whom, and what they do.",
        ],
      ],
      "p does not move, so do not give it a probability.",
    ),
    section(
      "use-it",
      "Judge a claim.",
      [
        "An interval gives plausible values for p. If a claimed value is outside the interval, the data give convincing evidence against it. If it is inside, the value is plausible, but it is not proven.",
        table(
          "The interval is (0.522, 0.678)",
          ["Claim", "Judgment"],
          [
            [
              "“More than half of the students cook weekly.”",
              "Supported. Every value in the interval is greater than 0.50.",
            ],
            ["“60% of the students cook weekly.”", "Plausible. So are 0.55 and 0.65."],
            [
              "“Three-fourths of the students cook weekly.”",
              "Not supported. 0.75 is above the interval.",
            ],
          ],
        ),
      ],
      "Outside: evidence against it. Inside: possible, and no more.",
    ),
  ],
  terms: {
    "Confidence level":
      "The percent of intervals, over many samples, that would contain the parameter.",
    "Plausible value":
      "A value that fits the data well enough that it cannot be ruled out.",
    Interpret: "To say in context what a number means.",
    "Capture rate":
      "How often a method’s intervals contain the parameter in the long run.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Can we be sure?",
      body: "A 95% confidence interval for the proportion of voters who favor a candidate is (0.49, 0.55). Her manager says, “We have proof that she will win.”",
      transferQuestion: "What would you tell him?",
      feedback:
        "The interval includes values below 0.50, such as 0.49, so it is plausible that fewer than half of the voters favor her. Most of the interval is above 0.50, and this is good news, but it is not convincing evidence that she has a majority.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
