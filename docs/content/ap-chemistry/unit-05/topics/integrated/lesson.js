import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.3", {
  summary:
    "Watch one reaction from start to finish, draw three graphs, and look for the straight one.",
  minutes: 9,
  learningGoals: [
    "5.3.A Identify the rate law expression of a chemical reaction using data that show how the concentrations of reaction species change over time.",
  ],
  bigIdea:
    "Zeroth order: [A] is linear. First order: ln[A] is linear. Second order: 1/[A] is linear.",
  context:
    "In the last topic, you needed several trials. If you follow the concentration over time, one trial is enough.",
  sections: [
    section(
      "plots",
      "Look for the straight line",
      [
        graph(
          "For this reaction, ln[A] against time is a straight line",
          "Six points for ln[A] at times 0, 10, 20, 30, 40, and 50 seconds fall on a straight line that goes down from 0 to −2.3.",
          [0, 55],
          [-2.6, 0.3],
          {
            height: 260,
            ticks: { x: 10, y: 0.5 },
            axisLabels: { x: "s", y: "ln[A]" },
            functions: [{ expr: "-0.046x", domain: [0, 54] }],
            points: [
              { at: [0, 0] },
              { at: [10, -0.46] },
              { at: [20, -0.92] },
              { at: [30, -1.38] },
              { at: [40, -1.84] },
              { at: [50, -2.3] },
            ],
          },
        ),
        table(
          "Three orders, three straight lines",
          ["Order", "Straight-line plot", "Slope"],
          [
            ["0", "[A] against t", "−k"],
            ["1", "ln[A] against t", "−k"],
            ["2", "1/[A] against t", "k"],
          ],
        ),
        "Here ln[A] is straight, so the reaction is first order in A. The slope is −0.046 s⁻¹, so k = 0.046 s⁻¹.",
      ],
      "The straight graph names the order.",
    ),
    section(
      "equations",
      "How much is left?",
      [
        "The formula sheet gives three equations. For first order, ln[A]ₜ − ln[A]₀ = −kt. For second order, 1/[A]ₜ − 1/[A]₀ = kt. For zeroth order, [A]ₜ − [A]₀ = −kt.",
        order(
          "A first-order reaction has k = 0.10 min⁻¹ and [A]₀ = 0.80 M. Find [A] after 12 minutes",
          "Put the steps in order.",
          [
            "Choose the equation: ln[A]ₜ = ln[A]₀ − kt.",
            "Put in the numbers: ln(0.80) − (0.10)(12).",
            "Calculate: −0.22 − 1.20 = −1.42.",
            "Undo the logarithm: e^(−1.42).",
            "Round: 0.24 M.",
          ],
          "The answer must be less than 0.80 M. It is.",
        ),
      ],
      "Pick the equation that fits the order.",
    ),
    section(
      "half-life",
      "Half, and half again",
      [
        "The half-life is the time in which half of a reactant is used up. For a first-order reaction, it is always the same: t₁/₂ = 0.693/k. It does not matter how much you start with.",
        "Radioactive decay is first order. If a sample has a half-life of 8 days, half is left after 8 days, a quarter after 16, and an eighth after 24.",
        sort(
          "How much is left?",
          "The half-life is 20 minutes, and you start with 80 mg.",
          ["40 mg", "20 mg", "10 mg"],
          [
            ["After 20 minutes", 0, "One half-life."],
            ["After 40 minutes", 1, "Two half-lives: 80 → 40 → 20."],
            ["After 1 hour", 2, "Three half-lives."],
            ["After two half-lives", 1, "One quarter is left."],
          ],
        ),
        [
          "A constant half-life is a clue",
          "If the time to go from 0.80 M to 0.40 M is the same as the time from 0.40 M to 0.20 M, the reaction is first order.",
        ],
      ],
      "First order: the half-life never changes.",
    ),
  ],
  terms: {
    "Integrated rate law": "An equation that gives the concentration at any time.",
    "Half-life":
      "The time in which half of a reactant is used up. For first order, t₁/₂ = 0.693/k.",
    "First-order reaction":
      "A reaction whose rate is proportional to one concentration. A graph of ln[A] against time is a straight line.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Read the slope with its unit",
      body: "A graph of 1/[NO₂] against time is a straight line with a slope of 0.54.",
      transferQuestion: "What are the order and the value of k, with units?",
      feedback:
        "It is second order, and k = 0.54 M⁻¹s⁻¹. The vertical axis is in M⁻¹ and the horizontal axis is in seconds, so the slope is in M⁻¹s⁻¹.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
