import { bank as build, question, stimulus, table } from "../../../kit.js";

const printout = stimulus(
  table(
    "Computer output: score and hours of study (made up for practice)",
    ["Predictor", "Coefficient"],
    [
      ["Constant", "41.6"],
      ["Hours", "3.2"],
      ["r²", "0.81"],
    ],
  ),
);

export const bank = build("5.5", [
  question(
    "line",
    4,
    "easy",
    "What does a least-squares regression line make as small as possible?",
    [
      [
        "The number of points that are below the line",
        "The line is not based on counts.",
      ],
      ["The sum of the squares of the residuals", null],
      ["The slope of the line, or how steep it is", "The slope can be of any size."],
      [
        "The largest residual, above or below the line",
        "It considers all of the residuals together.",
      ],
    ],
    "A",
    "Squaring keeps positive and negative residuals from canceling and gives more weight to large ones.",
    "The name tells you: the least… of what?",
  ),
  question(
    "slope",
    4,
    "easy",
    "A line predicts monthly rent, in dollars, from the size of an apartment in square feet: ŷ = 400 + 1.8x. What does the slope mean?",
    [
      [
        "The rent for an apartment of 0 square feet is $1.80",
        "This confuses the slope with the intercept.",
      ],
      [
        "The predicted rent increases by $400 for each additional square foot",
        "400 is the intercept.",
      ],
      [
        "Each apartment in the data costs exactly $1.80 a square foot",
        "The slope concerns a predicted change.",
      ],
      ["The predicted rent increases by $1.80 for each additional square foot", null],
    ],
    "C",
    "Say “predicted,” and name both variables with their units.",
    "What happens to ŷ when x increases by 1?",
  ),
  question(
    "rsquared",
    3,
    "easy",
    "The correlation between two variables is −0.8. What is r²?",
    [
      ["0.64", null],
      ["−1.6", "This doubles r."],
      ["0.4", "This divides by 2."],
      ["−0.64", "A square cannot be negative."],
    ],
    "B",
    "(−0.8)² = 0.64.",
    "Multiply −0.8 by itself.",
  ),
  question(
    "rsquared",
    4,
    "medium",
    "For a model that predicts the price of a car from its age, r² = 0.72. Which interpretation is correct?",
    [
      [
        "72% of the points on the scatterplot are on the line",
        "r² does not count points.",
      ],
      ["The price of the car falls by about 72% each year", "r² is not a slope."],
      ["The line with age explains 72% of the variation in price", null],
      [
        "The correlation between age and price is 0.72",
        "r is the square root, with the sign of the slope.",
      ],
    ],
    "A",
    "r² is the proportion of variation in the response that is explained by the linear relationship with the explanatory variable.",
    "Which choice has the word “variation”?",
  ),
  question(
    "slope",
    4,
    "medium",
    "A line predicts the height of a plant, in centimeters, from days since planting: ŷ = 2.5 + 0.6x. What does 2.5 mean?",
    [
      ["The plant grows 2.5 centimeters each day", "This would be the slope."],
      ["The plant lives for 2.5 days", "It is a height rather than a time."],
      ["The mean height of the plants is 2.5 centimeters", "This is ȳ."],
      ["The predicted height on day 0 is 2.5 centimeters", null],
    ],
    "C",
    "The y-intercept is the predicted response when x = 0. Here, it makes sense.",
    "Put x = 0 into the equation.",
  ),
  question(
    "output",
    3,
    "medium",
    "What is the equation of the least-squares line for the output in the table?",
    [
      ["ŷ = 3.2 + 41.6x", "This switches the slope and the intercept."],
      ["ŷ = 41.6 + 3.2x", null],
      ["ŷ = 0.81 + 3.2x", "0.81 is not the intercept."],
      ["ŷ = 41.6 + 0.81x", "0.81 is r²."],
    ],
    "D",
    "The row for the constant gives the intercept, and the row for hours gives the slope.",
    "Which number is multiplied by hours?",
    printout,
  ),
  question(
    "output",
    3,
    "hard",
    "Use the output in the table. What is the correlation between hours and score?",
    [
      ["−0.9", "The slope is positive, so r is positive."],
      ["0.656", "This squares 0.81."],
      ["0.9", null],
      ["0.81", "This is r² rather than r."],
    ],
    "A",
    "r = √0.81 = 0.9. It is positive because the slope is positive.",
    "Undo the square, and then check the sign of the slope.",
    printout,
  ),
  question(
    "line",
    3,
    "hard",
    "The mean of x is 10, and the mean of y is 50. The least-squares line has a slope of 3. What is its y-intercept?",
    [
      ["20", null],
      ["47", "This subtracts 3 from 50."],
      ["80", "This adds 3(10)."],
      ["3", "This is the slope."],
    ],
    "C",
    "The line passes through (x̄, ȳ), so 50 = a + 3(10) and a = 20.",
    "Which point does every least-squares line pass through?",
  ),
]);
