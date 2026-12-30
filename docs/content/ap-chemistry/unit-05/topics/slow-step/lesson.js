import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.8", {
  summary: "How the rate-limiting step determines the rate law of a mechanism.",
  minutes: 6,
  learningGoals: [
    "5.8.A Identify the rate law for a reaction from a mechanism in which the first step is rate limiting.",
  ],
  bigIdea:
    "When the first step is the slow one, its rate law is the rate law of the whole reaction.",
  context:
    "A mechanism makes a prediction about the rate law. If the first step is slow, the prediction is easy to find.",
  sections: [
    section(
      "bottleneck",
      "The bottleneck",
      [
        "One person washes dishes, and another dries them. Washing takes a minute for each plate, and drying takes five seconds. How many plates are finished in an hour? About 60. The person who dries spends most of the hour waiting.",
        "In a mechanism, the slowest step is called the rate-determining step. The steps after it have to wait for it.",
      ],
      "The slow step sets the pace.",
    ),
    section(
      "predict",
      "Write the rate law of the slow step",
      [
        table(
          "NO₂ + CO → NO + CO₂",
          ["Step", "Equation", "Speed"],
          [
            ["1", "NO₂ + NO₂ → NO₃ + NO", "slow"],
            ["2", "NO₃ + CO → NO₂ + CO₂", "fast"],
          ],
        ),
        "The slow step is elementary, so its coefficients give the orders: rate = k[NO₂]². CO is not in the rate law, although it is a reactant. It takes part only after the slow step.",
        order(
          "Test this mechanism against data",
          "Put the steps in order.",
          [
            "Add the steps, and check the overall equation.",
            "Find the slow step.",
            "Write its rate law from its reactants: k[NO₂]².",
            "Compare with the rate law from experiment.",
            "If they match, the mechanism is possible. If not, it is wrong.",
          ],
          "A match does not prove the mechanism. Another one could predict the same rate law.",
        ),
      ],
      "Reactants of the slow step go into the rate law.",
    ),
    section(
      "meaning",
      "Read a rate law backward",
      [
        sort(
          "Experiment: rate = k[A][B]. Is the mechanism possible?",
          "The first step is slow in each one.",
          ["Possible", "Not possible"],
          [
            ["Slow step: A + B → X", 0, "It predicts k[A][B]."],
            ["Slow step: A + A → X + Y", 1, "It predicts k[A]²."],
            ["Slow step: B → X + Y", 1, "It predicts k[B]."],
            [
              "Slow step: A + B → X, and then X + A → C",
              0,
              "Only the slow step counts. The second A comes later.",
            ],
          ],
        ),
        [
          "Zeroth order in a reactant",
          "If a reactant does not appear in the rate law, it does not take part in the slow step or in any step before it.",
        ],
      ],
      "The rate law shows who is in the slow step.",
    ),
  ],
  terms: {
    "Rate-determining step":
      "The slowest step of a mechanism, which sets the rate of the whole reaction. It is also called the rate-limiting step.",
    "Predicted rate law":
      "The rate law that a mechanism implies. It has to match the experimental one.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Speed up the right step",
      body: "In the mechanism above, a student adds more CO to make the reaction faster.",
      transferQuestion: "Will it work?",
      feedback:
        "No. CO reacts only in the fast second step. The rate is k[NO₂]², so more CO makes no difference. To speed the reaction up, raise [NO₂] or the temperature.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
