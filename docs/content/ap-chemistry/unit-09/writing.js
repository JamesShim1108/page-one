// Free-response practice in the AP Chemistry format: one long question and one short one.
// Data are made up unless a source is given.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(9, 1, {
    title: "A copper and lead cell",
    headline:
      "Set up a galvanic cell, find its free energy, and predict the effect of a change.",
    kind: "Long question",
    prompt:
      "A student builds a galvanic cell from a copper electrode in 1.0 M Cu(NO₃)₂ and a lead electrode in 1.0 M Pb(NO₃)₂ at 298 K, with a wire and a salt bridge of KNO₃.",
    blocks: [
      table(
        "Standard reduction potentials",
        ["Half-reaction", "E° (V)"],
        [
          ["Cu²⁺ + 2 e⁻ → Cu", "+0.34"],
          ["Pb²⁺ + 2 e⁻ → Pb", "−0.13"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Write the balanced net ionic equation for the reaction, and calculate E° for the cell.",
        points: [
          ["Equation", "Earn the point for Pb(s) + Cu²⁺(aq) → Pb²⁺(aq) + Cu(s)."],
          ["E°", "Earn the point for 0.34 − (−0.13) = 0.47 V."],
        ],
        answer: "Pb(s) + Cu²⁺(aq) → Pb²⁺(aq) + Cu(s). E° = 0.34 − (−0.13) = 0.47 V.",
        review: ["9.9", "table", "Read the table"],
      },
      {
        id: "a2",
        ask: "Which electrode is the anode? In which direction do electrons flow in the wire?",
        points: [
          [
            "Anode and direction",
            "Earn the point for lead, with electrons flowing from lead to copper.",
          ],
        ],
        answer:
          "Lead is the anode, because it is oxidized. Electrons flow through the wire from lead to copper.",
        review: ["9.8", "parts", "The parts of a galvanic cell"],
      },
      {
        id: "b1",
        ask: "Calculate ΔG° for the reaction, in kJ/mol.",
        points: [
          ["Setup", "Earn the point for −(2)(96,485)(0.47)."],
          ["Answer with sign", "Earn the point for −91 kJ/mol."],
        ],
        answer:
          "ΔG° = −nFE° = −(2)(96,485 C/mol)(0.47 J/C) = −90,700 J/mol = −91 kJ/mol.",
        review: ["9.9", "favored", "Volts and favorability"],
      },
      {
        id: "b2",
        ask: "Is K for the reaction greater than, less than, or equal to 1? Justify your answer.",
        points: [
          [
            "Conclusion with a reason",
            "Earn the point for greater than 1, because ΔG° < 0 (or E° > 0).",
          ],
        ],
        answer:
          "K is greater than 1. ΔG° is negative, and ΔG° = −RT ln K, so ln K is positive.",
        review: ["9.5", "link", "Sign and size"],
      },
      {
        id: "c1",
        ask: "The student adds solid Na₂SO₄ to the lead half-cell, and PbSO₄(s) precipitates. Does the voltage increase, decrease, or remain the same? Explain with Q.",
        points: [
          [
            "Effect on Q",
            "Earn the point for stating that [Pb²⁺] falls, so Q becomes smaller than 1.",
          ],
          [
            "Conclusion",
            "Earn the point for stating that the voltage increases, because the cell is farther from equilibrium.",
          ],
        ],
        answer:
          "[Pb²⁺] falls when PbSO₄ forms. Q = [Pb²⁺]/[Cu²⁺] becomes smaller than 1, so the cell is farther from equilibrium, and the voltage increases.",
        review: ["9.10", "q", "Compare Q with 1"],
      },
      {
        id: "d1",
        ask: "The student takes away the salt bridge. What happens to the current, and why?",
        points: [
          [
            "Result with a reason",
            "Earn the point for it stops, because charge accumulates in the half-cells when ions cannot move.",
          ],
        ],
        answer:
          "The current stops. Without the salt bridge, positive charge accumulates at the anode and negative charge at the cathode, and no more electrons can flow.",
        review: ["9.8", "parts", "The parts of a galvanic cell"],
      },
      {
        id: "e1",
        ask: "The cell runs until 0.0150 mol of Cu has formed. How many coulombs have passed through the wire?",
        points: [["Charge", "Earn the point for 0.0150 × 2 × 96,485 = 2.89 × 10³ C."]],
        answer:
          "0.0150 mol Cu × 2 mol e⁻/mol Cu = 0.0300 mol e⁻. 0.0300 × 96,485 = 2.89 × 10³ C.",
        review: ["9.11", "chain", "From amperes to grams"],
      },
    ],
    alternate:
      "In (c1), you can use the Nernst equation: when Q < 1, ln Q is negative, so E > E°.",
    errors: [
      "Writing E° = 0.34 + (−0.13) = 0.21 V.",
      "Omitting n = 2 in part (b1).",
      "Using Le Châtelier’s principle in (c1). A working cell is not at equilibrium.",
      "Stating that electrons flow through the salt bridge.",
    ],
  }),
  frq(9, 2, {
    title: "When does the rock break down?",
    headline: "Use ΔH° and ΔS° to find when a reaction becomes favored.",
    kind: "Short question",
    prompt:
      "When it is heated, magnesium carbonate breaks down: MgCO₃(s) → MgO(s) + CO₂(g). ΔH° = +101 kJ/mol and ΔS° = +175 J/(mol·K).",
    parts: [
      {
        id: "a1",
        ask: "Explain, in terms of particles, why ΔS° is positive.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that a gas forms from a solid, and its particles are much more dispersed.",
          ],
        ],
        answer:
          "One mole of gas forms from a solid. The particles of the gas can move through a large volume, so matter is more dispersed.",
        review: ["9.1", "matter", "When matter spreads out"],
      },
      {
        id: "b1",
        ask: "Calculate ΔG° at 298 K. Is the reaction favored?",
        points: [
          [
            "ΔG° with a conclusion",
            "Earn the point for 101 − 298(0.175) = +48.9 kJ/mol, and it is not favored.",
          ],
        ],
        answer:
          "ΔG° = 101 − (298)(0.175) = +48.9 kJ/mol. It is positive, so the reaction is not favored at 298 K.",
        review: ["9.3", "equation", "One number to decide"],
      },
      {
        id: "c1",
        ask: "Calculate the temperature above which the reaction is favored.",
        points: [["Temperature", "Earn the point for 101 ÷ 0.175 = 577 K."]],
        answer: "ΔG° = 0 when T = ΔH°/ΔS° = 101/0.175 = 577 K.",
        review: ["9.3", "cross", "The temperature where it turns"],
      },
      {
        id: "d1",
        ask: "At 700 K, the reaction is favored, but a sample hardly changes in an hour. Explain.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that the reaction has a high activation energy, so it is slow at that temperature.",
          ],
        ],
        answer:
          "The reaction is favored but slow. Its activation energy is high, so only a small fraction of the particles have enough energy to react.",
        review: ["9.4", "two", "Two different questions"],
      },
    ],
    alternate:
      "In (b1), working in joules gives the same answer: 101,000 − 298(175) = 48,900 J/mol.",
    errors: [
      "Using 175 with kilojoules.",
      "Writing “more disorder” without naming the gas in (a1).",
      "Stating in (d1) that the reaction is at equilibrium.",
    ],
  }),
];
