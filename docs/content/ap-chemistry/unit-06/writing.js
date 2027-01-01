// Free-response practice in the AP Chemistry format: one long question and one short one.
// Data are made up unless a source is given.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(6, 1, {
    title: "A cold pack",
    headline:
      "Measure a heat of solution, identify errors, and explain the cooling at the particle level.",
    kind: "Long question",
    prompt:
      "A student studies the salt in a cold pack, NH₄NO₃ (80.0 g/mol). She dissolves 8.00 g of it in 100.0 g of water at 23.0°C in a foam cup. The lowest temperature is 17.4°C. The specific heat of the solution is 4.18 J/(g·°C).",
    parts: [
      {
        id: "a1",
        ask: "Is the dissolving endothermic or exothermic? Justify your answer.",
        points: [
          [
            "Conclusion with a reason",
            "Earn the point for endothermic, because the temperature of the solution fell, so the system absorbed energy.",
          ],
        ],
        answer:
          "It is endothermic. The solution got colder, so the salt absorbed energy from it as it dissolved.",
        review: ["6.1", "system", "Draw a line around the system"],
      },
      {
        id: "a2",
        ask: "Calculate the heat, in kJ, that the solution lost.",
        points: [
          ["Setup", "Earn the point for 108.0 × 4.18 × 5.6."],
          ["Answer", "Earn the point for 2.5 kJ."],
        ],
        answer: "q = 108.0 g × 4.18 J/(g·°C) × 5.6°C = 2,530 J = 2.5 kJ.",
        review: ["6.4", "equation", "Mass, specific heat, change in temperature"],
      },
      {
        id: "a3",
        ask: "Calculate ΔH of dissolving, in kJ/mol. Include the sign.",
        points: [
          ["Moles", "Earn the point for 8.00 ÷ 80.0 = 0.100 mol."],
          ["Answer with sign", "Earn the point for +25 kJ/mol."],
        ],
        answer: "8.00 g ÷ 80.0 g/mol = 0.100 mol. ΔH = +2.5 kJ ÷ 0.100 mol = +25 kJ/mol.",
        review: ["6.4", "reaction", "Measure a reaction in a cup"],
      },
      {
        id: "b1",
        ask: "The accepted value is +25.7 kJ/mol. Suppose that heat flowed into the cup from the room during the experiment. How would this affect the calculated value? Explain.",
        points: [
          [
            "Effect with a reason",
            "Earn the point for too small, because the solution would cool less, so ΔT and q would be smaller.",
          ],
        ],
        answer:
          "The value would be too small. Heat from the room warms the solution, so its temperature falls less, and the calculated q is smaller.",
        review: ["6.4", "reaction", "Measure a reaction in a cup"],
      },
      {
        id: "c1",
        ask: "Dissolving an ionic solid involves separating its ions and then surrounding them with water. Which of the following absorbs energy, and which releases it?",
        points: [
          [
            "Both parts",
            "Earn the point for separating the ions absorbs energy, and hydrating them releases it.",
          ],
        ],
        answer:
          "Separating the ions absorbs energy, because they attract each other. Surrounding them with water molecules releases energy.",
        review: ["6.1", "dissolving", "Dissolving can go either way"],
      },
      {
        id: "c2",
        ask: "Compare the sizes of the two for NH₄NO₃.",
        points: [
          [
            "Comparison",
            "Earn the point for stating that the energy absorbed is larger than the energy released.",
          ],
        ],
        answer: "The energy absorbed is larger, so the overall process is endothermic.",
        review: ["6.1", "dissolving", "Dissolving can go either way"],
      },
      {
        id: "d1",
        ask: "A cold pack holds 0.500 mol of NH₄NO₃. Use the accepted value to calculate the heat that it absorbs, and the mass of ice at 0°C that would absorb the same amount as it melts. The enthalpy of fusion of ice is 6.01 kJ/mol.",
        points: [
          ["Heat", "Earn the point for 0.500 × 25.7 = 12.9 kJ."],
          ["Mass of ice", "Earn the point for 12.9 ÷ 6.01 = 2.14 mol, or 38.5 g."],
        ],
        answer:
          "q = 0.500 mol × 25.7 kJ/mol = 12.9 kJ. 12.9 kJ ÷ 6.01 kJ/mol = 2.14 mol of ice, and 2.14 × 18.0 = 38.5 g.",
        review: ["6.5", "calculate", "Moles times enthalpy"],
      },
    ],
    alternate: "In (d1), if you keep more digits, you obtain 12.85 kJ and 38.5 g.",
    errors: [
      "Using 100.0 g, and not 108.0 g, for the mass of the solution.",
      "Giving a negative ΔH. The temperature fell, so the system absorbed energy.",
      "Dividing by grams and not by moles in (a3).",
      "Writing “water breaks the bonds in NH₄⁺” in (c). Only the attractions between ions are overcome.",
    ],
  }),
  frq(6, 2, {
    title: "Two roads to one number",
    headline: "Find ΔH from bond energies and from enthalpies of formation, and compare.",
    kind: "Short question",
    prompt: "Ethene reacts with hydrogen: C₂H₄(g) + H₂(g) → C₂H₆(g).",
    blocks: [
      table(
        "Data (kJ/mol)",
        ["Quantity", "Value"],
        [
          ["Bond energy, C=C", "614"],
          ["Bond energy, C–C", "348"],
          ["Bond energy, C–H", "413"],
          ["Bond energy, H–H", "436"],
          ["ΔH°f of C₂H₄(g)", "+52.4"],
          ["ΔH°f of C₂H₆(g)", "−84.0"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Use bond energies to estimate ΔH. Show your work.",
        points: [
          [
            "Bonds broken and formed",
            "Earn the point for 614 + 436 = 1,050 broken and 348 + 2(413) = 1,174 formed, or the same with all of the C–H bonds counted.",
          ],
          ["Answer", "Earn the point for −124 kJ/mol."],
        ],
        answer:
          "Broken: C=C and H–H, 614 + 436 = 1,050. Formed: C–C and 2 C–H, 348 + 826 = 1,174. ΔH ≈ 1,050 − 1,174 = −124 kJ/mol.",
        review: ["6.7", "calculate", "Count every bond"],
      },
      {
        id: "b1",
        ask: "Use enthalpies of formation to calculate ΔH°.",
        points: [["Answer", "Earn the point for −84.0 − (52.4 + 0) = −136.4 kJ/mol."]],
        answer: "ΔH° = −84.0 − (52.4 + 0) = −136.4 kJ/mol.",
        review: ["6.8", "calculate", "Products minus reactants"],
      },
      {
        id: "c1",
        ask: "Why do the two answers differ?",
        points: [
          [
            "Reason",
            "Earn the point for stating that bond energies are averages over many molecules.",
          ],
        ],
        answer:
          "Bond energies are averages for many different molecules, so they give only an estimate for this reaction.",
        review: ["6.7", "limits", "Why it is only an estimate"],
      },
    ],
    alternate:
      "In (a1), you can break all of the bonds: 4 C–H + C=C + H–H = 2,702, and form 6 C–H + C–C = 2,826. The difference is the same.",
    errors: [
      "Using products minus reactants with bond energies.",
      "Forgetting that ΔH°f of H₂(g) is 0.",
      "Counting only one new C–H bond. Two are formed.",
    ],
  }),
];
