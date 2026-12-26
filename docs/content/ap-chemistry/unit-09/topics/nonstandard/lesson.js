import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("9.10", {
  summary:
    "A battery dies when its reaction reaches equilibrium. On the way there, its voltage tells you how far it still has to go.",
  minutes: 8,
  learningGoals: [
    "9.10.A Explain the relationship between deviations from standard cell conditions and changes in the cell potential.",
  ],
  bigIdea: "The farther Q is from K, the larger the voltage. At Q = K, the voltage is 0.",
  context:
    "The voltages in the table are for 1.0 M solutions. Real cells are rarely like that, and they change as they run.",
  sections: [
    section(
      "q",
      "Compare Q with 1",
      [
        "At standard conditions, all concentrations are 1.0 M, so Q = 1, and the voltage is E°. For Zn + Cu²⁺ → Zn²⁺ + Cu, Q = [Zn²⁺]/[Cu²⁺].",
        "Raise [Cu²⁺], a reactant. Now Q < 1, and the reaction is farther from equilibrium. The voltage goes up. Raise [Zn²⁺], a product, and Q > 1. The voltage goes down.",
        sort(
          "What happens to the voltage of the Zn/Cu cell?",
          "Start from standard conditions.",
          ["Larger than E°", "Smaller than E°", "Equal to E°"],
          [
            ["[Cu²⁺] = 2.0 M and [Zn²⁺] = 1.0 M", 0, "Q = 0.5."],
            ["[Zn²⁺] = 2.0 M and [Cu²⁺] = 1.0 M", 1, "Q = 2."],
            ["Both are 0.50 M.", 2, "Q = 1."],
            ["The zinc electrode is made twice as large.", 2, "A solid is not in Q."],
          ],
        ),
        [
          "Not Le Châtelier",
          "His principle is for systems at equilibrium. A working cell is not at equilibrium, so explain with Q and K.",
        ],
      ],
      "Q below 1: more voltage. Q above 1: less.",
    ),
    section(
      "nernst",
      "The Nernst equation",
      [
        "The formula sheet gives E = E° − (RT/nF) ln Q. Use it to see which way the voltage changes. If Q < 1, ln Q is negative, and E > E°. If Q > 1, E < E°.",
        order(
          "Why does a battery run down?",
          "Put the events in order.",
          [
            "A new cell has a small Q.",
            "As it runs, reactants are used up and products form.",
            "Q grows toward K.",
            "The voltage becomes smaller.",
            "At Q = K, the voltage is 0, and the battery is dead.",
          ],
          "A dead battery is a system at equilibrium.",
        ),
        "The change is small at first. If Q is 10 in the Zn/Cu cell at 25°C, E falls only from 1.10 to 1.07 V. The big drop comes near the end.",
      ],
      "At equilibrium, no volts.",
    ),
    section(
      "concentration",
      "Two sides of the same metal",
      [
        "Put copper into 0.01 M Cu²⁺ on one side and into 1.0 M Cu²⁺ on the other. E° is 0, because the half-reactions are the same. But a small current flows. It makes the two concentrations more equal.",
        "On the dilute side, copper dissolves (oxidation, the anode). On the concentrated side, Cu²⁺ turns into copper (reduction, the cathode). This is a concentration cell.",
      ],
      "The current evens out the concentrations.",
    ),
  ],
  terms: {
    "Nernst equation":
      "E = E° − (RT/nF) ln Q, which gives the voltage of a cell when it is not at standard conditions.",
    "Concentration cell":
      "A cell with the same half-reaction on both sides but different concentrations.",
    "Dead battery": "A cell that has reached equilibrium, so that Q = K and E = 0.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Words before numbers",
      body: "The course description says that a calculation with the Nernst equation alone does not show understanding.",
      transferQuestion:
        "NaCl is added to the silver half-cell of a Zn/Ag cell, and AgCl precipitates. What happens to the voltage, and why?",
      feedback:
        "The voltage falls. Ag⁺ is a reactant in Zn + 2 Ag⁺ → Zn²⁺ + 2 Ag. When AgCl forms, [Ag⁺] falls, so Q rises and comes closer to K. The cell is closer to equilibrium, and its potential is smaller.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
