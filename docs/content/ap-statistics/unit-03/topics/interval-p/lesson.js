import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.3", {
  summary: "How to construct a confidence interval for a population proportion.",
  minutes: 8,
  learningGoals: [
    "3.3.A Identify an appropriate confidence interval procedure for a population proportion.",
    "3.3.B Verify the conditions for calculating the interval.",
    "3.3.C Calculate the interval.",
    "3.3.D Calculate a margin of error, and find the sample size for one that you choose.",
  ],
  bigIdea:
    "Estimate, plus or minus a margin of error. That is every confidence interval that you will ever see.",
  context:
    "On the exam, name the procedure, check the conditions, calculate, and interpret. Topic 3.4 covers the last step.",
  sections: [
    section(
      "the-form",
      "Estimate ± margin of error.",
      [
        "For one proportion, the procedure is a one-sample z-interval for a population proportion.",
        table(
          "The parts of p̂ ± z*√(p̂(1 − p̂)/n)",
          ["Part", "Name", "What it does"],
          [
            ["p̂", "Point estimate", "It is the center"],
            ["√(p̂(1 − p̂)/n)", "Standard error (SE)", "It estimates the spread of p̂"],
            ["z*", "Critical value", "It sets the confidence level"],
            ["z* × SE", "Margin of error", "It is half of the width"],
          ],
        ),
        table(
          "Critical values to know",
          ["Confidence level", "z*"],
          [
            ["90%", "1.645"],
            ["95%", "1.96"],
            ["99%", "2.576"],
          ],
        ),
        [
          "Why a standard error?",
          "In Topic 3.2, the formula used p. Now we do not know p, so we put p̂ in its place. The result is called a standard error, because it is an estimate.",
        ],
      ],
      "Center, critical value, standard error.",
    ),
    section(
      "do-one",
      "Do one from start to finish.",
      [
        "In a random sample of 150 students at a large university, 90 say that they cook at least once a week. Find a 95% confidence interval for the proportion of all students there who cook at least once a week.",
        order(
          "Build the interval",
          "Put the steps in order.",
          [
            "Name it: a one-sample z-interval for p, the proportion of all students at the university who cook at least once a week",
            "Check: the sample is random, 150 is less than 10% of all students, and there are 90 successes and 60 failures",
            "Find p̂ = 90/150 = 0.60",
            "Find SE = √(0.60 × 0.40/150) = 0.04",
            "Find the margin of error: 1.96 × 0.04 = 0.078",
            "Write the interval: 0.60 ± 0.078, or (0.522, 0.678)",
          ],
          "For an interval, check the large counts with p̂, since p is not known. The counts are just the successes and the failures in the sample.",
        ),
      ],
      "Name, check, calculate, interpret.",
    ),
    section(
      "sample-size",
      "How many people should you ask?",
      [
        "Before a survey, you can choose the margin of error and work backward: n = (z*)² p*(1 − p*)/(MOE)². For p*, use a guess from an earlier study. If you have none, use 0.5, which gives the largest n and so is always safe.",
        table(
          "For 95% confidence, with p* = 0.5",
          ["Margin of error", "People needed"],
          [
            ["5 percentage points", "385"],
            ["3 percentage points", "1,068"],
            ["1 percentage point", "9,604"],
          ],
        ),
        "Always round up. For 3 points, the formula gives 1,067.1. With 1,067 people, the margin would be a little too large.",
        sort(
          "Will the interval get wider or narrower?",
          "Change one thing and keep the rest the same.",
          ["Wider", "Narrower"],
          [
            ["Use 99% confidence instead of 95%.", 0, "z* goes up."],
            ["Ask 600 people instead of 150.", 1, "The standard error goes down."],
            ["Use 90% confidence instead of 95%.", 1, "z* goes down."],
            ["Ask 80 people instead of 150.", 0, "The standard error goes up."],
          ],
        ),
      ],
      "To cut the margin in half, ask four times as many.",
    ),
  ],
  terms: {
    "Confidence interval":
      "A range of plausible values for a parameter, found from a sample.",
    "Margin of error":
      "The critical value times the standard error. It is half of the width of the interval.",
    "Standard error":
      "An estimate of the standard deviation of a statistic, found from a sample.",
    "Critical value":
      "The number of standard errors that matches the confidence level, written z*.",
    "One-sample z-interval": "The procedure that estimates one population proportion.",
  },
  connections: [
    {
      type: "In the news",
      title: "Plus or minus three",
      body: "Many national polls ask about 1,000 people and report a margin of error of 3 percentage points.",
      transferQuestion: "Why not ask 10,000 and get a margin of 1 point?",
      feedback:
        "It would cost about ten times as much to gain 2 points. And the margin of error covers only the luck of the sample. It does not cover people who refuse to answer or a badly worded question, so the real error may not shrink much.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
