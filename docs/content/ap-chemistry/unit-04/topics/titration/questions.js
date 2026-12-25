import { bank as build, question, stimulus, table } from "../../../kit.js";

const trials = stimulus(
  table(
    "Volume of 0.150 M NaOH needed for 25.0 mL samples of HCl (data made up for practice)",
    ["Trial", "1 (rough)", "2", "3", "4"],
    [["Volume (mL)", "22.6", "20.1", "19.9", "20.0"]],
  ),
);

export const bank = build("4.6", [
  question(
    "the-idea",
    1,
    "easy",
    "In a titration, what is the titrant?",
    [
      ["The substance whose amount is unknown", "This is the analyte."],
      ["The solution of known concentration that is added", null],
      ["The substance that changes color", "This is the indicator."],
      ["The salt that forms in the reaction", "This is a product."],
    ],
    "A",
    "The titrant is in the buret. Its concentration is known, and its volume is measured.",
    "You know the titrant. You want to know the analyte.",
  ),
  question(
    "the-idea",
    1,
    "easy",
    "What is true at the equivalence point of a titration?",
    [
      [
        "The volumes of the two solutions are equal.",
        "The volumes are equal only in special cases.",
      ],
      [
        "The concentrations of the two solutions are equal.",
        "The solutions can have very different concentrations.",
      ],
      ["The analyte has just been used up by the titrant.", null],
      [
        "Half of the analyte has reacted with the titrant.",
        "This is halfway to the equivalence point.",
      ],
    ],
    "A",
    "The moles of titrant added are exactly enough to react with all of the analyte.",
    "Equivalence is about moles in the ratio of the equation.",
  ),
  question(
    "the-calculation",
    5,
    "easy",
    "A 25.0 mL sample of HCl needs 30.0 mL of 0.100 M NaOH to reach the equivalence point. What is the concentration of the HCl?",
    [
      ["0.120 M", null],
      ["0.0833 M", "This exchanges the two volumes."],
      ["0.100 M", "This is the concentration of the NaOH."],
      ["0.00300 M", "This is the number of moles of HCl."],
    ],
    "B",
    "0.0300 × 0.100 = 0.00300 mol NaOH, so there was 0.00300 mol HCl. 0.00300 ÷ 0.0250 = 0.120 M.",
    "More base than acid by volume means that the acid is more concentrated.",
  ),
  question(
    "the-calculation",
    5,
    "medium",
    "A 20.0 mL sample of H₂SO₄ reacts completely with 40.0 mL of 0.100 M NaOH: H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O. What is the concentration of the H₂SO₄?",
    [
      ["0.200 M", "This uses a ratio of 1 to 1."],
      ["0.400 M", "This multiplies by 2. Each H₂SO₄ needs 2 NaOH, so divide."],
      ["0.0500 M", "This divides by the volume of the NaOH."],
      ["0.100 M", null],
    ],
    "A",
    "0.0400 × 0.100 = 0.00400 mol NaOH, which reacts with 0.00200 mol H₂SO₄. 0.00200 ÷ 0.0200 = 0.100 M.",
    "The equation needs twice as many moles of base as acid.",
  ),
  question(
    "the-calculation",
    3,
    "medium",
    "Which volume should be used to calculate the concentration of the HCl, and why?",
    [
      ["20.0 mL, the mean of trials 2 to 4, which agree closely", null],
      [
        "20.7 mL, the mean of all four trials, because more data is better",
        "The rough trial went past the endpoint, so it should be left out.",
      ],
      [
        "22.6 mL, from trial 1, because the first trial is the most natural",
        "The first trial is only an estimate.",
      ],
      [
        "19.9 mL, from trial 3, because the smallest volume is the most exact",
        "A small volume is not more exact. The other trials are just as good.",
      ],
    ],
    "B",
    "Trials 2, 3, and 4 are within 0.2 mL of each other. Trial 1 was a rough run to find the approximate volume.",
    "Leave out a value only for a reason. Here the table marks trial 1 as rough.",
    trials,
  ),
  question(
    "the-calculation",
    2,
    "medium",
    "A student adds water to the flask to rinse drops of acid down the walls during a titration with NaOH. How does this affect the calculated concentration of the acid?",
    [
      [
        "It is too low, because the acid was diluted.",
        "The dilution does not change the number of moles in the flask.",
      ],
      [
        "It is too high, because the total volume increased.",
        "The calculation uses the volume of the original sample.",
      ],
      ["It has no effect, because the moles of acid are the same.", null],
      [
        "It is too low, because water reacts with the NaOH.",
        "Water does not use up NaOH.",
      ],
    ],
    "A",
    "The volume of NaOH depends on the moles of acid in the flask, and water adds none.",
    "In a titration you count moles. The concentration in the flask during the titration does not matter.",
  ),
  question(
    "the-idea",
    1,
    "medium",
    "During the titration of HCl with NaOH, which particles are in the flask well past the equivalence point, apart from water?",
    [
      ["H⁺, Na⁺, and Cl⁻", "This is the mixture before the equivalence point."],
      ["Na⁺ and Cl⁻ only", "This is the mixture at the equivalence point."],
      [
        "H⁺, OH⁻, and Cl⁻ in equal amounts",
        "H⁺ and OH⁻ react with each other, so they are not both present in large amounts.",
      ],
      ["Na⁺, Cl⁻, and OH⁻", null],
    ],
    "B",
    "All of the H⁺ has reacted. The extra NaOH adds Na⁺ and OH⁻ that have nothing to react with.",
    "Before: H⁺ is left. At the point: neither. After: OH⁻ is left.",
  ),
  question(
    "the-calculation",
    2,
    "hard",
    "A buret was rinsed with water but not with the NaOH solution, so some water stayed inside. How does this affect the calculated concentration of the HCl in the flask?",
    [
      [
        "It is too low, because the NaOH was diluted.",
        "Diluted NaOH means that more of it is needed, which raises the calculated value.",
      ],
      ["It is too high, because a larger volume of NaOH was needed.", null],
      [
        "It is too low, because the water neutralized some of the HCl.",
        "Water does not neutralize an acid.",
      ],
      [
        "It is not affected, because the moles of HCl did not change.",
        "The moles of HCl did not change, but the measured volume of NaOH did.",
      ],
    ],
    "A",
    "The NaOH was weaker than its label says. More of it was needed, but the student multiplies the larger volume by the original concentration.",
    "Follow the error into the calculation: volume up, moles of base up, concentration of acid up.",
  ),
]);
