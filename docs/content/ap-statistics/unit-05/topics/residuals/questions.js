import { bank as build, question, stimulus, image } from "../../../kit.js";

const plots = stimulus(
  image(
    "residual-plots",
    "Two residual plots, each with a dashed line at 0. In plot A, the points are scattered above and below the line with no pattern. In plot B, the points form a U: above the line at both ends and below it in the middle.",
    "Residual plots for two linear models. Original drawing by Page One.",
  ),
);

export const bank = build("5.4", [
  question(
    "compute",
    3,
    "easy",
    "A model predicts 24 for a point whose observed value is 27. What is the residual?",
    [
      ["−3", "This is predicted minus observed."],
      ["3", null],
      ["25.5", "This is the average of the two."],
      ["51", "This adds them."],
    ],
    "A",
    "residual = observed − predicted = 27 − 24 = 3.",
    "Observed comes first.",
  ),
  question(
    "sign",
    4,
    "easy",
    "A point has a residual of −5. What does this indicate?",
    [
      ["The point is above the line", "Points above the line have positive residuals."],
      ["The model predicted too low a value", "It predicted too high a value."],
      ["The slope of the line is negative", "A residual does not show the slope."],
      ["The model predicted 5 more than the observed value", null],
    ],
    "C",
    "A negative residual means that the point is below the line, so the model overestimated.",
    "If observed − predicted is negative, which one is larger?",
  ),
  question(
    "plot",
    4,
    "easy",
    "What should a residual plot look like if a linear model is appropriate?",
    [
      ["Points scattered at random around 0", null],
      ["A clear curve", "This means that a line is not a good model."],
      ["All of the points at exactly 0", "This would happen only with perfect data."],
      ["A straight line that goes up", "This cannot happen with a least-squares line."],
    ],
    "B",
    "With no pattern remaining, the line has captured the form.",
    "What should be left after the line has done its work?",
  ),
  question(
    "compute",
    3,
    "medium",
    "The model ŷ = 12 + 3x predicts sales, in hundreds of dollars, from ads. A store with x = 6 had sales of 28. What is its residual?",
    [
      ["−30", "This is the negative of the prediction."],
      ["2", "This subtracts in the wrong order."],
      ["−2", null],
      ["10", "This subtracts 3(6) = 18 and omits the 12."],
    ],
    "A",
    "The prediction is 12 + 3(6) = 30, and 28 − 30 = −2.",
    "Find the prediction first.",
  ),
  question(
    "plot",
    4,
    "medium",
    "Which residual plot in the graph shows that a linear model is NOT the best choice?",
    [
      [
        "Plot A, because some points are above 0 and some are below",
        "This is what you want to see.",
      ],
      [
        "Both, because neither has all of its points on 0",
        "Real residuals are seldom 0.",
      ],
      [
        "Neither, because both have the same number of points",
        "The number of points is not relevant here.",
      ],
      ["Plot B, because the points form a curve", null],
    ],
    "C",
    "Plot B is a U. The line misses in the same way at both ends and in the middle.",
    "Which one has a pattern?",
    plots,
  ),
  question(
    "sign",
    4,
    "medium",
    "In a model of the weight of dogs, a beagle has a residual of 4 pounds. Which of the following statements is correct?",
    [
      ["The beagle weighs 4 pounds", "The residual is a difference."],
      ["The beagle weighs 4 pounds more than predicted", null],
      ["The model is wrong for every beagle by 4 pounds", "It concerns this one dog."],
      [
        "The beagle weighs 4 pounds less than predicted",
        "A positive residual means more.",
      ],
    ],
    "D",
    "Observed − predicted = 4, so the observed weight is higher.",
    "Is the point above the line or below it?",
  ),
  question(
    "plot",
    4,
    "hard",
    "A linear model has r = 0.98, and its residual plot has a clear U shape. What is the best conclusion?",
    [
      [
        "The line is a good model, because r is close to 1",
        "The residual plot shows a problem.",
      ],
      ["The residuals were calculated wrongly", "A U shape is common with curved data."],
      ["A curved model would probably fit better", null],
      ["There is no association between the variables", "There is a strong one."],
    ],
    "A",
    "A large r shows a strong association. The residual plot shows whether its form is linear.",
    "Which tool checks the form?",
  ),
  question(
    "sign",
    3,
    "hard",
    "A model overestimates the price of one house by $15,000. The house sold for $310,000. What price did the model predict?",
    [
      ["$325,000", null],
      ["$295,000", "This would be an underestimate."],
      ["$310,000", "This is the observed price."],
      ["$15,000", "This is the size of the error."],
    ],
    "C",
    "Overestimate means that the prediction is higher: 310,000 + 15,000. The residual is −15,000.",
    "Is the predicted price above or below the real one?",
  ),
]);
