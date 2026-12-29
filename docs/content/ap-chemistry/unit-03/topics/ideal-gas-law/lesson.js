import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("3.4", {
  summary: "How pressure, volume, temperature, and amount of a gas are related.",
  minutes: 11,
  learningGoals: [
    "3.4.A Explain the relationship between the macroscopic properties of a sample of gas or mixture of gases using the ideal gas law.",
  ],
  bigIdea:
    "One equation, PV = nRT, describes nearly every gas under ordinary conditions. It does not matter which gas it is.",
  context:
    "Gas particles are far apart and hardly affect each other. That is why one equation works for all of them.",
  sections: [
    section(
      "the-law",
      "PV = nRT, in kelvins.",
      [
        "P is pressure in atmospheres, V is volume in liters, n is the number of moles, and T is temperature in kelvins. R is 0.08206 L·atm/(mol·K). The units of R tell you which units to use.",
        order(
          "How many moles are in 6.00 L of gas at 27°C and 2.05 atm?",
          "Put the steps in order.",
          [
            "Change the temperature to kelvins: 27 + 273 = 300 K",
            "Solve the equation for n: n = PV/RT",
            "Substitute: n = (2.05)(6.00)/(0.08206 × 300)",
            "Calculate: n = 0.500 mol",
          ],
          "Forgetting kelvins is the most common mistake. With 27 in place of 300, the answer would be 11 times too large.",
        ),
        "When only some quantities change, compare before and after: P₁V₁/(n₁T₁) = P₂V₂/(n₂T₂). Cross out whatever stays the same.",
      ],
      "Always change to kelvins first.",
    ),
    section(
      "relationships",
      "See what happens when one thing changes.",
      [
        graph(
          "Pressure and volume of 1.00 mol of gas",
          "A curve that falls from upper left to lower right and levels off. A slider changes the temperature. At a higher temperature the curve moves up and to the right.",
          [0, 60],
          [0, 5],
          {
            axisLabels: { x: "V (L)", y: "P (atm)" },
            ticks: { x: 10, y: 1 },
            sliders: [
              {
                name: "T",
                label: "Temperature (K)",
                min: 150,
                max: 600,
                step: 50,
                value: 300,
              },
            ],
            functions: [{ expr: "0.08206*T/x", domain: [1, 60] }],
          },
        ),
        "At a constant temperature, pressure and volume are inversely related. Double one, and the other is cut in half. At a constant pressure, volume is proportional to the kelvin temperature.",
        sort(
          "What happens?",
          "Each change is made to a sample of an ideal gas.",
          ["Pressure goes up", "Pressure goes down", "Pressure stays the same"],
          [
            [
              "The gas is heated in a rigid tank.",
              0,
              "V and n are constant, so P is proportional to T.",
            ],
            [
              "The volume doubles at a constant temperature.",
              1,
              "P and V are inversely related.",
            ],
            ["More gas is added to a rigid tank.", 0, "P is proportional to n."],
            [
              "Both the volume and the kelvin temperature double.",
              2,
              "The two changes cancel.",
            ],
          ],
        ),
      ],
      "P and V are inverse. P and T, V and T, and P and n go together.",
    ),
    section(
      "mixtures",
      "Each gas in a mixture acts alone.",
      [
        "In a mixture, each gas has a partial pressure, the pressure that it would have if it were alone in the container. The total pressure is the sum: P(total) = P(A) + P(B) + …",
        "The mole fraction of gas A is X(A) = moles of A ÷ total moles. Its partial pressure is P(A) = X(A) · P(total).",
        "A tank holds 2.0 mol of He and 6.0 mol of Ne at 4.0 atm. The mole fraction of He is 2.0/8.0 = 0.25, so its partial pressure is 0.25 × 4.0 = 1.0 atm. Neon has the other 3.0 atm.",
        [
          "Moles count, and mass does not",
          "Neon atoms are five times as heavy as helium atoms. That does not affect the pressure. Only the number of particles does.",
        ],
      ],
      "Share of the moles = share of the pressure.",
    ),
  ],
  terms: {
    "Ideal gas law":
      "PV = nRT, which relates the pressure, volume, amount, and temperature of a gas.",
    "Partial pressure": "The pressure of one gas in a mixture.",
    "Mole fraction": "The moles of one substance divided by the total moles.",
  },
  connections: [
    {
      type: "Lab",
      title: "Find a molar mass from a gas",
      body: "Weigh a sample of gas and measure its P, V, and T. PV = nRT gives the moles, and mass divided by moles gives the molar mass.",
      transferQuestion:
        "0.500 mol of an unknown gas has a mass of 22.0 g. What is its molar mass, and which common gas could it be?",
      feedback: "22.0 g ÷ 0.500 mol = 44.0 g/mol, which matches CO₂.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
