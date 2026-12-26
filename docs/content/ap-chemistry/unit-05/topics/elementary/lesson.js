import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.4", {
  summary:
    "For one special kind of reaction, you may take the rate law straight from the equation.",
  minutes: 5,
  learningGoals: [
    "5.4.A Represent an elementary reaction as a rate law expression using stoichiometry.",
  ],
  bigIdea: "In an elementary reaction, the coefficients are the orders.",
  context:
    "In Topic 5.2, you were told never to take orders from the equation. Here is the exception, and the reason for it.",
  sections: [
    section(
      "one-step",
      "What you see is what happens",
      [
        "An elementary reaction happens in a single step. Its equation is not a summary. It is a list of the particles that really meet.",
        "Take the elementary reaction NO + O₃ → NO₂ + O₂. One NO has to hit one O₃. Double the NO, and there are twice as many collisions. So rate = k[NO][O₃].",
        "For 2 NO₂ → NO₃ + NO, two NO₂ molecules have to meet. Double [NO₂], and each of the twice as many molecules has twice as many partners. The rate is multiplied by 4, so rate = k[NO₂]².",
      ],
      "One step: count the particles.",
    ),
    section(
      "molecularity",
      "One, two, or hardly ever three",
      [
        table(
          "How many particles meet?",
          ["Kind of step", "Example", "Rate law"],
          [
            ["Unimolecular", "O₃ → O₂ + O", "k[O₃]"],
            ["Bimolecular", "NO + O₃ → NO₂ + O₂", "k[NO][O₃]"],
            ["Bimolecular", "2 NO₂ → NO₃ + NO", "k[NO₂]²"],
            ["Termolecular", "2 NO + O₂ → 2 NO₂", "k[NO]²[O₂]"],
          ],
        ),
        "Three particles almost never hit each other at the same moment. When you see a rate law of order 3, suspect that the reaction really happens in several steps.",
        sort(
          "May you use the coefficients?",
          "Read what you are told about each reaction.",
          ["Yes", "No, you need data"],
          [
            ["An elementary step: Cl + O₃ → ClO + O₂", 0, "Rate = k[Cl][O₃]."],
            [
              "The overall reaction: 2 H₂O₂ → 2 H₂O + O₂",
              1,
              "An overall reaction may have many steps.",
            ],
            [
              "The slow step of a mechanism: 2 NO₂ → NO₃ + NO",
              0,
              "Every step of a mechanism is elementary.",
            ],
            [
              "The combustion of propane: C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O",
              1,
              "Six molecules do not meet at once.",
            ],
          ],
        ),
      ],
      "Look for the word “elementary.”",
    ),
  ],
  terms: {
    "Elementary reaction": "A reaction that happens in a single step.",
    Molecularity: "The number of particles that come together in an elementary step.",
    Termolecular: "Involving three particles at once. Such steps are rare.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "The word that gives permission",
      body: "Two questions show the same equation, 2 A + B → C. Only one of them says “elementary.”",
      transferQuestion: "What may you write in each case?",
      feedback:
        "For the elementary one, rate = k[A]²[B]. For the other one, only rate = k[A]ᵐ[B]ⁿ, where m and n come from data.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
