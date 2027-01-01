// Free-response practice in the AP Chemistry format: one long question and one short one.
// Keys are checked in tests/frq.test.mjs.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(3, 1, {
    title: "Two gases in one tank",
    headline: "Use the gas laws, compare particles, and explain a deviation.",
    kind: "Long question",
    prompt:
      "A rigid 10.0 L tank at 300. K contains 8.00 g of O₂ (32.00 g/mol) and 4.00 g of He (4.00 g/mol). (R = 0.08206 L·atm/(mol·K))",
    parts: [
      {
        id: "a1",
        ask: "Calculate the number of moles of O₂ in the tank.",
        points: [["Moles of O₂", "Earn the point for 8.00 g ÷ 32.00 g/mol = 0.250 mol."]],
        answer: "8.00 g ÷ 32.00 g/mol = 0.250 mol of O₂.",
        review: ["3.4", "mixtures", "Mixtures of gases"],
      },
      {
        id: "a2",
        ask: "Calculate the total pressure in the tank, in atm.",
        points: [
          ["Total moles", "Earn the point for 0.250 + 1.00 = 1.25 mol."],
          ["Pressure", "Earn the point for 3.08 atm, from P = nRT/V."],
        ],
        answer:
          "Moles of He = 4.00 ÷ 4.00 = 1.00 mol, so the total is 1.25 mol. P = nRT/V = (1.25)(0.08206)(300.)/10.0 = 3.08 atm.",
        review: ["3.4", "the-law", "The ideal gas law"],
      },
      {
        id: "a3",
        ask: "Calculate the partial pressure of O₂, in atm.",
        points: [
          [
            "Partial pressure",
            "Earn the point for (0.250/1.25)(3.08) = 0.616 atm, or an answer consistent with part (a) (ii).",
          ],
        ],
        answer:
          "The mole fraction of O₂ is 0.250/1.25 = 0.200, so its partial pressure is (0.200)(3.08) = 0.616 atm.",
        review: ["3.4", "mixtures", "Partial pressure"],
      },
      {
        id: "b",
        ask: "Compare the average kinetic energies and the average speeds of the O₂ molecules and the He atoms in the tank. Justify each answer.",
        points: [
          [
            "Kinetic energy",
            "Earn the point for “equal, because the temperature is the same.”",
          ],
          [
            "Speed",
            "Earn the point for “He is faster, because its particles have less mass and the same average kinetic energy.”",
          ],
        ],
        answer:
          "The average kinetic energies are equal, because both gases are at 300 K. The He atoms are faster on average. In KE = ½mv², the energy is the same and the mass of He is smaller, so its speed must be greater.",
        review: ["3.5", "energy-and-speed", "Energy and speed"],
      },
      {
        id: "c",
        ask: "The tank is cooled to 200. K. Describe how the Maxwell-Boltzmann curve for the speeds of the He atoms changes.",
        points: [
          [
            "Change in the curve",
            "Earn the point for stating that the peak moves to a lower speed (left) and becomes higher, so the curve is narrower.",
          ],
        ],
        answer:
          "The peak moves left, to a lower speed, and it becomes higher. The curve is narrower, and the area under it remains the same.",
        review: ["3.5", "the-distribution", "The Maxwell-Boltzmann distribution"],
      },
      {
        id: "d",
        ask: "At 100. K, the measured pressure of a sample of pure O₂ is lower than PV = nRT predicts. For He under the same conditions, it is close to the predicted value. Explain both observations.",
        points: [
          [
            "Effect of attractions",
            "Earn the point for stating that attractions between O₂ molecules, which matter more at a low temperature, reduce the collisions with the walls.",
          ],
          [
            "Comparison with He",
            "Earn the point for stating that He has fewer electrons and is less polarizable, so its dispersion forces are much weaker.",
          ],
        ],
        answer:
          "At 100 K the O₂ molecules move slowly, so the attractions between them have a noticeable effect. They hit the walls less often and less hard, and the pressure is lower than the law predicts. An O₂ molecule has 16 electrons, and a He atom has 2. He is far less polarizable, so its dispersion forces are very weak, and it behaves almost ideally.",
        review: ["3.6", "two-reasons", "Why real gases deviate"],
      },
      {
        id: "e",
        ask: "A small amount of O₂ dissolves in water. Identify the type of attraction between O₂ and water molecules that is due to the dipole of water.",
        points: [["Type of force", "Earn the point for a dipole-induced dipole force."]],
        answer:
          "It is a dipole-induced dipole force. The dipole of a water molecule distorts the electron cloud of a nonpolar O₂ molecule.",
        review: ["3.1", "dipoles", "Dipoles and ions"],
      },
    ],
    alternate:
      "In (a) (iii), you can also use PV = nRT with only the moles of O₂: (0.250)(0.08206)(300.)/10.0 = 0.615 atm. The last digit differs only because of rounding.",
    errors: [
      "Using masses in place of moles to find the partial pressure.",
      "Stating in part (b) that He has more kinetic energy because it is faster.",
      "Drawing or describing a curve in part (c) that is both taller and wider. The area must remain the same.",
      "Writing “because O₂ is a real gas” in part (d). Both are real gases, so name the force.",
    ],
  }),
  frq(3, 2, {
    title: "How purple is it?",
    headline:
      "Dilute a solution, and determine an unknown concentration by spectrophotometry.",
    kind: "Short question",
    prompt:
      "A student has a 0.0200 M solution of purple KMnO₄ and an unknown solution of KMnO₄. The student uses a spectrophotometer set at 525 nm and a 1.00 cm container.",
    blocks: [
      table(
        "Measurements at 525 nm",
        ["Solution", "Absorbance"],
        [
          ["Pure water", "0.00"],
          ["0.00100 M KMnO₄", "2.40"],
          ["Unknown", "0.96"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Calculate the volume of the 0.0200 M solution, in mL, that is needed to make 100.0 mL of 0.00100 M KMnO₄.",
        points: [["Volume", "Earn the point for (0.00100)(100.0)/0.0200 = 5.00 mL."]],
        answer: "M₁V₁ = M₂V₂, so V₁ = (0.00100 M)(100.0 mL)/(0.0200 M) = 5.00 mL.",
        review: ["3.7", "ions-and-dilution", "Dilution"],
      },
      {
        id: "b",
        ask: "Calculate the concentration of the unknown solution.",
        points: [
          ["Concentration", "Earn the point for (0.96/2.40)(0.00100 M) = 4.0 × 10⁻⁴ M."],
        ],
        answer:
          "Absorbance is proportional to concentration, so c = (0.96/2.40)(0.00100 M) = 4.0 × 10⁻⁴ M.",
        review: ["3.13", "the-law", "The Beer-Lambert law"],
      },
      {
        id: "c",
        ask: "Drops of water were left in the container before the student added the unknown. Is the calculated concentration too high, too low, or unaffected? Justify your answer.",
        points: [
          [
            "Effect with reason",
            "Earn the point for “too low,” because the water diluted the unknown, so its absorbance was lower.",
          ],
        ],
        answer:
          "It is too low. The water diluted the unknown, so less light was absorbed. A lower absorbance gives a lower calculated concentration.",
        review: ["3.13", "calibration", "Calibration and errors"],
      },
      {
        id: "d",
        ask: "Explain why 525 nm, which is green light, is a better choice than 700 nm, which is red light, for a purple solution.",
        points: [
          [
            "Wavelength",
            "Earn the point for stating that the solution absorbs green light strongly and red light very little, so 525 nm gives a larger, more sensitive absorbance.",
          ],
        ],
        answer:
          "A purple solution lets red and blue light through and absorbs green light. At 525 nm the absorbance is large and changes clearly with concentration. At 700 nm it would be close to zero for every solution.",
        review: ["3.13", "calibration", "Choosing a wavelength"],
      },
    ],
    alternate:
      "In (b), you can first find ε: 2.40/((1.00)(0.00100)) = 2,400 1/(M·cm). Then c = 0.96/((2,400)(1.00)) = 4.0 × 10⁻⁴ M.",
    errors: [
      "Dividing in the wrong order in part (a), which gives 2,000 mL.",
      "Stating in part (c) that the water “does not absorb, so nothing changes.” It dilutes the sample.",
      "Choosing the color that the solution looks like in part (d). That light is not absorbed.",
    ],
  }),
];
