import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.10", {
  summary:
    "Two buffers can have the same pH and yet very different strength. It depends on how much is in the tank.",
  minutes: 5,
  learningGoals: [
    "8.10.A Explain the relationship between the buffer capacity of a solution and the relative concentrations of the conjugate acid and conjugate base components of the solution.",
  ],
  bigIdea: "The ratio sets the pH. The amounts set the capacity.",
  context:
    "Henderson-Hasselbalch looks only at a ratio. This topic looks at the size of the numbers.",
  sections: [
    section(
      "amount",
      "Same pH, different capacity",
      [
        table(
          "Two acetate buffers",
          ["Buffer", "[HA]", "[A⁻]", "pH", "Capacity"],
          [
            ["1", "0.10 M", "0.10 M", "4.74", "smaller"],
            ["2", "1.0 M", "1.0 M", "4.74", "larger"],
          ],
        ),
        "Both have the ratio 1, so both have a pH of 4.74. But buffer 2 has ten times as much of each partner in every liter. It can react with ten times as much added acid or base before it runs out.",
        sort(
          "What changes?",
          "You start with a buffer of 0.20 M HA and 0.20 M A⁻.",
          ["Only the capacity", "Only the pH", "Both"],
          [
            [
              "You use 0.40 M of each.",
              0,
              "The ratio is still 1, and there is more of both.",
            ],
            [
              "You add water until the volume doubles.",
              0,
              "The ratio stays the same, and both become more dilute.",
            ],
            [
              "You use another acid with a different pKa, also 0.20 M of each.",
              1,
              "The amounts are the same, but pKa is not.",
            ],
            [
              "You use 0.40 M A⁻ and 0.20 M HA.",
              2,
              "The ratio changes, and there is more base to react with acid.",
            ],
          ],
        ),
      ],
      "Ratio for pH, amount for capacity.",
    ),
    section(
      "lopsided",
      "Ready for one side",
      [
        "A buffer with more HA than A⁻ can take more added base than added acid. Your blood is the other way around. It has about 20 times as much HCO₃⁻ as H₂CO₃, because the body makes much more acid than base.",
        order(
          "Which buffer can take the most added OH⁻?",
          "Rank them from most to least. The volumes are equal.",
          [
            "0.50 M HA and 0.10 M A⁻",
            "0.30 M HA and 0.30 M A⁻",
            "0.10 M HA and 0.50 M A⁻",
            "0.05 M HA and 0.05 M A⁻",
          ],
          "OH⁻ reacts with HA, so look only at [HA].",
        ),
      ],
      "HA stands against base, and A⁻ against acid.",
    ),
  ],
  terms: {
    "Buffer capacity":
      "The amount of acid or base that a buffer can react with before its pH changes a lot.",
    "Concentrated buffer":
      "A buffer with large amounts of both partners in each liter, so its capacity is large.",
  },
  connections: [
    {
      type: "Connection",
      title: "Where capacity is lowest",
      body: "Look back at the titration curve in Topic 8.5.",
      transferQuestion:
        "In which part of the curve does the solution resist changes in pH the best, and in which part the least?",
      feedback:
        "It resists best near the half-equivalence point, where the curve is flattest and HA and A⁻ are equal. It resists least at the equivalence point, where the curve is steepest and no HA is left.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
