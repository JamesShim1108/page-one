import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.1", {
  summary:
    "You want a number about everyone. You have a number from some. How good is the guess?",
  minutes: 5,
  learningGoals: [
    "3.1.A Explain why an estimator is or is not unbiased.",
    "3.1.B Identify a point estimate for a parameter.",
  ],
  bigIdea: "An unbiased estimator is not always right. It is right on average.",
  context:
    "From here on, you use samples to say something about populations. This is called inference.",
  sections: [
    section(
      "statistic-parameter",
      "A statistic stands in for a parameter.",
      [
        table(
          "The two sides of inference",
          ["Question", "Parameter", "Statistic"],
          [
            ["Describes", "A population", "A sample"],
            ["Proportion", "p", "p̂ (say “p-hat”)"],
            ["Mean", "μ", "x̄ (say “x-bar”)"],
            ["Do we know it?", "Almost never", "Yes, after we collect data"],
            ["Does it change?", "No", "Yes, from sample to sample"],
          ],
        ),
        "When you use a statistic to guess a parameter, the statistic is a point estimator. The number that you get is a point estimate. If 63 of 90 students in a random sample have a job, then p̂ = 63/90 = 0.70 is a point estimate of p, the proportion of all students who have a job.",
      ],
      "p̂ estimates p. x̄ estimates μ.",
    ),
    section(
      "bias-variability",
      "Bias and variability.",
      [
        image(
          "bias-variability",
          "Four targets. The center of each is the parameter, and each dot is an estimate from one sample. Low bias and low variability: dots are close together at the center. Low bias and high variability: dots are spread widely around the center. High bias and low variability: dots are close together but away from the center. High bias and high variability: dots are spread widely and away from the center.",
          "Each dot is the estimate from one sample. The center is the truth.",
          [
            "Which target would you get if you asked a large number of people who volunteered on a website?",
            "High bias and low variability. A large sample makes the estimates agree with one another, but the volunteers are not like everyone else, so they agree on the wrong number.",
          ],
        ),
        "An estimator is unbiased if its sampling distribution is centered at the parameter. The sample proportion from a random sample is an unbiased estimator of p.",
        sort(
          "What would help?",
          "Choose what each change improves.",
          ["Lowers bias", "Lowers variability"],
          [
            [
              "Take a random sample instead of asking friends.",
              0,
              "Friends are not like the whole population.",
            ],
            [
              "Ask 1,000 people at random instead of 100.",
              1,
              "Larger samples vary less.",
            ],
            [
              "Reword a question that pushes people to one answer.",
              0,
              "A leading question moves every answer in one direction.",
            ],
            [
              "Double the size of a random sample.",
              1,
              "The estimates will be closer together.",
            ],
          ],
        ),
      ],
      "Better methods fix bias. Bigger samples fix variability.",
    ),
  ],
  terms: {
    "Point estimator": "A statistic that is used to estimate a parameter.",
    "Point estimate": "The value of a point estimator for one sample.",
    "Unbiased estimator":
      "An estimator whose sampling distribution is centered at the parameter.",
    Bias: "A tendency to miss the parameter in the same direction.",
    Variability: "How far estimates from different samples spread out.",
  },
  connections: [
    {
      type: "History",
      title: "A very large mistake",
      body: "In 1936, the Literary Digest predicted the U.S. presidential election from about 2.4 million returned ballots. It had mailed them to people from lists of car and telephone owners. It said that Alf Landon would win. Franklin Roosevelt won 46 of the 48 states.",
      transferQuestion: "Was the problem bias or variability?",
      feedback:
        "Bias. With 2.4 million answers, there was almost no variability. But in the Depression, people who owned cars and telephones were richer than most voters, and richer voters were more likely to favor Landon. A larger sample would have been just as wrong.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
