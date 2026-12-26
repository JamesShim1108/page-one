import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.5", {
  summary:
    "Many lines could run through a cloud of points. One of them has the smallest total of squared mistakes, and that is the one we use.",
  minutes: 9,
  learningGoals: [
    "5.5.A Calculate the coefficients for the least-squares regression line model.",
    "5.5.B Interpret coefficients for the least-squares regression line model.",
  ],
  bigIdea:
    "Technology finds the line. You say what its slope, its intercept, and r² mean.",
  context:
    "This is the last topic of the course, and the exam uses it often: read a printout, and write sentences about it.",
  sections: [
    section(
      "line",
      "Which line?",
      [
        "Find the residual for every point, square each one, and add them up. The least-squares regression line is the line for which this sum is as small as it can be.",
        "Why square? If you only added the residuals, the positive ones and the negative ones would cancel. Squaring also makes a large miss count for much more than a small one.",
        "The line always passes through (x̄, ȳ), the point of the two means. If x̄ = 10, ȳ = 50, and the slope is 3, then 50 = a + 3(10), so a = 20.",
      ],
      "Smallest sum of squared residuals, through (x̄, ȳ).",
    ),
    section(
      "slope",
      "Slope and intercept in words",
      [
        "A model for rent is: predicted rent = 400 + 1.8(square feet).",
        table(
          "Two sentences to learn",
          ["Coefficient", "How to say it"],
          [
            [
              "Slope, 1.8",
              "“For each additional square foot, the predicted rent goes up by $1.80.”",
            ],
            [
              "Intercept, 400",
              "“The predicted rent for an apartment of 0 square feet is $400.”",
            ],
          ],
        ),
        "The intercept makes no sense here, because no one rents an apartment of 0 square feet. Say so if you are asked. It is only the place where the line starts.",
        sort(
          "Is the slope interpreted correctly?",
          "Predicted height = 2.5 + 0.6(days). Sort each sentence.",
          ["Correct", "Not correct"],
          [
            [
              "“For each additional day, the predicted height goes up by 0.6 centimeters.”",
              0,
              "It has “predicted,” both variables, and units.",
            ],
            [
              "“The plant grows 0.6 centimeters every day.”",
              1,
              "This claims too much. It leaves out “predicted.”",
            ],
            [
              "“When the height goes up by 1, the days go up by 0.6.”",
              1,
              "This switches x and y.",
            ],
            [
              "“On day 0, the predicted height is 0.6 centimeters.”",
              1,
              "This is the intercept, and its value is 2.5.",
            ],
          ],
        ),
      ],
      "“For each additional … the predicted …”",
    ),
    section(
      "rsquared",
      "r²",
      [
        "r² is the square of the correlation. It is the proportion of the variation in the response that is explained by the linear relationship with the explanatory variable.",
        "Suppose that r² = 0.72 for a model that predicts the price of a car from its age. Prices vary a great deal from car to car. About 72% of this variation goes along with age in a linear way. The other 28% comes from other things, such as mileage, brand, and dents.",
        "To write it: “72% of the variation in price is explained by the linear relationship with age.”",
      ],
      "Percent of the variation in y explained by the line.",
    ),
    section(
      "output",
      "Read a printout",
      [
        table(
          "Computer output: score and hours of study (made up for practice)",
          ["Predictor", "Coefficient"],
          [
            ["Constant", "41.6"],
            ["Hours", "3.2"],
            ["r²", "0.81"],
          ],
        ),
        "“Constant” is the y-intercept. The number beside the name of the variable is the slope. So the line is: predicted score = 41.6 + 3.2(hours).",
        order(
          "Find r from r²",
          "Put the steps in order.",
          [
            "Read r² from the output: 0.81.",
            "Take the square root: 0.9.",
            "Look at the sign of the slope: 3.2 is positive.",
            "Give r the same sign: r = 0.9.",
          ],
          "If the slope had been negative, r would be −0.9. Forgetting the sign is a common way to lose this point.",
        ),
      ],
      "Constant: intercept. Variable name: slope.",
    ),
  ],
  terms: {
    "Least-squares regression line":
      "The line that makes the sum of the squared residuals as small as possible.",
    Slope:
      "The change in the predicted response for each increase of 1 in the explanatory variable.",
    "y-intercept": "The predicted response when the explanatory variable is 0.",
    "Coefficient of determination":
      "r², the proportion of the variation in the response that is explained by the linear relationship.",
  },
  connections: [
    {
      type: "Review",
      title: "The whole unit in one question",
      body: "Predicted weight of a bear, in pounds = −190 + 9(length in inches). r² = 0.88, the lengths go from 40 to 75 inches, and the residual plot shows no pattern.",
      transferQuestion:
        "Interpret the slope and r². Say whether the intercept makes sense and whether a line is appropriate.",
      feedback:
        "For each additional inch of length, the predicted weight goes up by 9 pounds. 88% of the variation in weight is explained by the linear relationship with length. The intercept, −190 pounds at 0 inches, makes no sense: no bear has a length of 0 or a negative weight, and 0 is far from the data. A line is appropriate, because the residual plot shows no pattern.",
    },
  ],
  sourceIds: ["albert-5"],
});
