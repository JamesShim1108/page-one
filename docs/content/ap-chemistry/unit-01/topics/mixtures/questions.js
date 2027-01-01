import { bank as build, question, stimulus, table } from "../../../kit.js";

const oxides = stimulus(
  table(
    "Percent copper by mass",
    ["Substance", "Percent Cu"],
    [
      ["CuO", "79.9%"],
      ["Cu₂O", "88.8%"],
      ["Sample M", "86.0%"],
    ],
  ),
);

export const bank = build("1.4", [
  question(
    "mixtures-vary",
    1,
    "easy",
    "Which sample is a mixture?",
    [
      ["Helium gas", "Every particle is a helium atom."],
      ["Solid carbon dioxide", "Every particle is a CO₂ molecule."],
      ["Salt water", null],
      ["Pure copper", "Every particle is a copper atom."],
    ],
    "B",
    "Salt water contains water molecules and dissolved ions in proportions that can vary.",
    "A compound has two elements but only one type of particle.",
  ),
  question(
    "mixtures-vary",
    4,
    "easy",
    "Two samples contain only iron and sulfur. One is 63.5% Fe, and the other is 50.0% Fe. What can be concluded?",
    [
      ["The samples are not the same pure compound.", null],
      [
        "Both samples must be mixtures.",
        "Either one could be a pure compound with its own ratio.",
      ],
      ["Both samples are pure FeS.", "A pure compound has only one percent composition."],
      [
        "The samples must have different masses.",
        "Percentages do not depend on the size of the sample.",
      ],
    ],
    "B",
    "A pure compound has a fixed percent composition, so two samples of it cannot differ.",
    "The data rule out “same pure compound.” They do not show that either sample is a mixture.",
  ),
  question(
    "purity",
    5,
    "medium",
    "Pure calcium carbonate is 40.0% Ca by mass. A 20.0 g sample of impure limestone contains 6.40 g of Ca, all from calcium carbonate. What is the percent purity of the sample?",
    [
      ["32.0%", "This is the percentage of Ca in the sample."],
      ["40.0%", "This is the percentage of Ca in the pure compound."],
      ["64.0%", "This reads 6.40 g as a percentage."],
      ["80.0%", null],
    ],
    "A",
    "The mass of CaCO₃ is 6.40/0.400 = 16.0 g, and 16.0/20.0 = 80.0%.",
    "Percent calcium and percent calcium carbonate are different questions.",
  ),
  question(
    "between-two-values",
    4,
    "medium",
    "Sample M contains only CuO and Cu₂O. Based on the table, which of the following statements is correct?",
    [
      [
        "It is mostly CuO by mass.",
        "86.0% is farther from CuO’s 79.9% than from Cu₂O’s 88.8%.",
      ],
      ["It is mostly Cu₂O by mass.", null],
      [
        "It is half CuO and half Cu₂O by mass.",
        "A half-and-half mixture would be about 84.4% Cu.",
      ],
      [
        "It cannot contain both compounds.",
        "86.0% is between the two pure values, as expected for a mixture.",
      ],
    ],
    "C",
    "86.0% is closer to 88.8% than to 79.9%, so there is more Cu₂O.",
    "Find the halfway value first, and see which side the sample is on.",
    oxides,
  ),
  question(
    "between-two-values",
    6,
    "medium",
    "Pure NaCl is 39.3% Na by mass. A student says that a sample with 45.0% Na could be NaCl mixed with KCl. Which is the best evaluation?",
    [
      [
        "The claim is reasonable, because potassium is similar to sodium.",
        "Similar behavior does not change the percentage of sodium.",
      ],
      [
        "The claim is reasonable, because mixtures can have any percentage.",
        "The percentage must lie between the values of the parts, which are 0% and 39.3%.",
      ],
      [
        "The claim is incorrect, because adding KCl would lower the percentage of Na below 39.3%.",
        null,
      ],
      [
        "The claim is incorrect, because NaCl and KCl cannot be mixed.",
        "They can be mixed in any proportion.",
      ],
    ],
    "B",
    "KCl has no sodium, so mixing it with NaCl can only reduce the share of sodium.",
    "A mixture’s composition can vary, but only between the values of its parts.",
  ),
  question(
    "purity",
    2,
    "medium",
    "A chemist finds the purity of a NaCl sample by measuring its chlorine. Which impurity would make the calculated purity too high?",
    [
      [
        "Sand, SiO₂",
        "Sand has no chlorine, so it does not affect the measured mass of chlorine.",
      ],
      [
        "Water",
        "Water has no chlorine. It adds mass to the sample but does not raise the result above the true purity.",
      ],
      ["Sodium nitrate, NaNO₃", "It has no chlorine, so it is not counted as NaCl."],
      ["Magnesium chloride, MgCl₂", null],
    ],
    "C",
    "Chlorine from MgCl₂ would be counted as if it came from NaCl.",
    "The method measures chlorine rather than sodium, so look for the impurity with chlorine.",
  ),
  question(
    "between-two-values",
    5,
    "hard",
    "A mixture of only NaCl (60.7% Cl) and KCl (47.6% Cl) is 57.4% Cl by mass. About what percent of the mixture is NaCl?",
    [
      ["75%", null],
      ["25%", "This is the percentage of KCl."],
      ["57%", "This is the percentage of chlorine."],
      ["50%", "An equal mixture would be about 54.2% Cl."],
    ],
    "B",
    "Let f be the fraction of NaCl: 60.7f + 47.6(1 − f) = 57.4. Then 13.1f = 9.8, and f = 0.75.",
    "57.4 is closer to 60.7, so there must be more NaCl than KCl.",
  ),
  question(
    "purity",
    5,
    "hard",
    "A 5.00 g tablet contains some aspirin, C₉H₈O₄ (180.16 g/mol), and a filler that has no carbon. Analysis finds 1.80 g of C. What is the mass of aspirin in the tablet? (C 12.01 g/mol)",
    [
      ["1.80 g", "This is the mass of carbon rather than of aspirin."],
      ["3.00 g", null],
      ["1.08 g", "This multiplies by the fraction of carbon instead of dividing by it."],
      ["4.50 g", "This is 90% of the tablet and does not follow from the data."],
    ],
    "C",
    "Aspirin is 9(12.01)/180.16 = 60.0% C. The mass of aspirin is 1.80/0.600 = 3.00 g.",
    "The compound always has more mass than one of its elements, so the answer must be greater than 1.80 g.",
  ),
]);
