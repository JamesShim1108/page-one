import { bank as build, question, stimulus, table } from "../../../kit.js";

const standards = stimulus(
  table(
    "Absorbance of CuSO₄ solutions in a 1.00 cm container",
    ["Concentration (M)", "0.050", "0.100", "0.200"],
    [["Absorbance", "0.60", "1.20", "2.40"]],
  ),
);

export const bank = build("3.13", [
  question(
    "the-law",
    5,
    "easy",
    "A solution has an absorbance of 0.30. What is the absorbance of a solution of the same substance that is three times as concentrated, in the same container?",
    [
      ["0.10", "A higher concentration absorbs more light."],
      ["0.90", null],
      ["0.30", "Absorbance depends on concentration."],
      [
        "2.70",
        "This multiplies by 9. Absorbance is proportional to c rather than to c².",
      ],
    ],
    "D",
    "A is proportional to c, so 3 × 0.30 = 0.90.",
    "The relationship is a straight line, so tripling one triples the other.",
  ),
  question(
    "calibration",
    2,
    "easy",
    "Why is the spectrophotometer set to zero with a blank before the samples are measured?",
    [
      ["To warm up the lamp", "This does not require a blank."],
      [
        "To find the molar absorptivity of the solute",
        "The blank does not contain the solute.",
      ],
      [
        "To clean the container",
        "A blank is a sample of pure solvent rather than a rinse.",
      ],
      ["To omit the solvent and the container", null],
    ],
    "B",
    "After this step, the reading is due only to the solute.",
    "Determine what the blank contains: everything except the solute.",
  ),
  question(
    "the-law",
    4,
    "easy",
    "In A = εbc, what does ε stand for?",
    [
      ["How strongly the substance absorbs at one wavelength", null],
      ["How far the light travels through the solution", "This is b, the path length."],
      ["How much solute is in each liter", "This is c, the concentration."],
      ["How much energy one photon has", "This is E, from E = hν."],
    ],
    "B",
    "Molar absorptivity belongs to the substance and depends on the wavelength.",
    "b and c can be changed by the chemist. ε is a property of the substance.",
  ),
  question(
    "calibration",
    5,
    "medium",
    "Based on the table, a solution of CuSO₄ in the same container has an absorbance of 0.90. What is its concentration?",
    [
      ["0.0075 M", "This divides 0.90 by 120. The slope of the line is 12."],
      ["0.090 M", "This assumes that the slope is 10."],
      ["0.075 M", null],
      ["0.11 M", "This multiplies 0.90 by 0.12. Divide the absorbance by the slope."],
    ],
    "B",
    "The slope is 1.20/0.100 = 12 per M, so c = 0.90/12 = 0.075 M.",
    "Check the size. 0.90 is halfway between 0.60 and 1.20, so c is halfway between 0.050 and 0.100.",
    standards,
  ),
  question(
    "the-law",
    5,
    "medium",
    "Based on the table, what would the absorbance of the 0.100 M solution be in a 0.50 cm container?",
    [
      ["0.60", null],
      ["1.20", "The path length changed, so the absorbance changes."],
      ["2.40", "A shorter path means that less light is absorbed."],
      ["0.30", "The path is cut in half once, so the absorbance is as well."],
    ],
    "C",
    "A is proportional to the path length. Half of the path gives half of 1.20.",
    "Light meets fewer particles in a thinner container.",
    standards,
  ),
  question(
    "calibration",
    2,
    "medium",
    "A student wants to measure the concentration of a red dye. The dye absorbs strongly at 510 nm (green) and hardly at all at 650 nm (red). Which wavelength should the student use, and why?",
    [
      [
        "650 nm, because the solution looks red",
        "It looks red because it does not absorb red light, so there would be almost nothing to measure.",
      ],
      [
        "650 nm, because photons of red light have less energy",
        "The energy of the photon is not the reason for the choice.",
      ],
      [
        "Either one, because absorbance does not depend on wavelength",
        "ε, and so the absorbance, changes with wavelength.",
      ],
      ["510 nm, because the absorbance changes most with concentration", null],
    ],
    "A",
    "At the wavelength of greatest absorbance, ε is largest, so small differences in concentration are easiest to see.",
    "The color that you see is the color that is not absorbed.",
  ),
  question(
    "calibration",
    6,
    "hard",
    "A student measures an unknown solution in a container that has fingerprints on the outside. How does this affect the calculated concentration?",
    [
      [
        "It is too low, because the fingerprints absorb solute.",
        "The fingerprints are outside and do not touch the solution.",
      ],
      ["It is too high, because less light gets through.", null],
      [
        "It is too low, because more light reaches the detector.",
        "Fingerprints block or scatter some of the light.",
      ],
      [
        "It is not affected, because the solution is unchanged.",
        "The solution is the same, but the reading is not.",
      ],
    ],
    "D",
    "The machine counts the blocked light as absorbed. The absorbance is too high, and so is the concentration.",
    "Follow the light first, and then the number.",
  ),
  question(
    "the-law",
    5,
    "hard",
    "Substance Y has ε = 250 1/(M·cm) at 480 nm. In a 1.00 cm container, a 10.0 mL sample that was diluted to 100.0 mL has an absorbance of 0.50. What was the concentration of the original sample?",
    [
      ["0.0020 M", "This is the concentration after dilution."],
      [
        "0.00020 M",
        "This divides by 10. The original was more concentrated, so multiply.",
      ],
      ["0.020 M", null],
      ["0.20 M", "The volume changed by a factor of 10, not 100."],
    ],
    "A",
    "After dilution, c = 0.50/(250 × 1.00) = 0.0020 M. The original was 10 times as concentrated: 0.020 M.",
    "There are two steps. The absorbance describes the diluted sample, so undo the dilution at the end.",
  ),
]);
