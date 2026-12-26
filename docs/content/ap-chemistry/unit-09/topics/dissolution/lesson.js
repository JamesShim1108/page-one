import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("9.6", {
  summary:
    "Why does salt dissolve and chalk does not? Add up three small energy changes, and then count the freedom that is gained and lost.",
  minutes: 6,
  learningGoals: [
    "9.6.A Explain the relationship between the solubility of a salt and changes in the enthalpy and entropy that occur in the dissolution process.",
  ],
  bigIdea:
    "ΔG° of dissolving depends on three steps, and each one has an enthalpy part and an entropy part.",
  context:
    "In Topic 6.1, you looked at the heat of dissolving. Entropy completes the picture.",
  sections: [
    section(
      "steps",
      "Three things happen",
      [
        table(
          "What each step does",
          ["Step", "ΔH", "ΔS"],
          [
            [
              "Ions leave the solid",
              "+ (attractions are overcome)",
              "+ (ions are free to move)",
            ],
            [
              "Water molecules move apart to make room",
              "+ (hydrogen bonds are overcome)",
              "small",
            ],
            [
              "Water gathers around the ions",
              "− (new attractions form)",
              "− (water is held in place)",
            ],
          ],
        ),
        "The enthalpy terms almost cancel, and so do the entropy terms. That is why it is hard to predict from the formula alone whether a salt will dissolve.",
        sort(
          "Does it help the salt to dissolve?",
          "A negative ΔH or a positive ΔS helps.",
          ["Helps", "Works against it"],
          [
            [
              "Strong attraction between water and the ions",
              0,
              "It makes ΔH more negative.",
            ],
            [
              "Strong attraction between the ions in the solid",
              1,
              "It makes ΔH more positive.",
            ],
            [
              "Ions that spread through the solution",
              0,
              "Matter is more dispersed, so ΔS is positive.",
            ],
            [
              "Many water molecules held tightly by each ion",
              1,
              "This lowers their freedom, so ΔS is negative.",
            ],
          ],
        ),
      ],
      "Apart, make room, surround.",
    ),
    section(
      "result",
      "Putting it together",
      [
        "NaCl dissolves although ΔH° is slightly positive, +3.9 kJ/mol. ΔS° is positive, +43 J/(mol·K), so TΔS° at 298 K is 12.8 kJ/mol. ΔG° is 3.9 − 12.8 = −8.9 kJ/mol, and salt is very soluble.",
        order(
          "Explain why CaCO₃ is not very soluble",
          "Put the ideas in order.",
          [
            "Ca²⁺ and CO₃²⁻ have charges of 2+ and 2−.",
            "They attract water molecules strongly and hold them in place.",
            "The order of the water makes ΔS° of dissolving negative.",
            "So −TΔS° is positive, and ΔG° is positive.",
            "Ksp is much less than 1.",
          ],
          "For ions with a high charge, the water that they hold can matter more than the ions that are set free.",
        ),
      ],
      "ΔG° decides, not ΔH° alone.",
    ),
  ],
  terms: {
    Dissolution: "The process in which a substance dissolves.",
    "Hydration shell": "The water molecules that surround an ion in solution.",
  },
  connections: [
    {
      type: "Connection",
      title: "From ΔG° to Ksp",
      body: "ΔG° of dissolving and Ksp are linked by ΔG° = −RT ln K.",
      transferQuestion:
        "AgCl has Ksp = 1.8 × 10⁻¹⁰ at 298 K. What is the sign of ΔG°, and what does it mean?",
      feedback:
        "Positive, because K < 1. (The value is +55.6 kJ/mol.) At equilibrium, most of the AgCl stays as a solid.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
