import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.7", {
  summary:
    "How a series of elementary steps forms a mechanism consistent with the overall equation.",
  minutes: 6,
  learningGoals: ["5.7.A Identify the components of a reaction mechanism."],
  bigIdea: "The steps of a mechanism must add up to the overall equation.",
  context:
    "Most reactions are not elementary. They happen in several small steps, one after another.",
  sections: [
    section(
      "add",
      "Add up the steps",
      [
        table(
          "How chlorine atoms destroy ozone",
          ["Step", "Equation"],
          [
            ["1", "Cl + O₃ → ClO + O₂"],
            ["2", "ClO + O → Cl + O₂"],
            ["Overall", "O₃ + O → 2 O₂"],
          ],
        ),
        order(
          "Get the overall equation from the steps",
          "Put the steps in order.",
          [
            "Write all of the reactants on the left and all of the products on the right.",
            "Cross out what is the same on both sides: Cl and ClO.",
            "Combine what is left: O₂ + O₂ = 2 O₂.",
            "Write O₃ + O → 2 O₂, and compare it with the known equation.",
          ],
          "If the sum does not match the overall equation, the mechanism is wrong.",
        ),
      ],
      "Add, cancel, and compare.",
    ),
    section(
      "cast",
      "Intermediate or catalyst?",
      [
        "Two kinds of substances appear in the steps but not in the overall equation. An intermediate is made first and used up later, like ClO. A catalyst is used first and made again later, like Cl.",
        sort(
          "Which one is it?",
          "Steps: (1) H₂O₂ + I⁻ → H₂O + IO⁻  (2) H₂O₂ + IO⁻ → H₂O + O₂ + I⁻",
          ["Reactant", "Product", "Intermediate", "Catalyst"],
          [
            ["I⁻", 3, "It is used in step 1 and comes back in step 2."],
            ["IO⁻", 2, "It is made in step 1 and used in step 2."],
            ["H₂O₂", 0, "It is used in both steps and never made."],
            ["O₂", 1, "It is made and never used."],
          ],
        ),
        [
          "First made, or first used?",
          "Go through the steps in order. If a substance shows up first as a product, it is an intermediate. If it shows up first as a reactant and comes back, it is a catalyst.",
        ],
      ],
      "Made, then used: intermediate. Used, then made: catalyst.",
    ),
    section(
      "evidence",
      "You can never prove one",
      [
        "Several mechanisms may add up to the same equation. An experiment can rule some of them out. If you detect ClO in the mixture, that supports a mechanism in which ClO is an intermediate.",
      ],
      "Finding the intermediate supports the story.",
    ),
  ],
  terms: {
    "Reaction mechanism": "The series of elementary steps by which a reaction happens.",
    Intermediate: "A substance that is made in one step and used up in a later one.",
    Catalyst: "A substance that speeds up a reaction and is not used up overall.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Two tests for a mechanism",
      body: "A proposed mechanism has to pass two checks.",
      transferQuestion: "What are they?",
      feedback:
        "The steps have to add up to the overall balanced equation, and the rate law that they predict has to match the one found by experiment. The next two topics are about the second check.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
