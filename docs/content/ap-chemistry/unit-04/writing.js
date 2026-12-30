// Free-response practice in the AP Chemistry format: one long question and one short one.
// Keys are checked in tests/frq.test.mjs.
import { frq } from "../kit.js";

export const writingQuizzes = [
  frq(4, 1, {
    title: "A blue solution and a gray metal",
    headline: "Write equations, find a limiting reactant, and evaluate a percent yield.",
    kind: "Long question",
    prompt:
      "A student places 0.654 g of zinc, Zn (65.4 g/mol), in 50.0 mL of 0.150 M CuSO₄(aq). Solid copper (63.55 g/mol) forms, and the blue color of the solution fades.",
    parts: [
      {
        id: "a1",
        ask: "Write the balanced net ionic equation for the reaction.",
        points: [
          [
            "Net ionic equation",
            "Earn the point for Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s).",
          ],
        ],
        answer:
          "Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s). The SO₄²⁻ ion is a spectator, so it is excluded.",
        review: ["4.2", "three-equations", "Net ionic equations"],
      },
      {
        id: "a2",
        ask: "Identify the type of reaction, and justify your answer with oxidation numbers.",
        points: [
          ["Type of reaction", "Earn the point for oxidation-reduction (redox)."],
          [
            "Justification",
            "Earn the point for stating that Zn goes from 0 to +2 or that Cu goes from +2 to 0.",
          ],
        ],
        answer:
          "It is an oxidation-reduction reaction. The oxidation number of Zn goes from 0 to +2, and that of Cu goes from +2 to 0.",
        review: ["4.7", "oxidation-numbers", "Oxidation numbers"],
      },
      {
        id: "b1",
        ask: "Calculate the number of moles of each reactant at the start.",
        points: [
          ["Moles of Zn", "Earn the point for 0.654 ÷ 65.4 = 0.0100 mol."],
          ["Moles of Cu²⁺", "Earn the point for 0.0500 × 0.150 = 0.00750 mol."],
        ],
        answer:
          "Zn: 0.654 g ÷ 65.4 g/mol = 0.0100 mol. Cu²⁺: 0.0500 L × 0.150 mol/L = 0.00750 mol.",
        review: ["4.5", "through-moles", "Finding moles"],
      },
      {
        id: "b2",
        ask: "Identify the limiting reactant, and calculate the theoretical yield of copper, in grams.",
        points: [
          [
            "Limiting reactant",
            "Earn the point for Cu²⁺ (or CuSO₄), because the ratio is 1 to 1 and there are fewer moles of it.",
          ],
          ["Theoretical yield", "Earn the point for 0.00750 × 63.55 = 0.477 g."],
        ],
        answer:
          "Zn and Cu²⁺ react 1 to 1, and there is less Cu²⁺, so it is limiting. 0.00750 mol of Cu forms, and its mass is 0.00750 × 63.55 = 0.477 g.",
        review: ["4.5", "limiting", "The limiting reactant"],
      },
      {
        id: "c",
        ask: "The student collects the solid, dries it, and finds a mass of 0.640 g. This is greater than the theoretical yield of copper. The solid was completely dry. Explain the result in terms of what was in the solid.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that zinc was in excess, so zinc that did not react was mixed with the copper.",
          ],
        ],
        answer:
          "Zinc was in excess. 0.0100 − 0.00750 = 0.0025 mol of Zn, about 0.16 g, did not react and was collected with the 0.477 g of copper.",
        review: ["4.5", "yield", "Percent yield"],
      },
      {
        id: "d",
        ask: "Explain, in terms of particles, why the blue color of the solution fades.",
        points: [
          [
            "Particles",
            "Earn the point for stating that Cu²⁺ ions cause the blue color and that they leave the solution as they become Cu(s).",
          ],
        ],
        answer:
          "The blue color comes from Cu²⁺ ions in the solution. As they gain electrons and become solid copper, fewer of them are left, so the color fades.",
        review: ["4.1", "the-clues", "Evidence of a reaction"],
      },
      {
        id: "e",
        ask: "Another student says, “The color faded because the solution was diluted, so this is a physical change.” Give one observation from the experiment that shows a chemical change.",
        points: [
          [
            "Evidence",
            "Earn the point for the formation of a new solid, copper, which was not there at the start.",
          ],
        ],
        answer:
          "A new solid, reddish copper metal, formed. Diluting a solution does not make a new substance.",
        review: ["4.1", "two-changes", "Physical and chemical changes"],
      },
    ],
    alternate:
      "In (b), you can find the copper that each reactant could make: 0.636 g from Zn and 0.477 g from Cu²⁺. The smaller mass is the theoretical yield.",
    errors: [
      "Including SO₄²⁻ in the net ionic equation.",
      "Using 50.0 in place of 0.0500 L in part (b).",
      "Choosing Zn as the limiting reactant because a small mass was used.",
      "Stating in part (c) that the solid was wet. The question says that it was dry.",
    ],
  }),
  frq(4, 2, {
    title: "How much acid is in the vinegar?",
    headline:
      "Use a titration to find a concentration, and trace the effect of an error.",
    kind: "Short question",
    prompt:
      "A student titrates 10.0 mL of vinegar with 0.500 M NaOH. The acid in vinegar is acetic acid, HC₂H₃O₂, a weak acid. The endpoint is reached when 16.8 mL of NaOH has been added.",
    parts: [
      {
        id: "a",
        ask: "Write the balanced net ionic equation for the reaction of acetic acid with NaOH.",
        points: [
          [
            "Net ionic equation",
            "Earn the point for HC₂H₃O₂ + OH⁻ → C₂H₃O₂⁻ + H₂O, with the weak acid written as a molecule.",
          ],
        ],
        answer:
          "HC₂H₃O₂(aq) + OH⁻(aq) → C₂H₃O₂⁻(aq) + H₂O(l). Acetic acid is weak, so it is written as a molecule, and Na⁺ is a spectator.",
        review: ["4.2", "three-equations", "Net ionic equations"],
      },
      {
        id: "b",
        ask: "Calculate the concentration of acetic acid in the vinegar, in mol/L.",
        points: [
          [
            "Concentration",
            "Earn the point for (0.0168 × 0.500) ÷ 0.0100 = 0.840 M, with supporting work.",
          ],
        ],
        answer:
          "0.0168 L × 0.500 mol/L = 0.00840 mol NaOH. The ratio is 1 to 1, so there was 0.00840 mol of acid. 0.00840 ÷ 0.0100 L = 0.840 M.",
        review: ["4.6", "the-calculation", "Titration calculations"],
      },
      {
        id: "c",
        ask: "Identify the conjugate base of acetic acid.",
        points: [["Conjugate base", "Earn the point for C₂H₃O₂⁻."]],
        answer: "C₂H₃O₂⁻. It is what is left after acetic acid gives up one H⁺.",
        review: ["4.8", "conjugates", "Conjugate pairs"],
      },
      {
        id: "d",
        ask: "The student added a few drops of NaOH after the color had changed and recorded the final volume. Is the calculated concentration too high, too low, or unaffected? Justify your answer.",
        points: [
          [
            "Effect with reason",
            "Earn the point for “too high,” because the recorded volume of NaOH, and so the calculated moles of acid, is too large.",
          ],
        ],
        answer:
          "It is too high. The recorded volume includes NaOH that did not react with acid. The calculation gives more moles of NaOH, and so more moles of acid, than there actually were.",
        review: ["4.6", "the-calculation", "Errors in a titration"],
      },
    ],
    alternate:
      "In (b), because the ratio is 1 to 1, you can use M₁V₁ = M₂V₂: (0.500)(16.8) = M(10.0), so M = 0.840 M.",
    errors: [
      "Writing H⁺ in place of HC₂H₃O₂ in part (a). Only strong acids are written as ions.",
      "Dividing by 16.8 mL in part (b), which gives the concentration of the base.",
      "Answering H₂O or OH⁻ in part (c). Conjugate pairs differ by one H⁺.",
    ],
  }),
];
