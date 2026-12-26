import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.4", {
  summary:
    "Every point has a story about how wrong the line was. Read them all together, and they tell you whether to use a line at all.",
  minutes: 7,
  learningGoals: [
    "5.4.A Calculate the differences between observed and predicted values.",
    "5.4.B Interpret the differences.",
    "5.4.C Describe the form of association using residual plots.",
  ],
  bigIdea:
    "Residual = observed − predicted. If the residuals have a pattern, the line has missed something.",
  context: "The last topic made predictions. This one checks them.",
  sections: [
    section(
      "compute",
      "Observed minus predicted",
      [
        "A store spends $600 on ads (x = 6, in hundreds). The model, predicted sales = 12 + 3x, gives 12 + 3(6) = 30. The store really sold 28. The residual is 28 − 30 = −2.",
        image(
          "residuals",
          "A line that rises to the right with nine points near it. Points above the line are joined to it by green segments, labeled above the line: positive. Points below are joined by red segments, labeled below the line: negative.",
          "Each residual is a vertical distance. Original drawing by Page One.",
          [
            "Why are the distances measured straight up and down, and not at right angles to the line?",
            "The line predicts y for a given x. The mistake is in y, so you measure it in the direction of y.",
          ],
        ),
        [
          "Get the order right",
          "Observed first. A way to remember it is “AP”: actual minus predicted.",
        ],
      ],
      "Actual − predicted.",
    ),
    section(
      "sign",
      "What the sign says",
      [
        sort(
          "Too high or too low?",
          "Sort each fact by what the model did.",
          ["The model predicted too low", "The model predicted too high"],
          [
            ["The residual is 4.", 0, "The observed value is higher than predicted."],
            [
              "The point lies below the line.",
              1,
              "The observed value is lower than predicted.",
            ],
            [
              "The model overestimated the price by $15,000.",
              1,
              "Overestimate means too high.",
            ],
            [
              "The dog weighs 4 pounds more than predicted.",
              0,
              "The prediction was 4 pounds short.",
            ],
          ],
        ),
        "In a sentence: “This beagle weighs 4 pounds more than the model predicts for a dog of its length.”",
      ],
      "Positive: above the line, and underestimated.",
    ),
    section(
      "plot",
      "The residual plot",
      [
        "Take away the line and plot only the residuals, against x or against ŷ. If the line has done its job, nothing is left but scatter.",
        image(
          "residual-plots",
          "Two residual plots, each with a dashed line at 0. In plot A, the points are scattered above and below the line with no pattern. In plot B, the points form a U: above the line at both ends and below it in the middle.",
          "Residual plots for two linear models. Original drawing by Page One.",
          [
            "For plot B, where does the line predict too low?",
            "At both ends, where the residuals are positive. In the middle, it predicts too high. This is what happens when you lay a line on a curve.",
          ],
        ),
        table(
          "What to write",
          ["You see", "You say"],
          [
            [
              "random scatter around 0",
              "“The residual plot shows no pattern, so a linear model is appropriate.”",
            ],
            [
              "a curve",
              "“The residual plot shows a curved pattern, so a linear model is not the best choice.”",
            ],
          ],
        ),
        [
          "Not r, but the residual plot",
          "If a question asks whether a line is appropriate, use the residual plot. A curved relationship can have r = 0.96.",
        ],
      ],
      "No pattern is good news.",
    ),
  ],
  terms: {
    Residual: "The observed value minus the predicted value.",
    "Residual plot":
      "A graph of the residuals against the explanatory variable or the predicted values.",
    Overestimate:
      "A prediction that is higher than the observed value, which gives a negative residual.",
    Underestimate:
      "A prediction that is lower than the observed value, which gives a positive residual.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Work backward",
      body: "A model predicts that a used car will sell for $9,400. Its residual is −$700.",
      transferQuestion:
        "What did the car sell for, and was the model too high or too low?",
      feedback:
        "Observed = predicted + residual = 9,400 − 700 = $8,700. The model was $700 too high.",
    },
  ],
  sourceIds: ["albert-5"],
});
