import { bank as build, question, stimulus, table } from "../../../kit.js";

const ionized = stimulus(
  table(
    "Particles in 0.10 M solutions of two acids (data made up for practice)",
    ["Acid", "Percent that has ionized"],
    [
      ["HX", "100%"],
      ["HY", "1.3%"],
    ],
  ),
);

export const bank = build("4.8", [
  question(
    "proton-transfer",
    1,
    "easy",
    "What is a Brønsted-Lowry base?",
    [
      ["A particle that donates a proton", "This is an acid."],
      ["A particle that accepts a proton", null],
      [
        "A particle that contains OH",
        "NH₃ is a base and has no OH, and alcohols have OH but are not strong bases.",
      ],
      ["A particle that loses an electron", "This is oxidation."],
    ],
    "A",
    "Bases take H⁺ from acids.",
    "The definition is about what the particle does rather than about its formula.",
  ),
  question(
    "conjugates",
    1,
    "easy",
    "What is the conjugate base of HNO₂?",
    [
      ["H₂NO₂⁺", "This adds a proton, so it is the conjugate acid."],
      ["NO₂", "Removing H⁺ leaves a charge of 1−."],
      ["OH⁻", "This is the conjugate base of water."],
      ["NO₂⁻", null],
    ],
    "B",
    "Remove one H⁺ from HNO₂, and NO₂⁻ is left.",
    "When H⁺ leaves, its electron stays. Therefore, the charge decreases by 1.",
  ),
  question(
    "proton-transfer",
    1,
    "easy",
    "In HClO + H₂O ⇌ ClO⁻ + H₃O⁺, what does water do?",
    [
      ["It acts as a base, because it accepts a proton.", null],
      [
        "It acts as an acid, because it donates a proton.",
        "Water becomes H₃O⁺, so it gains a proton.",
      ],
      [
        "It acts only as the solvent, because it does not react.",
        "Water turns into H₃O⁺.",
      ],
      [
        "It acts as an acid, because H₃O⁺ is formed.",
        "H₃O⁺ is the acid that forms from water. Water itself is the base.",
      ],
    ],
    "D",
    "H₂O becomes H₃O⁺, so it has taken a proton from HClO.",
    "Compare H₂O with H₃O⁺, the product that looks like it.",
  ),
  question(
    "conjugates",
    1,
    "medium",
    "In CN⁻ + H₂O ⇌ HCN + OH⁻, which are the two conjugate acid-base pairs?",
    [
      ["CN⁻ and H₂O; HCN and OH⁻", "These are the two reactants and the two products."],
      ["CN⁻ and OH⁻; H₂O and HCN", "These pair the two bases and the two acids."],
      ["HCN and CN⁻; H₂O and OH⁻", null],
      ["HCN and H₂O; CN⁻ and H⁺", "HCN and H₂O do not differ by one H⁺."],
    ],
    "B",
    "HCN and CN⁻ differ by one H⁺, and so do H₂O and OH⁻.",
    "Each pair has one member on each side of the arrow.",
  ),
  question(
    "conjugates",
    1,
    "medium",
    "Which substance is the conjugate acid of HPO₄²⁻?",
    [
      ["PO₄³⁻", "This is the conjugate base, with one H⁺ less."],
      ["H₂PO₄⁻", null],
      ["H₃PO₄", "This has two more H⁺ than HPO₄²⁻."],
      ["H₂PO₄²⁻", "Adding H⁺ raises the charge by 1."],
    ],
    "A",
    "Add one H⁺: one more H, and the charge goes from 2− to 1−.",
    "Acid means one more H⁺. Change both the formula and the charge.",
  ),
  question(
    "strong-and-weak",
    4,
    "medium",
    "Which of the following statements about the two acids is best supported by the table?",
    [
      [
        "HX is a weak acid, and HY is a strong acid.",
        "HX ionizes completely, so it is strong.",
      ],
      [
        "Both are strong acids, because both solutions are 0.10 M.",
        "Concentration does not decide strength.",
      ],
      [
        "In the HY solution, most of the acid is in the form of Y⁻ ions.",
        "Only 1.3% has ionized.",
      ],
      ["In the HY solution, most of the acid is in the form of HY molecules.", null],
    ],
    "C",
    "Only 1.3% of HY has ionized, so 98.7% is still HY. This is a weak acid.",
    "Strength is the fraction that ionizes.",
    ionized,
  ),
  question(
    "strong-and-weak",
    6,
    "medium",
    "A student says, “A 0.001 M solution of HCl is a weak acid, because it is so dilute.” What is the best correction?",
    [
      [
        "HCl is a strong acid at any of these concentrations, because it ionizes completely.",
        null,
      ],
      [
        "The student is correct, because strength depends on the number of moles per liter.",
        "Strength depends on the fraction that ionizes.",
      ],
      [
        "HCl becomes strong again only if water is removed from the solution.",
        "HCl is strong in dilute solutions as well.",
      ],
      [
        "HCl is neither strong nor weak until it reacts with a base.",
        "It ionizes in water without any other base.",
      ],
    ],
    "B",
    "Strong means that all of the HCl ionizes. Dilute means that there is little of it in each liter.",
    "Use one word for each idea: strong or weak, and concentrated or dilute.",
  ),
  question(
    "proton-transfer",
    6,
    "hard",
    "HCO₃⁻ can act as an acid or as a base. In which equation does it act as an acid?",
    [
      ["HCO₃⁻ + H₃O⁺ → H₂CO₃ + H₂O", "HCO₃⁻ gains a proton here, so it is a base."],
      ["HCO₃⁻ + HF ⇌ H₂CO₃ + F⁻", "HF gives a proton to HCO₃⁻, so HCO₃⁻ is a base."],
      ["HCO₃⁻ + OH⁻ → CO₃²⁻ + H₂O", null],
      ["HCO₃⁻ + H₂O ⇌ H₂CO₃ + OH⁻", "HCO₃⁻ takes a proton from water, so it is a base."],
    ],
    "D",
    "HCO₃⁻ becomes CO₃²⁻, so it has lost a proton.",
    "Consider the product with carbon. CO₃²⁻ means that H⁺ was lost, and H₂CO₃ means that H⁺ was gained.",
  ),
]);
