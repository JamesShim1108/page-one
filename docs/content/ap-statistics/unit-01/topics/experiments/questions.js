import { bank as build, question } from "../../../kit.js";

export const bank = build("1.13", [
  question(
    "four-principles",
    2,
    "easy",
    "What is the primary purpose of random assignment in an experiment?",
    [
      [
        "To choose a sample that represents the population",
        "This is the purpose of random selection.",
      ],
      [
        "To make sure that the subjects do not know their treatment",
        "This is the purpose of blinding.",
      ],
      [
        "To give every subject the same treatment",
        "Then there would be nothing to compare.",
      ],
      ["To make the groups about alike before the treatments begin", null],
    ],
    "A",
    "Chance balances the other variables, so a later difference can be credited to the treatment.",
    "Selection is about who is in the study. Assignment is about who gets what.",
  ),
  question(
    "blinding",
    2,
    "easy",
    "In a study of a headache pill, neither the patients nor the nurses who record the pain know who received the active medication. What is this called?",
    [
      ["Double-blind", null],
      [
        "Single-blind",
        "In a single-blind study, only one of the two groups does not know.",
      ],
      ["Matched pairs", "This is a way to assign treatments."],
      ["Replication", "This means having many units in each group."],
    ],
    "B",
    "Both the subjects and the people who measure the response are blind to the treatments.",
    "Count the groups who do not know.",
  ),
  question(
    "designs",
    2,
    "easy",
    "Each of 25 people tastes two types of juice, in an order chosen by a coin flip, and rates both. Which design is this?",
    [
      [
        "Completely randomized",
        "In that design, each person would taste only one juice.",
      ],
      ["Stratified random sampling", "This is a way to choose a sample."],
      ["Matched pairs", null],
      ["Observational study", "The researcher assigns the order of the treatments."],
    ],
    "A",
    "Each person gets both treatments, so each person is a block of two.",
    "Determine how many treatments one unit gets.",
  ),
  question(
    "why-block",
    2,
    "medium",
    "An experiment will compare two diets for dogs. The dogs are small, medium, or large, and size affects how much weight a dog gains. What is the best design?",
    [
      [
        "Give diet 1 to the small dogs and diet 2 to the others",
        "Size and diet would be confounded.",
      ],
      ["Block by size, and assign the diets at random within each block", null],
      [
        "Let each owner choose a diet, and then compare the dogs by size",
        "Then the diets would not be assigned at random.",
      ],
      [
        "Block by the color of the dogs, and assign the diets at random",
        "Color is not expected to affect weight gain.",
      ],
    ],
    "D",
    "Size affects the response, so blocking by size makes the comparison more precise.",
    "Block on a variable that is related to the response.",
  ),
  question(
    "blinding",
    2,
    "medium",
    "Fifty people with colds took a new syrup, and 41 felt better within five days. Why does this result not demonstrate that the syrup is effective?",
    [
      ["There was no group to compare with.", null],
      [
        "Fifty people are too few for any experiment.",
        "The size is not the main problem.",
      ],
      [
        "The number who felt better was not a percent.",
        "It could easily be changed into one.",
      ],
      [
        "The people should have been healthy at the start.",
        "The syrup is meant for people with colds.",
      ],
    ],
    "B",
    "Many colds get better in five days with no treatment, and people may feel better simply because they were treated.",
    "Determine what would have happened without the syrup.",
  ),
  question(
    "four-principles",
    2,
    "medium",
    "A teacher tests a new method on her morning class and the old method on her afternoon class. Scores are higher in the morning. What is the best criticism?",
    [
      [
        "The scores should have been measured before the methods were used.",
        "This could help, but it is not the main flaw.",
      ],
      [
        "A teacher is not allowed to run an experiment.",
        "The question concerns the design.",
      ],
      [
        "There was no comparison between two methods.",
        "There were two groups and two methods.",
      ],
      [
        "The time of day is confounded with the method, because students were not assigned at random.",
        null,
      ],
    ],
    "A",
    "Students may do better in the morning whatever the method, and the two classes may differ in other ways.",
    "Find another difference between the groups that could explain the result.",
  ),
  question(
    "why-block",
    2,
    "hard",
    "Which of the following statements about blocking is correct?",
    [
      [
        "Blocking replaces random assignment.",
        "Treatments are still assigned at random within each block.",
      ],
      [
        "Blocking lets results apply to a larger population.",
        "This depends on random selection.",
      ],
      [
        "Blocking separates the variation caused by a known variable from the effect of the treatment.",
        null,
      ],
      [
        "Blocking makes sure that all of the subjects have the same response to each treatment.",
        "Subjects still vary within a block.",
      ],
    ],
    "A",
    "This makes it easier to see the effect of the treatment.",
    "Blocking is about precision. Random assignment is about balance.",
  ),
  question(
    "designs",
    4,
    "hard",
    "One hundred adults who answered an ad were randomly assigned to walk or not to walk each day. After 12 weeks, the walkers had lower blood pressure. The difference was larger than chance would explain. What is the best conclusion?",
    [
      [
        "Walking caused lower blood pressure for all adults.",
        "People who answered an ad are not a random sample of all adults.",
      ],
      ["Walking likely caused lower blood pressure for adults like these.", null],
      [
        "Walking is linked to lower blood pressure, but nothing can be said about cause.",
        "The treatments were assigned at random.",
      ],
      [
        "Lower blood pressure caused the adults to walk more.",
        "The walking was assigned by the researchers.",
      ],
    ],
    "A",
    "Random assignment supports a cause. Without random selection, the claim stops at people like the subjects.",
    "Use the two permissions one at a time.",
  ),
]);
