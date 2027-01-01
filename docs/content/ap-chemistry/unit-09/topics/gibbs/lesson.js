import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("9.3", {
  summary:
    "How to use Gibbs free energy to determine whether a process is thermodynamically favored.",
  minutes: 10,
  learningGoals: [
    "9.3.A Explain whether a physical or chemical process is thermodynamically favored based on an evaluation of ΔG°.",
  ],
  bigIdea:
    "ΔG° = ΔH° − TΔS°. If ΔG° is negative, the process is thermodynamically favored.",
  context:
    "You have two numbers for a reaction, ΔH° and ΔS°. This topic puts them into one.",
  sections: [
    section(
      "equation",
      "One number to decide",
      [
        "The Gibbs free energy change is ΔG° = ΔH° − TΔS°, with T in kelvins. If ΔG° < 0, the process is thermodynamically favored: it can go by itself, with no energy from outside. If ΔG° > 0, it is not.",
        "Releasing energy helps (ΔH° < 0). Spreading out helps (ΔS° > 0).",
        order(
          "Is N₂ + 3 H₂ → 2 NH₃ favored at 298 K? ΔH° = −92.2 kJ/mol, ΔS° = −198.7 J/(mol·K)",
          "Put the steps in order.",
          [
            "Change the units of ΔS°: −0.1987 kJ/(mol·K).",
            "Multiply by T: 298 × (−0.1987) = −59.2 kJ/mol.",
            "Subtract: −92.2 − (−59.2).",
            "ΔG° = −33.0 kJ/mol. It is negative, so the reaction is favored.",
          ],
          "If you forget to change joules into kilojoules, you get a huge and wrong number.",
        ),
        [
          "An old word",
          "Older books say “spontaneous.” That sounds like “sudden,” and it is misleading. A favored reaction may take a million years.",
        ],
      ],
      "Negative ΔG°: favored.",
    ),
    section(
      "signs",
      "Four combinations",
      [
        table(
          "When is ΔG° negative?",
          ["ΔH°", "ΔS°", "Favored at…"],
          [
            ["−", "+", "all temperatures"],
            ["+", "−", "no temperature"],
            ["+", "+", "high temperatures"],
            ["−", "−", "low temperatures"],
          ],
        ),
        sort(
          "When is it favored?",
          "Use the signs only.",
          ["Always", "Never", "High T", "Low T"],
          [
            ["Ice melting: ΔH° > 0, ΔS° > 0", 2, "It melts above 0°C."],
            ["Water freezing: ΔH° < 0, ΔS° < 0", 3, "It freezes below 0°C."],
            ["2 H₂O₂ → 2 H₂O + O₂: ΔH° < 0, ΔS° > 0", 0, "Both help."],
            ["3 O₂ → 2 O₃: ΔH° > 0, ΔS° < 0", 1, "Neither one helps."],
          ],
        ),
        graph(
          "ΔG° against temperature for two reactions",
          "Two straight lines. One starts at −92 at 0 K and rises, crossing zero near 464 K. The other starts at 178 and falls, crossing zero near 1,110 K. Below the horizontal axis, a reaction is favored.",
          [0, 1300],
          [-120, 200],
          {
            height: 290,
            ticks: { x: 200, y: 40 },
            axisLabels: { x: "K", y: "kJ/mol" },
            interactive: false,
            functions: [
              {
                expr: "-92.2 + 0.1987x",
                label: "N₂ + 3 H₂ → 2 NH₃",
                labelAt: 330,
                labelPosition: "se",
              },
              {
                expr: "178.3 - 0.1605x",
                color: 3,
                label: "CaCO₃ → CaO + CO₂",
                labelAt: 180,
                labelPosition: "ne",
              },
            ],
            points: [{ at: [464, 0] }, { at: [1111, 0] }],
          },
        ),
      ],
      "Same signs: temperature decides.",
    ),
    section(
      "cross",
      "The temperature where it turns",
      [
        "If ΔH° and ΔS° have the same sign, there is a temperature at which ΔG° = 0. Set 0 = ΔH° − TΔS°, and T = ΔH°/ΔS°. For CaCO₃, it is 178.3/0.1605 = 1,111 K. Lime kilns have to be hotter than about 840°C.",
        "You can also use a table: ΔG° = ΣΔG°f(products) − ΣΔG°f(reactants). This works only at 25°C, the temperature of the table. As with enthalpy, the value for an element is 0.",
      ],
      "T = ΔH°/ΔS°.",
    ),
  ],
  terms: {
    "Gibbs free energy":
      "G, a quantity that combines enthalpy and entropy. ΔG° = ΔH° − TΔS°.",
    "Thermodynamically favored":
      "Having ΔG° < 0. It is the modern word for “spontaneous.”",
    "Standard conditions":
      "Pure substances, 1.0 M solutions, and gases at 1 atm or 1 bar.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Which one drives it?",
      body: "Dissolving NH₄NO₃ absorbs heat, and it still happens at room temperature.",
      transferQuestion: "Which quantity makes it favored, ΔH° or ΔS°?",
      feedback:
        "ΔS°. ΔH° is positive, so it works against the process. ΔG° is negative only because ΔS° is positive, and TΔS° is larger than ΔH°.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
