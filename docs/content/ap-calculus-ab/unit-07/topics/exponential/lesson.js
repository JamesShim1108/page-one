import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("7.8", {
  summary:
    "“The more there is, the faster it grows.” One sentence, one equation, and one function.",
  minutes: 9,
  learningGoals: [
    "FUN-7.F Interpret the meaning of a differential equation and its variables in context.",
    "FUN-7.G Determine general and particular solutions for problems involving differential equations in context.",
  ],
  bigIdea: "If the rate of change is proportional to the amount, the amount is y₀e^(kt).",
  context:
    "You have solved this equation already. It comes up so often that it is worth knowing by heart.",
  sections: [
    section(
      "model",
      "dy/dt = ky",
      [
        "Separate and integrate dy/dt = ky, and you get y = Ce^(kt). At t = 0, y = C, so C is the starting amount: y = y₀e^(kt).",
        graph(
          "y = 3e^(kt)",
          "An exponential curve that starts at (0, 3). A slider changes k from −1 to 1. When k is positive the curve rises, when it is zero the curve is flat, and when it is negative the curve falls toward zero.",
          [-0.4, 5],
          [-0.6, 9],
          {
            height: 280,
            ticks: { x: 1, y: 1 },
            axisLabels: { x: "t", y: "y" },
            functions: [{ expr: "3*e^(k*x)", domain: [0, 5] }],
            points: [{ at: [0, 3], label: "(0, 3)", position: "ne" }],
            sliders: [
              { name: "k", min: -1, max: 1, step: 0.1, value: 0.3, label: "Rate k" },
            ],
          },
        ),
        "In equal times, the amount is multiplied by equal factors. If a culture goes from 100 to 300 cells in 4 hours, it goes from 300 to 900 in the next 4. You do not need k to answer that.",
      ],
      "Starting amount in front, k in the exponent.",
    ),
    section(
      "half-life",
      "Doubling and halving",
      [
        "How long does it take for y to double? Set 2y₀ = y₀e^(kt). The starting amount cancels: 2 = e^(kt), so t = (ln 2)/k. For decay, the half-life is (ln 2)/|k|. Neither one depends on how much there was at the start.",
        table(
          "Find k, or find the time",
          ["You know", "You get"],
          [
            ["It doubles every 6 years.", "k = (ln 2)/6"],
            ["Its half-life is 30 years.", "k = −(ln 2)/30"],
            ["dy/dt = −0.02y", "a half-life of (ln 2)/0.02 ≈ 34.7"],
            ["It triples in 4 hours.", "k = (ln 3)/4"],
          ],
        ),
        sort(
          "Is it exponential?",
          "Does the quantity satisfy dy/dt = ky?",
          ["Yes", "No"],
          [
            [
              "Money that earns 4% per year, added continuously",
              0,
              "The rate is 4% of what is there.",
            ],
            [
              "A candle that burns down 2 centimeters each hour",
              1,
              "The rate is constant, so its height is linear.",
            ],
            ["A radioactive element", 0, "The more there is, the faster it decays."],
            [
              "The distance that a dropped stone falls",
              1,
              "Its speed grows with time and not with distance.",
            ],
          ],
        ),
      ],
      "(ln 2) over the rate.",
    ),
    section(
      "cooling",
      "When it settles somewhere else",
      [
        "Tea does not cool to zero. It cools to the temperature of the room. In dH/dt = −k(H − 20), the quantity that decays is H − 20, the difference. So H − 20 = 70e^(−kt) if the tea starts at 90, and H = 20 + 70e^(−kt).",
        "Think about the difference. If the tea goes from 90 to 55 degrees in 10 minutes, the difference goes from 70 to 35. It has halved. In the next 10 minutes, it halves again, to 17.5. The tea is then at 37.5 degrees.",
        order(
          "Find a temperature after 20 minutes",
          "Put the steps in order.",
          [
            "Subtract the room’s temperature to get the difference.",
            "Find the factor by which the difference changes in 10 minutes.",
            "Use the factor again for the next 10 minutes.",
            "Add the room’s temperature back.",
          ],
          "Work with the difference. The tea’s own temperature does not halve.",
        ),
      ],
      "The difference decays exponentially.",
    ),
  ],
  terms: {
    "Exponential growth and decay":
      "Change in which the rate is proportional to the amount: dy/dt = ky.",
    "Half-life": "The time that it takes for a decaying quantity to fall to half.",
  },
  connections: [
    {
      type: "Real world",
      title: "Dating old wood",
      body: "Carbon-14 has a half-life of about 5,730 years. A piece of wood has 30% of the carbon-14 that living wood has.",
      transferQuestion: "Write an expression for its age, and say roughly how old it is.",
      feedback:
        "0.30 = e^(−(ln 2)t/5,730), so t = 5,730 · ln(1/0.30)/ln 2, or about 9,950 years. Check: one half-life leaves 50% and two leave 25%, so the answer must be a little less than 11,460.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
