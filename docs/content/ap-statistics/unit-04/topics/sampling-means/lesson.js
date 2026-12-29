import { image, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("4.1", {
  summary:
    "One apple may weigh anything. The mean of 36 apples is much easier to predict.",
  minutes: 8,
  learningGoals: [
    "4.1.A Calculate the mean and standard deviation of a sampling distribution of a sample mean.",
    "4.1.B Justify the appropriateness of conditions for the sampling distribution of a sample mean.",
    "4.1.C Interpret the mean, standard deviation, and probabilities for the sampling distribution of a sample mean.",
  ],
  bigIdea:
    "Sample means center on μ, vary less than single values, and look more and more normal as samples grow.",
  context:
    "Unit 3 did all of this for proportions. The ideas return here with means, and one new curve.",
  sections: [
    section(
      "center",
      "Center and spread",
      [
        "Take every possible random sample of size n from a population, and find x̄ for each. The means have a distribution of their own, with center μ and standard deviation σ/√n.",
        table(
          "Apples with μ = 180 g and σ = 24 g",
          ["Sample size", "Mean of x̄", "Standard deviation of x̄"],
          [
            ["1", "180", "24"],
            ["4", "180", "24/2 = 12"],
            ["16", "180", "24/4 = 6"],
            ["36", "180", "24/6 = 4"],
          ],
        ),
        "The center does not move. The spread shrinks, but slowly. To cut it in half, you need four times as many apples.",
      ],
      "Mean μ, standard deviation σ/√n.",
    ),
    section(
      "shape",
      "Shape: the central limit theorem",
      [
        image(
          "central-limit-means",
          "Three curves on the same scale with the mean marked. The population is strongly skewed to the right. Means of samples of 5 are less skewed and narrower. Means of samples of 30 are close to normal and narrower still.",
          "One population, and the means of samples from it. Original drawing by Page One.",
          [
            "What changes from the top to the bottom, and what stays the same?",
            "The spread gets smaller, and the shape gets closer to normal. The center stays at μ.",
          ],
        ),
        table(
          "When is x̄ approximately normal?",
          ["The population is", "You need"],
          [
            ["approximately normal", "any sample size"],
            ["not normal", "n ≥ 30"],
            ["extremely skewed", "much more than 30"],
          ],
        ),
        [
          "It is about means, not data",
          "A large sample from a skewed population is still skewed. The theorem says that the means of many samples would look normal. Mixing these up is one of the most common mistakes in the unit.",
        ],
      ],
      "Normal population, or n ≥ 30.",
    ),
    section(
      "use",
      "Use it",
      [
        "Bags of flour have weights that are approximately normal, with a mean of 1,000 grams and a standard deviation of 12 grams. How likely is a mean below 992 grams for a random sample of 9 bags?",
        order(
          "Four steps",
          "Put the solution in order.",
          [
            "Say why x̄ is normal: the population is.",
            "Find the standard deviation of x̄: 12/√9 = 4 grams.",
            "Find z: (992 − 1,000)/4 = −2.",
            "Find the area to the left of −2: about 0.023.",
          ],
          "About 2.3% of samples of 9 bags would have a mean below 992 grams. A single bag would be below 992 about 25% of the time.",
        ),
        "Before you use σ/√n, check two things. The sample should be random. And if you sample without replacement, it should be no more than 10% of the population, so that the values are close to independent.",
      ],
      "Divide by √n before you find z.",
    ),
  ],
  terms: {
    "Sampling distribution of x̄":
      "The distribution of the means of all possible samples of one size from a population.",
    "Central limit theorem":
      "The rule that the sampling distribution of a mean becomes closer to normal as the sample size grows.",
    "10% condition":
      "The rule that a sample taken without replacement should be at most 10% of the population.",
  },
  connections: [
    {
      type: "Compare",
      title: "One bag, nine bags",
      body: "For the same flour, a single bag weighs less than 992 grams about 25% of the time. The mean of 9 bags does so about 2% of the time.",
      transferQuestion: "Explain the difference without a formula.",
      feedback:
        "In a sample of 9, light bags and heavy bags tend to balance. For the mean to be low, most of the bags would have to be light at the same time, which is unusual. So means vary less than single values do.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
