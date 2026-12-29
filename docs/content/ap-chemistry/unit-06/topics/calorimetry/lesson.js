import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.4", {
  summary:
    "Weigh it, warm it, read the thermometer. With one short equation, you can count joules.",
  minutes: 9,
  learningGoals: [
    "6.4.A Calculate the heat q absorbed or released by a system undergoing heating/cooling based on the amount of the substance, the heat capacity, and the change in temperature.",
  ],
  bigIdea: "q = mcΔT, and the heat lost by one part is gained by the other.",
  context:
    "This is the topic with the most calculations in the unit. The hard part is the signs.",
  sections: [
    section(
      "equation",
      "Mass, specific heat, change in temperature",
      [
        "The specific heat, c, is the energy that warms 1 g of a substance by 1°C. For water, it is 4.18 J/(g·°C), which is very high. For iron, it is 0.449.",
        "So q = mcΔT. To warm 50.0 g of water from 20.0 to 30.0°C, you need 50.0 × 4.18 × 10.0 = 2,090 J, or 2.09 kJ.",
        table(
          "Specific heats, in J/(g·°C)",
          ["Substance", "c"],
          [
            ["Water", "4.18"],
            ["Aluminum", "0.897"],
            ["Iron", "0.449"],
            ["Copper", "0.385"],
          ],
        ),
        [
          "Small c, big change",
          "Give the same energy to 10 g of each substance, and copper warms up the most. Water warms up the least.",
        ],
      ],
      "q = mcΔT.",
    ),
    section(
      "mixing",
      "What one loses, the other gains",
      [
        "Energy is conserved. If no heat escapes, q(metal) = −q(water).",
        order(
          "A 50.0 g piece of metal at 100.0°C goes into 100.0 g of water at 20.0°C. Both end at 24.0°C. Find c",
          "Put the steps in order.",
          [
            "Find the heat gained by the water: 100.0 × 4.18 × 4.0 = 1,672 J.",
            "So the metal lost 1,672 J.",
            "Find the change for the metal: 100.0 − 24.0 = 76.0°C.",
            "Solve for c: 1,672 ÷ (50.0 × 76.0).",
            "Write the answer: 0.44 J/(g·°C). It could be iron.",
          ],
          "Each part has its own mass and its own change in temperature.",
        ),
      ],
      "Two objects, one amount of heat.",
    ),
    section(
      "reaction",
      "Measure a reaction in a cup",
      [
        "A coffee-cup calorimeter is a foam cup with a thermometer. Let a reaction happen in the solution. The solution is the surroundings, so q(reaction) = −q(solution).",
        "When 4.00 g of NaOH dissolves in 100.0 g of water, the temperature rises from 22.0 to 31.8°C. The solution has a mass of 104.0 g. It gains 104.0 × 4.18 × 9.8 = 4,260 J. So the dissolving releases 4.26 kJ, and q is −4.26 kJ for 0.100 mol, or −42.6 kJ/mol.",
        sort(
          "What goes wrong?",
          "Real cups are not perfect.",
          ["The calculated heat is too small", "The calculated heat is too large"],
          [
            [
              "Heat escapes through an open top.",
              0,
              "The temperature rises less than it should.",
            ],
            ["The thermometer reads ΔT too high by 1°C.", 1, "q is proportional to ΔT."],
            [
              "The mass of the solid is left out of m.",
              0,
              "The mass in the equation is too small.",
            ],
            [
              "The cup itself is warmed, and this is ignored.",
              0,
              "Some of the energy went into the cup.",
            ],
          ],
        ),
      ],
      "The solution’s heat, with the sign changed.",
    ),
  ],
  terms: {
    "Specific heat capacity":
      "The energy that raises the temperature of 1 g of a substance by 1°C.",
    "Molar heat capacity":
      "The energy that raises the temperature of 1 mol of a substance by 1°C.",
    Calorimetry: "Measuring heat by the change in temperature that it causes.",
    "First law of thermodynamics":
      "Energy is conserved: it is transferred but not created or destroyed.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Three common slips",
      body: "Before you leave a calorimetry problem, check three things.",
      transferQuestion: "What would you check?",
      feedback:
        "The mass is the total mass of the solution. The sign of q for the reaction is the opposite of the sign for the solution. And ΔH in kJ/mol is q in kilojoules divided by moles, not grams.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
