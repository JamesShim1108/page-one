import { bank as build, question, stimulus, table } from "../../../kit.js";

const rates = stimulus(
  table(
    "One reaction, with and without an enzyme (made up for practice)",
    [
      "Condition",
      "Activation energy (kJ/mol)",
      "Energy released (kJ/mol)",
      "Rate (relative)",
    ],
    [
      ["No enzyme", "75", "20", "1"],
      ["With enzyme", "25", "20", "1,000,000"],
    ],
  ),
);

export const bank = build("3.1", [
  question(
    "hill",
    1,
    "easy",
    "How does an enzyme speed up a reaction?",
    [
      ["It adds energy to the substrate.", "Enzymes do not supply energy."],
      ["It raises the temperature of the cell.", "The temperature does not change."],
      ["It lowers the activation energy.", null],
      [
        "It makes the products hold less energy.",
        "The energy of the products remains the same.",
      ],
    ],
    "A",
    "With a lower hill to climb, more molecules can react each second.",
    "Consider what has to happen before a reaction can start.",
  ),
  question(
    "fit",
    1,
    "easy",
    "Where does a substrate bind to an enzyme?",
    [
      ["At the active site", null],
      [
        "At any amino acid on the surface",
        "Only one region has the right shape and charge.",
      ],
      [
        "At the end of the protein chain",
        "The position in the chain is not what matters. The folded shape is.",
      ],
      ["At the peptide bonds", "These hold the enzyme’s own amino acids together."],
    ],
    "B",
    "The site has a shape and charge that match the substrate.",
    "It is a pocket.",
  ),
  question(
    "check",
    1,
    "easy",
    "What happens to an enzyme after it has released its products?",
    [
      ["It is broken down into amino acids.", "It is not used up in the reaction."],
      ["It becomes part of the products.", "The products come from the substrate."],
      ["It turns into the substrate.", "Enzyme and substrate are different molecules."],
      ["It can bind another substrate.", null],
    ],
    "A",
    "A catalyst comes out of the reaction unchanged.",
    "Why does a cell need only a little of each enzyme?",
  ),
  question(
    "hill",
    5,
    "medium",
    "Which of the following statements do the data best support?",
    [
      ["The enzyme made the reaction release more energy.", "It is 20 in both rows."],
      ["The enzyme lowered only the activation energy.", null],
      [
        "The enzyme lowered both the activation energy and the energy released.",
        "Only one of these changed.",
      ],
      [
        "The enzyme turned the reaction into one that needs energy.",
        "It still releases 20 kJ/mol.",
      ],
    ],
    "C",
    "The activation energy fell from 75 to 25, and the energy released remained at 20.",
    "Compare the two rows, one column at a time.",
    rates,
  ),
  question(
    "fit",
    6,
    "medium",
    "The active site of an enzyme has several negatively charged R groups. Which substrate is most likely to bind there?",
    [
      ["One with a positive charge in the correct place", null],
      [
        "One with a negative charge in the correct place",
        "Like charges repel each other.",
      ],
      ["One that is entirely nonpolar", "It would not be drawn to a charged site."],
      ["One that is much larger than the site", "It would not fit."],
    ],
    "B",
    "Opposite charges attract, and the shape must match as well.",
    "Shape is only half of the match.",
  ),
  question(
    "fit",
    1,
    "medium",
    "What does “induced fit” mean?",
    [
      ["The substrate is cut until it fits.", "The substrate reacts after it has bound."],
      [
        "The enzyme is stiff, like a lock.",
        "This is the older picture. The enzyme moves.",
      ],
      ["The cell chooses which enzyme to make.", "This concerns controlling genes."],
      ["The enzyme shifts its shape as the substrate binds.", null],
    ],
    "B",
    "The active site closes slightly around the substrate, as a glove does around a hand.",
    "What moves when the two meet?",
  ),
  question(
    "check",
    6,
    "hard",
    "A mutation changes one amino acid that is far from the active site, and the enzyme ceases functioning. What is the best explanation?",
    [
      ["Every amino acid in an enzyme touches the substrate.", "Only a few do."],
      [
        "A mutation always destroys the entire protein.",
        "Many mutations have little effect.",
      ],
      [
        "The change altered how the protein folds, and so the shape of the active site.",
        null,
      ],
      [
        "The enzyme now makes the reaction release less energy.",
        "Enzymes do not change the energy released.",
      ],
    ],
    "B",
    "The active site is made by the folding of the entire chain. A change in one place can move parts that are far away.",
    "What decides the shape of the active site?",
  ),
  question(
    "hill",
    3,
    "hard",
    "A student wants to show that an enzyme, and not something else in a cell extract, speeds up a reaction. Which control is best?",
    [
      ["The same extract, boiled first and then cooled", null],
      [
        "The same extract at a higher temperature",
        "This tests the effect of temperature.",
      ],
      [
        "The substrate with no extract, in another color of tube",
        "This changes two things and does not test the enzyme.",
      ],
      [
        "Twice as much of the same extract",
        "This tests the amount and does not separate the enzyme from the rest.",
      ],
    ],
    "B",
    "Boiling destroys the enzyme’s shape and leaves most other substances in place. If the boiled extract does not work, the enzyme is the likely cause.",
    "How could you remove only the enzyme’s activity?",
  ),
]);
