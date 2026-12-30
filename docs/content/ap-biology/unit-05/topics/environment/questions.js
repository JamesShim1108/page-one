import { bank as build, question, stimulus, table } from "../../../kit.js";

const yarrow = stimulus(
  table(
    "Mean height of cuttings from one yarrow plant, grown at three heights above sea level (data made up for practice)",
    ["Height above sea level", "Mean height (cm)", "±2 SE"],
    [
      ["30 m", "50", "5"],
      ["1,400 m", "24", "4"],
      ["3,000 m", "32", "5"],
    ],
  ),
);

export const bank = build("5.5", [
  question(
    "same",
    1,
    "easy",
    "What is phenotypic plasticity?",
    [
      ["A change in the DNA of a population over time", "This is evolution."],
      ["The ability of one genotype to give different phenotypes", null],
      ["The hiding of one allele by another", "This is dominance."],
      [
        "The ability of a gene to move from one chromosome to another",
        "The gene remains where it is.",
      ],
    ],
    "D",
    "The genes remain the same, and the conditions change what they lead to.",
    "“Plastic” here means that it can be shaped.",
  ),
  question(
    "cases",
    1,
    "easy",
    "Two hydrangeas are cut from the same plant, so they have the same genes. One has blue flowers, and the other has pink. What most likely explains the difference?",
    [
      [
        "One of them has more chromosomes.",
        "Both come from one plant and are genetically the same.",
      ],
      ["Crossing over occurred in one of them.", "Cuttings grow by mitosis."],
      [
        "One is dominant, and the other is recessive.",
        "Alleles are dominant or recessive, and these plants have the same ones.",
      ],
      ["They grow in soils of different pH.", null],
    ],
    "A",
    "The acidity of the soil affects how much aluminum the plant takes up, and this changes the color.",
    "If the genes are the same, look outside the plant.",
  ),
  question(
    "cases",
    1,
    "easy",
    "In many turtles, eggs kept in warm sand become females, and eggs kept in cooler sand become males. What decides the sex of these turtles?",
    [
      ["The temperature of the nest", null],
      [
        "The number of eggs in the nest",
        "The information provided does not indicate that the number matters.",
      ],
      ["The mitochondria in the egg", "These do not differ between warm and cool nests."],
      ["The Y chromosome of the father", "This is how it works in humans."],
    ],
    "C",
    "An egg with the same genes could go either way. The conditions decide.",
    "What was different for the two sets of eggs?",
  ),
  question(
    "cases",
    6,
    "medium",
    "A Himalayan rabbit is white with black ears and feet. The enzyme that makes its black pigment works only below about 33 °C. A patch of fur on its back is shaved, and an ice pack is kept there while the fur grows back. Predict the color of the new fur.",
    [
      [
        "White, because the genes have not changed",
        "The genes are the same, but the enzyme can now work there.",
      ],
      [
        "White, because the cold destroys the enzyme",
        "It is heat that stops this enzyme from working.",
      ],
      ["Black, because the enzyme works at the lower temperature", null],
      ["Black, because the ice causes a mutation", "Nothing has changed the DNA."],
    ],
    "A",
    "The rabbit’s back is usually too warm for the enzyme. When it is cooled, the cells there can make pigment, as they do in the ears.",
    "Why are the ears black? Now do the same to the back.",
  ),
  question(
    "test",
    3,
    "medium",
    "In this experiment, why did the researchers use cuttings from a single plant at all three heights?",
    [
      ["To make sure that the plants grew quickly", "Speed of growth is not the reason."],
      [
        "To give each group a different genotype",
        "Cuttings of one plant have the same genotype.",
      ],
      [
        "To include as many alleles as possible",
        "One plant has at most two alleles of each gene.",
      ],
      ["To keep the genes the same in every group", null],
    ],
    "B",
    "If the genes are the same, any difference in height must come from the conditions.",
    "What do the researchers want to rule out?",
    yarrow,
  ),
  question(
    "test",
    5,
    "medium",
    "Which of the following statements do the data support?",
    [
      [
        "Plants grown at 3,000 m have different genes from the others.",
        "All of the plants are cuttings from one.",
      ],
      ["The same genotype gives different heights in different places.", null],
      [
        "Every plant grows best at 1,400 m.",
        "Only this one was tested, and it was shortest there.",
      ],
      [
        "Height is decided by genes alone.",
        "The same genes gave three different heights.",
      ],
    ],
    "C",
    "The means run from 24 cm to 50 cm, and the genotype did not change.",
    "What was the same, and what changed?",
    yarrow,
  ),
  question(
    "test",
    5,
    "medium",
    "Which two means are likely to differ, judging by the error bars (±2 SE)?",
    [
      ["30 m and 3,000 m only", "1,400 m is also clearly different from 30 m."],
      [
        "None, because all of the plants are related",
        "Being related does not keep the means from differing.",
      ],
      ["30 m and 1,400 m", null],
      [
        "1,400 m and 3,000 m are the only two",
        "Their ranges are 20 to 28 and 27 to 37, so they overlap.",
      ],
    ],
    "A",
    "At 30 m the range is 45 to 55, and at 1,400 m it is 20 to 28. They do not overlap.",
    "Work out each range, and look for a pair that does not overlap.",
    yarrow,
  ),
  question(
    "same",
    6,
    "hard",
    "A family moves from a cloudy city to a sunny one, and everyone’s skin becomes darker. Their next child is born in the new city. Which prediction is best supported?",
    [
      ["The child will inherit the ability to tan and not the tan.", null],
      [
        "The parents’ eggs and sperm now carry new alleles for dark skin.",
        "Sunlight changes the amount of pigment in the skin and does not write new alleles.",
      ],
      [
        "The child’s skin will not respond to sunlight.",
        "The child inherits the same ability to respond.",
      ],
      [
        "The child will be born darker because the parents are now darker.",
        "A tan does not change the alleles in eggs and sperm.",
      ],
    ],
    "C",
    "The parents’ change is in expression. What they pass on is the genotype, with its range of possible results.",
    "What is in an egg or a sperm cell?",
  ),
  question(
    "same",
    6,
    "hard",
    "A student writes, “A population of hares evolved this week, because they all turned white when it snowed.” What is the error in this reasoning?",
    [
      ["Hares cannot change color.", "Some kinds do, with the season."],
      ["The frequencies of the alleles did not change.", null],
      [
        "Evolution occurs only in a single animal.",
        "It occurs in populations rather than in individuals.",
      ],
      ["White fur is not a phenotype.", "The color of fur can be seen, so it is one."],
    ],
    "C",
    "The same hares, with the same genes, grew a different coat. Evolution is a change in the genes of a population over generations.",
    "What has to change for evolution to occur?",
  ),
  question(
    "test",
    3,
    "hard",
    "A researcher thinks that the food a tadpole eats affects the size of its jaws. Which design tests this best?",
    [
      [
        "Compare tadpoles from two ponds that have different food.",
        "The ponds may differ in many other ways, and so may the genes.",
      ],
      [
        "Feed one tadpole meat and measure its jaws.",
        "There is nothing to compare it with.",
      ],
      [
        "Feed all of the tadpoles the same food at two temperatures.",
        "This tests temperature.",
      ],
      ["Split the tadpoles of one mother between two diets.", null],
    ],
    "A",
    "Using one family keeps the genes similar, and only the food differs between the groups.",
    "Change one thing, and keep the genes as alike as you can.",
  ),
]);
