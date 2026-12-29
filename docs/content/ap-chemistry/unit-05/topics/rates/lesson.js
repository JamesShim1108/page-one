import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("5.1", {
  summary:
    "Chemistry tells you what a reaction makes. Kinetics tells you how long you will have to wait.",
  minutes: 7,
  learningGoals: [
    "5.1.A Explain the relationship between the rate of a chemical reaction and experimental parameters.",
  ],
  bigIdea:
    "Rate is the change in concentration divided by time, and the coefficients link the rates of all the substances.",
  context: "In Unit 4, a reaction simply happened. Now watch the clock.",
  sections: [
    section(
      "measure",
      "Change over time",
      [
        graph(
          "2 N₂O₅ → 4 NO₂ + O₂",
          "Concentration against time for three substances. N₂O₅ starts at 1.0 M and falls, quickly at first and then slowly. NO₂ starts at 0 and rises toward 2.0 M. O₂ starts at 0 and rises toward 0.5 M.",
          [0, 12],
          [0, 2.1],
          {
            height: 290,
            ticks: { x: 2, y: 0.5 },
            axisLabels: { x: "min", y: "M" },
            functions: [
              { expr: "exp(-0.3x)", label: "N₂O₅", labelAt: 1.1 },
              {
                expr: "2 - 2exp(-0.3x)",
                color: 2,
                label: "NO₂",
                labelAt: 5,
                labelPosition: "nw",
              },
              { expr: "0.5 - 0.5exp(-0.3x)", color: 4, label: "O₂", labelAt: 9 },
            ],
          },
        ),
        "The rate of a reaction is a change in concentration divided by the time that it takes. Its unit is M/s, or M/min for a slow reaction. On this graph, the rate is the steepness of a curve.",
        "All three curves are steep at the start and level off later. The reaction slows down because its reactant is being used up.",
      ],
      "Steep curve, fast reaction.",
    ),
    section(
      "coefficients",
      "Not everything changes at the same rate",
      [
        "For every 2 mol of N₂O₅ that are used, 4 mol of NO₂ appear. So NO₂ forms twice as fast as N₂O₅ disappears, and O₂ forms half as fast.",
        order(
          "N₂O₅ disappears at 0.20 M/min. How fast does NO₂ form?",
          "Put the steps in order.",
          [
            "Write the balanced equation: 2 N₂O₅ → 4 NO₂ + O₂.",
            "Take the mole ratio: 4 NO₂ to 2 N₂O₅.",
            "Multiply: 0.20 × 4/2.",
            "Write the answer with its unit: 0.40 M/min.",
          ],
          "It is the same mole ratio that you used in stoichiometry.",
        ),
        [
          "Watch the minus sign",
          "A reactant’s concentration goes down, so its change is negative. A rate is given as a positive number, so put a minus sign in front: rate of disappearance = −Δ[N₂O₅]/Δt.",
        ],
      ],
      "Use the mole ratio.",
    ),
    section(
      "factors",
      "What makes a reaction faster?",
      [
        "Particles have to collide in order to react. Anything that causes more collisions, or harder ones, speeds the reaction up.",
        sort(
          "What was changed?",
          "Each change makes a reaction faster.",
          ["Concentration", "Temperature", "Surface area", "Catalyst"],
          [
            [
              "Using 6 M acid in place of 1 M acid",
              0,
              "There are more acid particles in each liter.",
            ],
            ["Heating the flask to 50°C", 1, "The particles move faster and hit harder."],
            ["Grinding a tablet into powder", 2, "More of the solid touches the liquid."],
            [
              "Adding a pinch of MnO₂ to H₂O₂, and getting the MnO₂ back at the end",
              3,
              "It speeds up the reaction and is not used up.",
            ],
          ],
        ),
      ],
      "More collisions, or better ones.",
    ),
  ],
  terms: {
    "Reaction rate":
      "The change in concentration of a reactant or product divided by time.",
    Kinetics: "The study of how fast reactions happen, and why.",
    "Surface area":
      "The amount of a solid that is exposed. Grinding a solid increases it.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Explain with particles",
      body: "“The reaction is faster because it is hotter” earns nothing. Say what the particles do.",
      transferQuestion:
        "Why does powdered zinc react with acid faster than a lump of zinc with the same mass?",
      feedback:
        "The powder has more surface area, so more zinc atoms are exposed. H⁺ ions collide with zinc atoms more often, and the rate is higher.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
