// Free-response practice in the AP Chemistry format: one long question and one short one.
// Data are made up unless a source is given.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(8, 1, {
    title: "Aspirin in a flask",
    headline:
      "Read a titration, find pKa, and explain what is in the flask at each stage.",
    kind: "Long question",
    prompt:
      "Aspirin is a weak acid with one acidic proton. A student dissolves 0.450 g of aspirin (180.2 g/mol) in water to make 50.0 mL of solution and titrates it with 0.100 M NaOH at 25°C. The pH is 3.50 when 12.5 mL of NaOH has been added, and the equivalence point is at 25.0 mL. (The data were made up for practice.)",
    parts: [
      {
        id: "a1",
        ask: "Write the net ionic equation for the reaction. Use HA for aspirin.",
        points: [["Equation", "Earn the point for HA + OH⁻ → A⁻ + H₂O."]],
        answer:
          "HA + OH⁻ → A⁻ + H₂O. Aspirin is a weak acid, so it is written as a molecule.",
        review: ["8.4", "weak-strong", "Weak with strong"],
      },
      {
        id: "a2",
        ask: "Show that the volume of NaOH at the equivalence point agrees with the mass of aspirin.",
        points: [
          [
            "Moles from each",
            "Earn the point for 0.450 ÷ 180.2 = 0.00250 mol, and 0.0250 × 0.100 = 0.00250 mol.",
          ],
        ],
        answer:
          "0.450 g ÷ 180.2 g/mol = 0.00250 mol of HA. 0.0250 L × 0.100 M = 0.00250 mol of OH⁻. The two are equal, as they must be at the equivalence point.",
        review: ["8.5", "points", "Two points to find"],
      },
      {
        id: "b1",
        ask: "Find pKa and Ka of aspirin. Justify your answer.",
        points: [
          [
            "pKa with a reason",
            "Earn the point for 3.50, because 12.5 mL is half of 25.0 mL, where [HA] = [A⁻].",
          ],
          ["Ka", "Earn the point for 10^(−3.50) = 3.2 × 10⁻⁴."],
        ],
        answer:
          "12.5 mL is halfway to the equivalence point, so half of the HA has become A⁻, and pH = pKa = 3.50. Ka = 10^(−3.50) = 3.2 × 10⁻⁴.",
        review: ["8.5", "points", "Two points to find"],
      },
      {
        id: "b2",
        ask: "At 20.0 mL of NaOH, is [A⁻] larger than, smaller than, or equal to [HA]? Calculate the ratio [A⁻]/[HA].",
        points: [
          [
            "Comparison and ratio",
            "Earn the point for larger, with a ratio of 20.0 to 5.0, or 4.0.",
          ],
        ],
        answer:
          "0.00200 mol of HA has become A⁻, and 0.00050 mol is left. The ratio is 4.0, so [A⁻] is larger.",
        review: ["8.5", "curve", "Four scenes on one curve"],
      },
      {
        id: "c1",
        ask: "Is the solution at the equivalence point acidic, basic, or neutral? Justify your answer with an equation.",
        points: [
          ["Conclusion", "Earn the point for basic."],
          ["Equation", "Earn the point for A⁻ + H₂O ⇌ HA + OH⁻."],
        ],
        answer: "It is basic. The flask holds A⁻, a weak base: A⁻ + H₂O ⇌ HA + OH⁻.",
        review: ["8.4", "weak-strong", "Weak with strong"],
      },
      {
        id: "c2",
        ask: "The student has two indicators: methyl orange (pKa = 3.5) and phenolphthalein (pKa = 9.3). Which one should be used? Explain.",
        points: [
          [
            "Choice with a reason",
            "Earn the point for phenolphthalein, because its pKa is close to the pH at the equivalence point.",
          ],
        ],
        answer:
          "Phenolphthalein. The pH at the equivalence point is above 7, and the pKa of phenolphthalein is close to it. Methyl orange would change color near 12.5 mL, far too early.",
        review: ["8.7", "indicators", "Indicators are weak acids, too"],
      },
      {
        id: "d1",
        ask: "In the stomach, at pH 1.5, which form of aspirin is mostly present? Explain.",
        points: [["Form with a reason", "Earn the point for HA, because pH < pKa."]],
        answer:
          "HA. The pH, 1.5, is below the pKa, 3.50, so most of the molecules keep their proton.",
        review: ["8.7", "compare", "Which form wins?"],
      },
      {
        id: "d2",
        ask: "A student adds NaCl to an aspirin solution to make a buffer. Will this work? Explain.",
        points: [
          [
            "Explanation",
            "Earn the point for no, because Cl⁻ is not the conjugate base of aspirin; the student would need A⁻, or some NaOH.",
          ],
        ],
        answer:
          "No. A buffer needs a weak acid and its own conjugate base. Cl⁻ does not take up H⁺. The student could add the sodium salt of aspirin, or a little NaOH.",
        review: ["8.8", "parts", "Two partners in one beaker"],
      },
    ],
    alternate: "In (b2), you can use the volumes directly: 20.0/(25.0 − 20.0) = 4.0.",
    errors: [
      "Writing H⁺ + OH⁻ → H₂O in (a1). Aspirin is a weak acid.",
      "Reading pKa at the equivalence point.",
      "Writing “neutral, because it has been neutralized” in (c1).",
      "Using the volume 50.0 mL in the ratio. The volume cancels.",
    ],
  }),
  frq(8, 2, {
    title: "Same pH, different strength",
    headline: "Make a buffer, and compare two of them.",
    kind: "Short question",
    prompt:
      "A student needs a buffer with pH 4.44 and has 0.200 M HCOOH (formic acid, pKa = 3.74) and solid HCOONa.",
    parts: [
      {
        id: "a1",
        ask: "Calculate the ratio [HCOO⁻]/[HCOOH] that is needed.",
        points: [
          ["Setup", "Earn the point for 4.44 = 3.74 + log(ratio)."],
          ["Answer", "Earn the point for 5.0."],
        ],
        answer: "log(ratio) = 4.44 − 3.74 = 0.70, so the ratio is 10^0.70 = 5.0.",
        review: ["8.9", "use", "pKa, plus a small correction"],
      },
      {
        id: "b1",
        ask: "A little HCl is added to the buffer. Write the net ionic equation for the reaction that keeps the pH from changing much.",
        points: [
          [
            "Equation",
            "Earn the point for HCOO⁻ + H₃O⁺ → HCOOH + H₂O (H⁺ is also accepted).",
          ],
        ],
        answer: "HCOO⁻ + H₃O⁺ → HCOOH + H₂O.",
        review: ["8.8", "work", "What each partner does"],
      },
      {
        id: "c1",
        ask: "A second buffer has the same ratio, but both concentrations are half as large. Compare the pH and the capacity of the two buffers.",
        points: [
          [
            "Comparison",
            "Earn the point for the same pH, because the ratio is the same, and a smaller capacity for the second one, because it has less of both partners.",
          ],
        ],
        answer:
          "The pH is the same, because the ratio is the same. The second buffer has a smaller capacity, because there is less HCOO⁻ and HCOOH to react.",
        review: ["8.10", "amount", "Same pH, different capacity"],
      },
    ],
    alternate: "In (a1), you can check your answer: 3.74 + log 5.0 = 4.44.",
    errors: [
      "Turning the ratio upside down. The pH is above pKa, so there is more base.",
      "Writing Cl⁻ or Na⁺ in the net ionic equation.",
      "Saying that dilution changes the pH of a buffer.",
    ],
  }),
];
