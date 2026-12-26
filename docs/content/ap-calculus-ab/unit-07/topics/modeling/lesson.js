import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("7.1", {
  summary:
    "An equation that does not tell you where something is, but only how it is changing.",
  minutes: 8,
  learningGoals: [
    "FUN-7.A Interpret verbal statements of problems as differential equations involving a derivative expression.",
  ],
  bigIdea:
    "Translate the sentence one phrase at a time. “The rate of change” is a derivative, “is” is an equal sign, and “proportional to” is a constant times something.",
  context:
    "Until now, you were given f and asked for f′. In the world, it is often the other way around: we can see how fast something changes, and we want to know the thing itself.",
  sections: [
    section(
      "parts",
      "What a differential equation is",
      [
        "A differential equation is an equation that has a derivative in it. dy/dx = 2x is one, and so is dy/dt = 0.05y. The unknown is not a number. It is a function.",
        "Units can check your work. If y is in grams and t is in days, then dy/dt is in grams per day. In dy/dt = ky, the k has to be in 1/day, so that the two sides match.",
        "Many situations have something coming in and something going out. Then the rate of change is the rate in minus the rate out. If water runs into a tank at 5 gallons per minute, and 2% of the W gallons in the tank leaks out each minute, then dW/dt = 5 − 0.02W.",
      ],
      "An equation about a rate, whose answer is a function.",
    ),
    section(
      "words",
      "From words to symbols",
      [
        table(
          "A phrase book",
          ["Words", "Symbols"],
          [
            ["the rate of change of P with respect to t", "dP/dt"],
            ["is proportional to P", "= kP"],
            ["is inversely proportional to P", "= k/P"],
            ["is proportional to the square of P", "= kP²"],
            ["is proportional to the product of A and B", "= kAB"],
            ["is proportional to the difference between H and 70", "= k(H − 70)"],
            ["decreases at a rate of ...", "a negative sign, if k > 0"],
          ],
        ),
        sort(
          "Match the sentence",
          "Which side of the equation does each sentence give?",
          ["ky", "kt", "k(A − y)"],
          [
            [
              "The rate of growth is proportional to the size of the population.",
              0,
              "The size is y.",
            ],
            [
              "The rate is proportional to the time that has passed.",
              1,
              "The time is t.",
            ],
            [
              "The rate is proportional to the amount that is still missing from A.",
              2,
              "What is missing is A − y.",
            ],
            [
              "Radioactive material decays at a rate proportional to the amount that is present.",
              0,
              "Here, k is negative.",
            ],
          ],
        ),
        [
          "Do not read ahead",
          "You are writing down a rate, and you do not have to solve anything yet. If the question asks only for the equation, stop when you have it.",
        ],
      ],
      "Rate, equals, constant, and the thing that it depends on.",
    ),
    section(
      "checking",
      "Check the sign with a number",
      [
        "Soup cools in a room at 70°F. Its rate of change is proportional to the difference between its temperature H and 70. Is it k(H − 70) or −k(H − 70)? Try a number. If H = 100, then H − 70 = 30. The soup is cooling, so the rate must be negative. With k > 0, the equation is dH/dt = −k(H − 70).",
        "Does it work for iced tea as well? If H = 40, then H − 70 = −30, and −k(−30) is positive. The tea warms up. One equation covers both.",
        order(
          "Write a model",
          "Put the steps in order.",
          [
            "Name the quantity and the independent variable, with units.",
            "Write the derivative on the left.",
            "Write what the rate depends on, on the right.",
            "Put in the constant of proportionality.",
            "Try a number to check the sign.",
          ],
          "The last step takes ten seconds and catches most of the mistakes.",
        ),
      ],
      "Put in a number, and see whether the sign makes sense.",
    ),
  ],
  terms: {
    "Differential equation":
      "An equation that relates a function to one or more of its derivatives.",
    "Constant of proportionality":
      "The constant k in a statement such as “y is proportional to x,” or y = kx.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Read the equation back",
      body: "A question gives dP/dt = 0.3P − 60, where P is the number of fish in a lake and t is in months.",
      transferQuestion: "Say in words what this model describes.",
      feedback:
        "The population grows at a rate of 30% of its size per month, and 60 fish are taken out each month. When P = 200, the two balance. Being able to read an equation back in words is the best test of whether you can write one.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
