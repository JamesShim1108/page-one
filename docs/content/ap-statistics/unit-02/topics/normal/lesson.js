import { graph, image, lesson as build, section, sort, table } from "../../../kit.js";

const bell = "exp(-(x - m)^2/(2*s^2))/(s*2.5066)";

export const lesson = build("2.11", {
  summary: "How to use the normal distribution to find probabilities and percentiles.",
  minutes: 9,
  learningGoals: [
    "2.11.A Compare normal distributions by their means and standard deviations.",
    "2.11.B Calculate a z-score.",
    "2.11.C Use the empirical rule to estimate probabilities.",
    "2.11.D Calculate probabilities for a normal distribution.",
    "2.11.E Find the boundaries of an interval with a given probability.",
    "2.11.F Compare the positions of values in different distributions.",
  ],
  bigIdea: "For a continuous variable, probability is area under a curve.",
  context:
    "Many things that you measure are close to normal. So are many averages, as the next topic shows.",
  sections: [
    section(
      "shape",
      "A bell with two dials.",
      [
        "A normal curve is symmetric with one peak in the shape of a bell. The mean, μ, sets where the center is. The standard deviation, σ, sets how wide it is. The total area is always 1, so a wider curve has to be lower.",
        graph(
          "Change the mean and the standard deviation",
          "A bell-shaped curve. One slider moves its center from 3 to 9. The other changes its width. A small standard deviation makes the curve tall and narrow, and a large one makes it low and wide.",
          [0, 12],
          [0, 0.85],
          {
            axisLabels: { x: "value", y: "" },
            ticks: { x: 2, y: 0.2 },
            sliders: [
              { name: "m", label: "Mean", min: 3, max: 9, step: 0.5, value: 6 },
              {
                name: "s",
                label: "Standard deviation",
                min: 0.5,
                max: 3,
                step: 0.25,
                value: 1,
              },
            ],
            functions: [{ expr: bell }],
          },
        ),
      ],
      "μ moves it. σ stretches it.",
    ),
    section(
      "rule",
      "68, 95, 99.7.",
      [
        image(
          "empirical-rule",
          "A normal curve with the mean at the center and marks at 1, 2, and 3 standard deviations on each side. The middle region, within 1, is 68 percent. Within 2 is 95 percent. Within 3 is 99.7 percent.",
          "The empirical rule holds for every normal distribution.",
          [
            "What percent of values are more than 2 standard deviations above the mean?",
            "95% are within 2, so 5% are outside. By symmetry, half of that, 2.5%, is on the high side.",
          ],
        ),
        "Suppose that the heights of women in a country are normal with a mean of 64 inches and a standard deviation of 2.5 inches. About 68% are between 61.5 and 66.5 inches. About 95% are between 59 and 69 inches.",
      ],
      "Within 1, 2, and 3 standard deviations.",
    ),
    section(
      "z-scores",
      "How many standard deviations away?",
      [
        "A z-score tells you how far a value is from the mean in standard deviations: z = (x − μ)/σ. A positive z is above the mean, and a negative z is below it. The standard normal distribution is the one for z, with a mean of 0 and a standard deviation of 1.",
        table(
          "Who did better?",
          ["Student", "Score", "Mean and SD", "z"],
          [
            ["Ana", "82 in history", "70 and 8", "1.5"],
            ["Ben", "88 in math", "80 and 10", "0.8"],
          ],
        ),
        "Ben’s score is higher, but Ana’s is farther above her class. She is at a higher percentile: a larger share of her class scored below her.",
      ],
      "z = (value − mean) ÷ standard deviation.",
    ),
    section(
      "areas",
      "Find areas, or work backward.",
      [
        "To find a probability, find the z-score, and use technology or a table for the area. To go backward, start with the area and find the value: x = μ + zσ.",
        "What height is at the 90th percentile? The z with 90% of the area below it is about 1.28. So x = 64 + 1.28(2.5) = 67.2 inches.",
        sort(
          "Forward or backward?",
          "Do you know the value or the area?",
          ["Find an area", "Find a value"],
          [
            [
              "What proportion of women are taller than 70 inches?",
              0,
              "You know the value, 70.",
            ],
            [
              "How tall is a woman in the tallest 5%?",
              1,
              "You know the area, 0.05 above, or 0.95 below.",
            ],
            [
              "What is the probability that a height is between 60 and 65?",
              0,
              "You know two values.",
            ],
            ["What heights mark off the middle 50%?", 1, "You know the area."],
          ],
        ),
        [
          "One exact value",
          "For a continuous variable, P(X = 64) is 0, because a line has no area. So P(X < 64) and P(X ≤ 64) are the same.",
        ],
        [
          "Calculators want the left",
          "Most of them take the area to the left. For the tallest 5%, enter 0.95.",
        ],
      ],
      "Value to area, or area to value.",
    ),
  ],
  terms: {
    "Normal distribution":
      "A symmetric, bell-shaped distribution that is set by its mean and standard deviation.",
    "Standard normal distribution":
      "The normal distribution with a mean of 0 and a standard deviation of 1.",
    "Z-score": "The number of standard deviations that a value is from the mean.",
    "Empirical rule":
      "In a normal distribution, about 68%, 95%, and 99.7% of values are within 1, 2, and 3 standard deviations of the mean.",
    Percentile: "The percent of values that are at or below a value.",
    "Continuous random variable":
      "A random variable that can have any value in an interval.",
  },
  connections: [
    {
      type: "Careful",
      title: "Not everything is normal",
      body: "Incomes, house prices, and waiting times are often skewed right. If you use the empirical rule for them, you will be wrong.",
      transferQuestion:
        "A distribution of waiting times has a mean of 10 minutes and a standard deviation of 12. Why can it not be normal?",
      feedback:
        "In a normal distribution, about 16% of values are more than 1 standard deviation below the mean. Here, that would be less than −2 minutes, and nobody waits a negative time.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
