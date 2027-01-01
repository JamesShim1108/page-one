import { bank as build, question, stimulus, table } from "../../../kit.js";

const steps = stimulus(
  table(
    "Amounts of the molecules in a pathway W → X → Y → Z in normal cells and in mutant cells (relative, made up for practice)",
    ["Molecule", "Normal", "Mutant"],
    [
      ["W", "10", "11"],
      ["X", "8", "95"],
      ["Y", "9", "0"],
      ["Z", "50", "0"],
    ],
  ),
);

export const bank = build("3.3", [
  question(
    "order-costs",
    1,
    "easy",
    "Why does a living cell need a constant supply of energy?",
    [
      ["To stay organized and do work", null],
      ["To keep its reactions from ever starting", "A cell depends on its reactions."],
      [
        "To turn all of its proteins into heat",
        "Heat is released, and it is not the aim.",
      ],
      ["To make energy out of nothing", "Energy cannot be created."],
    ],
    "D",
    "Order is lost unless energy keeps coming in.",
    "What happens to a room that no one tidies?",
  ),
  question(
    "coupling",
    1,
    "easy",
    "What happens when ATP becomes ADP?",
    [
      ["A phosphate is added, and energy is stored.", "This is how ATP is made."],
      ["A sugar is removed, and energy is stored.", "The sugar remains in place."],
      ["A phosphate is removed, and energy is released.", null],
      ["An amino acid is removed, and energy is released.", "ATP has no amino acids."],
    ],
    "A",
    "The cell uses this energy to do work.",
    "The T stands for three, and the D stands for two.",
  ),
  question(
    "pathways",
    1,
    "easy",
    "In a metabolic pathway, what usually becomes of the product of one step?",
    [
      ["It leaves the cell as waste.", "This may happen at the end of a pathway."],
      [
        "It becomes the enzyme for the next step.",
        "Enzymes are proteins that are made separately.",
      ],
      ["It turns back into the first reactant.", "A pathway leads onward."],
      ["It is the reactant for the next step.", null],
    ],
    "B",
    "The steps form a chain.",
    "Consider an assembly line.",
  ),
  question(
    "coupling",
    6,
    "medium",
    "Joining two amino acids needs energy. How can a cell accomplish this?",
    [
      [
        "By waiting until the amino acids gain energy by themselves",
        "Reactions that need energy do not go forward this way.",
      ],
      ["By linking it to the breakdown of ATP", null],
      [
        "By using an enzyme that supplies the energy",
        "Enzymes lower the activation energy and do not supply energy.",
      ],
      [
        "By linking it to another reaction that needs energy",
        "Two costs do not make a payment.",
      ],
    ],
    "C",
    "ATP breakdown releases more energy than the joining needs, so the two together can go forward.",
    "What type of reaction could pay for it?",
  ),
  question(
    "pathways",
    5,
    "medium",
    "Which enzyme is most likely missing in the mutant cells?",
    [
      ["The one that changes W to X", "Plenty of X is made."],
      ["The one that changes Y to Z", "Y would accumulate, and there is none."],
      ["The one that changes Z to W", "This is not a step in the pathway."],
      ["The one that changes X to Y", null],
    ],
    "B",
    "X accumulates to 95, and there is no Y or Z. The line is blocked immediately after X.",
    "Find where the material piles up.",
    steps,
  ),
  question(
    "order-costs",
    6,
    "medium",
    "A student says, “Living things become more ordered as they grow, so they break the laws of energy.” What is the best response?",
    [
      [
        "The student is correct, and life cannot be explained by science.",
        "Life obeys the same laws as everything else.",
      ],
      [
        "The student is incorrect, because living things do not become more ordered.",
        "They do build ordered structures.",
      ],
      ["The student is incorrect, because living things take in energy.", null],
      [
        "The student is correct, but only about organisms that eat other organisms.",
        "The laws hold for all organisms.",
      ],
    ],
    "B",
    "The order inside is paid for by energy from outside, and the surroundings become more disordered.",
    "Is a living thing cut off from its surroundings?",
  ),
  question(
    "pathways",
    6,
    "hard",
    "Glycolysis occurs in the cytosol, needs no oxygen, and is found in nearly all organisms. What does this suggest?",
    [
      ["It arose very early, before the major groups of life split apart.", null],
      [
        "It arose recently and spread as animals moved to new places.",
        "It is found in bacteria and archaea, which are ancient groups.",
      ],
      [
        "It arose separately in each group because all cells need oxygen.",
        "It does not use oxygen.",
      ],
      [
        "It arose in mitochondria and moved to the cytosol later.",
        "Many organisms that have it have no mitochondria.",
      ],
    ],
    "C",
    "A trait that is shared by all groups was probably present in their common ancestor. Early Earth had little oxygen, which also fits.",
    "When could all of these organisms have gotten the same pathway?",
  ),
  question(
    "coupling",
    6,
    "hard",
    "Reaction 1 needs 14 units of energy. Reaction 2 releases 31 units. If a cell couples them, what happens to the energy?",
    [
      [
        "45 units are released, because the two amounts add.",
        "One reaction uses energy that the other releases.",
      ],
      [
        "All 31 units are stored in the product of reaction 1.",
        "Only 14 are needed there.",
      ],
      [
        "17 more units must be supplied before either can go.",
        "Reaction 2 releases more than enough.",
      ],
      ["17 units are left over, and much of this is lost as heat.", null],
    ],
    "C",
    "31 − 14 = 17. Because energy remains, the pair can go forward.",
    "Subtract the cost from the payment.",
  ),
]);
