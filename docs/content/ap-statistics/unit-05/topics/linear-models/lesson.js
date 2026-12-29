import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("5.3", {
  summary:
    "Give the line an x, and it gives you a guess. Know when the guess is worth having.",
  minutes: 6,
  learningGoals: [
    "5.3.A Calculate a predicted response value using a linear regression model.",
  ],
  bigIdea:
    "ŷ = a + bx predicts a response. Trust it only for values of x like the ones that made it.",
  context: "If a scatterplot looks linear, a line can stand in for the whole cloud.",
  sections: [
    section(
      "symbols",
      "The hat matters",
      [
        "In ŷ = a + bx, a is the y-intercept, and b is the slope. The hat on ŷ means “predicted.” The real value is y, without a hat.",
        "It is better to use words. Write “predicted score = 41.6 + 3.2(hours),” and no one has to guess what x and y are.",
      ],
      "ŷ is predicted. y is observed.",
    ),
    section(
      "predict",
      "Make a prediction",
      [
        "A model for the price of a pizza is: predicted price = 2 + 0.9(diameter). For a 14-inch pizza, the prediction is 2 + 0.9(14) = $14.60.",
        "It is a prediction and not a promise. Some 14-inch pizzas cost $13, and some cost $17. The line gives a typical value for that x.",
        order(
          "From question to answer",
          "How much would the model charge for a 10-inch pizza? Put the steps in order.",
          [
            "Check that 10 is inside the range of the data.",
            "Put 10 in for the diameter: 2 + 0.9(10).",
            "Multiply, and then add: 2 + 9 = 11.",
            "Answer in context: the predicted price is $11.",
          ],
          "The first step is the one that students skip.",
        ),
      ],
      "Substitute, calculate, and name the units.",
    ),
    section(
      "range",
      "Inside or outside?",
      [
        "A prediction for an x inside the range of the data is interpolation. A prediction for an x outside of it is extrapolation, and the farther out you go, the less you can trust it.",
        sort(
          "Interpolation or extrapolation?",
          "The model was made from children aged 2 to 10. Sort each prediction.",
          ["Interpolation", "Extrapolation"],
          [
            ["The height of a child of 6", 0, "6 is between 2 and 10."],
            [
              "The height of an adult of 45",
              1,
              "People stop growing. The line does not.",
            ],
            ["The height of a child of 9 and a half", 0, "It is just inside."],
            ["The height of a newborn baby", 1, "0 is less than 2."],
          ],
        ),
      ],
      "Do not trust a line where it has no data.",
    ),
  ],
  terms: {
    "Linear regression model":
      "An equation, ŷ = a + bx, that predicts a response from an explanatory variable.",
    "Predicted value":
      "The value of the response that a model gives for an x, written ŷ.",
    Interpolation: "A prediction for an x inside the range of the data.",
    Extrapolation: "A prediction for an x outside the range of the data.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Explain the danger",
      body: "A model from data on days 1 to 30 predicts that a sunflower will be 21 feet tall on day 300.",
      transferQuestion:
        "Write two sentences that explain why this should not be trusted.",
      feedback:
        "“Day 300 is far outside the days that were used, 1 to 30, so this is extrapolation. The plant may stop growing or die long before then, and the linear pattern would not continue.” Name the range, and give a reason that fits the context.",
    },
  ],
  sourceIds: ["albert-5"],
});
