import { lesson as build, scatter, section, sort, table } from "../../../kit.js";

export const lesson = build("5.2", {
  summary:
    "A single number between −1 and 1. It says a great deal, and people make it say too much.",
  minutes: 7,
  learningGoals: ["5.2.A Interpret the correlation for a linear relationship."],
  bigIdea:
    "r measures the strength and direction of a linear association, and nothing else.",
  context:
    "You described strength with words. Now put a number on it, and learn what it cannot tell you.",
  sections: [
    section(
      "meaning",
      "What r says",
      [
        table(
          "Reading r",
          ["r", "Meaning"],
          [
            ["1", "a perfect positive linear association"],
            ["0.9", "strong and positive"],
            ["0.3", "weak and positive"],
            ["0", "no linear association"],
            ["−0.7", "moderate and negative"],
            ["−1", "a perfect negative linear association"],
          ],
        ),
        "The sign gives the direction. The distance from 0 gives the strength. So −0.91 is stronger than 0.62.",
        "On the exam, technology finds r. Your work is to interpret it. “The correlation of 0.88 shows a strong, positive, linear association between hours of study and score.”",
      ],
      "Sign: direction. Size: strength.",
    ),
    section(
      "facts",
      "Three facts to keep",
      [
        "r is always from −1 to 1. It has no units, so changing inches to centimeters does not change it. And it makes no difference which variable is x and which is y.",
      ],
      "Between −1 and 1, with no units.",
    ),
    section(
      "shape",
      "What r cannot see",
      [
        scatter(
          "A made-up data set with r = 0.96",
          "Eleven points that rise slowly at first and then more and more steeply, from 3 at x = 0 to 103 at x = 10. They follow a clear upward curve.",
          {
            points: [
              [0, 3],
              [1, 4],
              [2, 7],
              [3, 12],
              [4, 19],
              [5, 28],
              [6, 39],
              [7, 52],
              [8, 67],
              [9, 84],
              [10, 103],
            ],
            x: [-1, 11, 1],
            y: [0, 120, 20],
            units: ["x", "y"],
          },
        ),
        "The correlation is 0.96, but the points follow a curve. A high r does not mean that a line is the right model. The reverse happens too. Points in a perfect U can have r = 0, although x and y are closely related.",
        "One unusual point can also change r greatly. Always look at the plot before you trust the number.",
      ],
      "Plot first, and then r.",
    ),
    section(
      "cause",
      "What r does not mean",
      [
        "In a list of cities, the number of ice cream shops and the number of crimes have a high correlation. Ice cream does not cause crime. Large cities have more of both.",
        sort(
          "What else could explain it?",
          "Each pair has a high correlation. Choose the more likely reason.",
          ["One probably affects the other", "Something else affects both"],
          [
            [
              "Shoe size and reading level of children from 5 to 12",
              1,
              "Age affects both.",
            ],
            [
              "Weight added to a spring and how far it stretches",
              0,
              "The weight pulls on the spring.",
            ],
            ["Sales of sunglasses and of sunscreen", 1, "Sunny weather affects both."],
            [
              "Hours that an oven is on and the electricity it uses",
              0,
              "The oven uses power while it is on.",
            ],
          ],
        ),
        "To show a cause, you need an experiment with random assignment. This is the same rule as in Unit 1.",
      ],
      "Correlation does not show cause.",
    ),
  ],
  terms: {
    "Correlation coefficient":
      "A number, r, from −1 to 1 that gives the strength and direction of a linear association.",
    "Linear association": "A pattern in which the points follow a straight line.",
    "Lurking variable":
      "A variable that is not in the study but affects the variables that are.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Three words too many",
      body: "“r = 0.85, so 85% of the points are on a line, and x causes y.”",
      transferQuestion: "Correct both mistakes.",
      feedback:
        "r is not a percent of points. It shows a strong, positive, linear association. And a correlation alone cannot show that x causes y. A third variable could affect both, or y could affect x.",
    },
  ],
  sourceIds: ["albert-5"],
});
