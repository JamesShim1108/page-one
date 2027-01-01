import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.3", {
  summary:
    "How birth rates, death rates, and resources determine population growth, and how to use the exponential model.",
  minutes: 7,
  learningGoals: [
    "8.3.A Describe factors that influence growth dynamics of populations.",
  ],
  bigIdea:
    "When nothing limits a population, each new individual adds to the growth, and the curve bends upward.",
  context:
    "A population is a group of one species in one place. In this lesson, it has everything that it wants.",
  sections: [
    section(
      "count",
      "Births and deaths",
      [
        "dN/dt means the change in the size of a population over time. If no one enters or leaves, there are only two things to count.",
        table(
          "dN/dt = B − D",
          ["Population", "Births per year", "Deaths per year", "dN/dt"],
          [
            ["500 deer", "80", "65", "+15"],
            ["500 deer after a hard winter", "80", "130", "−50"],
            ["500 deer in a good balance", "70", "70", "0"],
          ],
        ),
        "Do not read dN/dt as the size of the population. It is how fast the size is changing. A population of a million can have a dN/dt of zero.",
      ],
      "Positive grows, negative shrinks, and zero stays.",
    ),
    section(
      "exponential",
      "No limits",
      [
        "In a new place with plenty of food, a population grows at its maximum rate, rmax. Then dN/dt = rmax N. The rate for each individual stays the same. But as N rises, there are more individuals to reproduce, and the population grows faster and faster. On a graph, this looks like the letter J.",
        "Suppose that 2,000 bacteria have rmax = 0.4 per hour. At this moment, dN/dt = 0.4 × 2,000 = 800 bacteria per hour. When there are 20,000, it will be 8,000.",
        sort(
          "Is it likely to grow exponentially?",
          "Sort each population.",
          ["Yes, for now", "No"],
          [
            ["A few bacteria in a flask of fresh food", 0, "Nothing limits them yet."],
            [
              "Rabbits brought to a grassy island with no predators",
              0,
              "There is food, space, and no enemy.",
            ],
            [
              "Deer in a forest where food runs out every winter",
              1,
              "The food sets a limit.",
            ],
            ["Trees in an old, crowded forest", 1, "They compete for light and space."],
          ],
        ),
      ],
      "Same rate for each, more of them, faster growth.",
    ),
    section(
      "graph",
      "Draw it well",
      [
        table(
          "Yeast in fresh sugar water (hypothetical data)",
          ["Hours", "Cells (millions per mL)"],
          [
            ["0", "10"],
            ["2", "32"],
            ["4", "100"],
            ["6", "210"],
            ["8", "340"],
          ],
        ),
        order(
          "Make a graph that earns every point",
          "Put the steps in order.",
          [
            "Decide which variable goes on which axis.",
            "Label both axes, with units.",
            "Choose an even scale that fits all of the data.",
            "Plot the points, with error bars if you have them.",
            "Join the points or draw a trend line.",
          ],
          "Time goes on the x-axis. Points are lost for missing units more often than for wrong dots.",
        ),
        "The mean rate between two times is the change in N divided by the change in time. From hour 4 to hour 8: (340 − 100) ÷ 4 = 60 million cells per mL per hour.",
      ],
      "Axes, units, scale, points, line.",
    ),
  ],
  terms: {
    Population: "A group of individuals of one species that live in one area.",
    "Exponential growth":
      "Growth at a constant rate per individual, which gives a J-shaped curve.",
    rmax: "The highest possible rate of growth for each individual in a population.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Units tell you what you found",
      body: "You work out that 0.4 × 2,000 = 800.",
      transferQuestion: "Is it 800 bacteria, or something else?",
      feedback:
        "It is 800 bacteria per hour. dN/dt is a rate. If you write “800 bacteria,” a reader cannot tell whether you have found the size of the population or how fast it is growing.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
