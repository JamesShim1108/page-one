import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.4", {
  summary:
    "How mixtures differ from pure substances, and how mass data can show what is in one.",
  minutes: 7,
  learningGoals: [
    "1.4.A Explain the quantitative relationship between the elemental composition by mass and the composition of substances in a mixture.",
  ],
  bigIdea:
    "A compound’s composition is fixed, but a mixture’s is not. That difference lets you measure how much of a mixture is each part.",
  context:
    "Topic 1.3 went from masses to a formula. Here the formulas are known, and you find the proportions.",
  sections: [
    section(
      "mixtures-vary",
      "Mixtures can have any proportions.",
      [
        "A mixture contains two or more types of molecules or formula units. Salt water can be weak or strong. Air can be humid or dry. Its percent composition can change from sample to sample.",
        table(
          "Pure substance or mixture",
          ["Feature", "Pure substance", "Mixture"],
          [
            ["Particles", "One type of molecule or formula unit", "Two or more types"],
            ["Composition", "Fixed", "Can vary"],
            ["Example", "Sucrose, C₁₂H₂₂O₁₁", "Sugar dissolved in water"],
          ],
        ),
        sort(
          "Pure substance or mixture?",
          "Picture the particles.",
          ["Pure substance", "Mixture"],
          [
            ["Distilled water", 0, "Every particle is an H₂O molecule."],
            [
              "Brass, made of copper and zinc",
              1,
              "The proportion of zinc can vary from one brass to another.",
            ],
            [
              "Carbon dioxide gas",
              0,
              "Every particle is a CO₂ molecule, even though it contains two elements.",
            ],
            ["Air", 1, "It contains N₂, O₂, Ar, and other gases."],
            ["Oxygen gas, O₂", 0, "It is an element with one kind of molecule."],
          ],
        ),
      ],
      "Ask how many kinds of particles there are, not how many elements.",
    ),
    section(
      "purity",
      "Elemental analysis reveals purity.",
      [
        "Suppose you know what a pure compound’s percentages should be. If a sample’s percentages are different, something else is mixed in.",
        "Pure NaCl is 60.7% chlorine by mass. A 10.0 g sample of rock salt contains 5.46 g of chlorine, all of it from NaCl. The NaCl in the sample has a mass of 5.46/0.607 = 9.00 g, so the sample is 90.0% NaCl.",
        order(
          "Find percent purity from one element",
          "Put the steps in order.",
          [
            "Measure the mass of one element in the sample",
            "Find the fraction of that element in the pure compound",
            "Divide to get the mass of the pure compound",
            "Divide by the mass of the sample and multiply by 100",
          ],
          "This works only if the element you measure comes from the compound and not from the impurity.",
        ),
      ],
      "Mass of the compound = mass of the element ÷ its fraction in the pure compound.",
    ),
    section(
      "between-two-values",
      "A mixture of two compounds falls between them.",
      [
        "Pure NaCl is 60.7% Cl, and pure KCl is 47.6% Cl. Any mixture of the two must be between 47.6% and 60.7% Cl. If a sample is 54.1% Cl, about halfway between, then it is about half NaCl by mass.",
        "This gives a fast way to rule out answers. A sample that is 65% Cl cannot be a mixture of only NaCl and KCl.",
        [
          "Reason before you calculate",
          "Compare the sample’s percentage with those of the two pure compounds. It is closer to the one that makes up more of the mixture.",
        ],
      ],
      "The percentage in a mixture lies between those of its parts, and closer to the larger part.",
    ),
  ],
  terms: {
    Mixture:
      "Matter containing two or more types of particles in proportions that can vary.",
    Purity: "The percentage of a sample that is the desired substance.",
    "Elemental analysis": "Measuring the relative amounts of the elements in a sample.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Solutions are mixtures too",
      body: "Unit 3 measures how concentrated a solution is, and Unit 4 uses titration to find how much of a substance is in a mixture.",
      transferQuestion:
        "A sample of sand and CaCO₃ contains 4.0 g of calcium. Pure CaCO₃ is 40.0% Ca. How much CaCO₃ is in the sample?",
      feedback: "4.0/0.400 = 10. g of CaCO₃. The rest of the sample is sand.",
    },
  ],
  sourceIds: ["fiveable", "albert", "princeton"],
});
