import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.13", {
  summary:
    "Measure the gap in standard errors, find the p-value, and answer the question about both groups.",
  minutes: 7,
  learningGoals: [
    "3.13.A Calculate a test statistic for the difference between two population proportions.",
    "3.13.B Calculate and interpret the p-value.",
    "3.13.C Justify a claim about the difference based on the results of a test.",
  ],
  bigIdea: "The steps have not changed. Only the formula under the square root has.",
  context:
    "You set up the postcard test in Topic 3.12: 90 of 200 voted with a postcard, 70 of 200 without, and p̂c = 0.40.",
  sections: [
    section(
      "calculate",
      "Calculate z.",
      [
        "z = (p̂₁ − p̂₂ − 0)/√(p̂c(1 − p̂c)(1/n₁ + 1/n₂)). The 0 is there because the null says that the difference is 0.",
        order(
          "The postcard test",
          "Put the steps in order.",
          [
            "Find the difference: 0.45 − 0.35 = 0.10",
            "Find the standard error with the pooled proportion: √(0.40 × 0.60 × (1/200 + 1/200)) = 0.049",
            "Find z = 0.10/0.049 = 2.04",
            "Find the p-value, the area to the right of 2.04: about 0.021",
          ],
          "The alternative was p₁ > p₂, so only the right tail counts.",
        ),
      ],
      "Difference over pooled standard error.",
    ),
    section(
      "interpret",
      "Interpret and conclude.",
      [
        table(
          "Two sentences for two questions",
          ["The question", "The answer"],
          [
            [
              "Interpret the p-value",
              "If a postcard made no difference, the probability of a difference in sample proportions of 0.10 or more would be about 0.021.",
            ],
            [
              "State the conclusion (α = 0.05)",
              "Because 0.021 is less than 0.05, we reject H₀. There is convincing evidence that a postcard raises the proportion of voters like these who vote.",
            ],
          ],
        ),
        sort(
          "Does the sentence earn the point?",
          "Look for the comparison, the decision, and the context.",
          ["Yes", "No"],
          [
            ["“Since 0.021 < 0.05, we reject H₀.”", 1, "There is no context."],
            [
              "“Since 0.021 < 0.05, there is convincing evidence that voters like these are more likely to vote with a postcard.”",
              0,
              "It compares, and it states the alternative in context.",
            ],
            [
              "“We accept that postcards work.”",
              1,
              "It gives no p-value, and “accept” is the wrong word.",
            ],
            [
              "“Since 0.021 < 0.05, postcards were proved to work.”",
              1,
              "A test does not prove.",
            ],
          ],
        ),
      ],
      "Compare, decide, and name both groups.",
    ),
    section(
      "test-interval",
      "The test and the interval.",
      [
        "A two-sided test with α = 0.05 and a 95% confidence interval usually agree. If the interval leaves out 0, the test rejects. The interval also tells you how large the difference might be, which a p-value does not.",
        table(
          "Which one answers the question?",
          ["Question", "Use"],
          [
            ["Is there a difference?", "A test, or an interval"],
            ["How large is the difference?", "An interval"],
          ],
        ),
        [
          "Usually?",
          "The test uses a pooled standard error, and the interval does not. So in a very close case, the two can disagree.",
        ],
      ],
      "A test says whether. An interval says how much.",
    ),
  ],
  terms: {
    "Pooled standard error":
      "The standard error that uses the pooled proportion for both groups.",
    "Two-sided p-value":
      "Twice the area in one tail, used when the alternative is “not equal.”",
    "Practical importance":
      "Whether a difference is large enough to matter in real life.",
    "Convincing statistical evidence":
      "What a p-value of α or less gives for the alternative.",
  },
  connections: [
    {
      type: "Decide",
      title: "Is it worth the stamp?",
      body: "The test shows that postcards help. Each one costs 60 cents. The estimate is that 10 more people vote for each 100 postcards.",
      transferQuestion:
        "What does it cost for each extra voter, and what would you want to know before you decide?",
      feedback:
        "100 postcards cost $60 and bring about 10 more voters, or $6 for each. But 10 is only an estimate. A 95% interval runs from less than 1 to almost 20 extra voters, so the cost for each might be $3 or more than $100. The county would want the interval before it buys the stamps.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
