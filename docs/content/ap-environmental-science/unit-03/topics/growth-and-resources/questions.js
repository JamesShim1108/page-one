import { bank as build, question, stimulus, table } from "../../../kit.js";

const yeast = stimulus(
  table(
    "Yeast cells growing in 10 mL of sugar solution (data made up for practice)",
    ["Hours", "0", "4", "8", "12", "16", "20"],
    [["Cells (millions)", "2", "11", "58", "165", "196", "199"]],
  ),
);

export const bank = build("3.5", [
  question(
    "two-shapes",
    1,
    "easy",
    "When does a population show exponential growth?",
    [
      ["When it has reached its carrying capacity", "At K, growth is close to zero."],
      ["When deaths are greater than births", "Then the population shrinks."],
      ["When resources are plentiful", null],
      ["When competition for food is strong", "Competition slows growth."],
    ],
    "A",
    "With enough food and space for all, more individuals lead to more births, and growth speeds up.",
    "Exponential growth happens far below the limit.",
  ),
  question(
    "limits",
    1,
    "easy",
    "Which of these is a density-independent factor?",
    [
      ["A hurricane", null],
      ["A contagious disease", "It spreads more easily in a crowded population."],
      ["Competition for food", "It is stronger when there are more individuals."],
      ["A shortage of nesting sites", "It matters more when there are more birds."],
    ],
    "B",
    "A hurricane has the same force whether 100 or 10,000 animals live in its path.",
    "Ask whether crowding makes the factor stronger.",
  ),
  question(
    "limits",
    6,
    "easy",
    "A population of 800 rabbits has 200 births and 120 deaths in one year. No rabbits move in or out. What is its growth rate?",
    [
      ["25%", "This uses births only."],
      ["8%", "Divide 80 by 800, and then multiply by 100%."],
      ["40%", "This adds births and deaths."],
      ["10%", null],
    ],
    "A",
    "(200 − 120)/800 × 100% = 80/800 × 100% = 10%.",
    "Subtract deaths from births before you divide by the starting population.",
  ),
  question(
    "two-shapes",
    5,
    "medium",
    "Based on the table, during which period did the yeast population add the most cells?",
    [
      ["0 to 4 hours", "It added 9 million cells."],
      ["8 to 12 hours", null],
      ["12 to 16 hours", "It added 31 million cells."],
      ["16 to 20 hours", "It added 3 million cells."],
    ],
    "C",
    "It grew from 58 to 165 million, a gain of 107 million.",
    "Subtract neighboring values. The largest population does not mean the fastest growth.",
    yeast,
  ),
  question(
    "two-shapes",
    5,
    "medium",
    "Based on the table, which statement best explains the numbers from 16 to 20 hours?",
    [
      [
        "The population is growing exponentially.",
        "Exponential growth would get faster and not slower.",
      ],
      ["The cells have stopped using sugar.", "Living cells still need energy."],
      [
        "The population has overshot and is crashing.",
        "The number is still rising slightly.",
      ],
      ["The population is close to its carrying capacity.", null],
    ],
    "C",
    "Growth has almost stopped at about 200 million cells, so sugar or space must be limiting.",
    "Leveling off is the sign of K. A crash would show falling numbers.",
    yeast,
  ),
  question(
    "limits",
    1,
    "medium",
    "Why does a disease often reduce a large, crowded population more than a small, spread-out one?",
    [
      [
        "Large populations always have weaker members.",
        "Size alone does not make individuals weaker.",
      ],
      [
        "Small populations cannot catch diseases.",
        "They can, but the disease spreads more slowly.",
      ],
      ["The disease passes more easily when individuals are close together.", null],
      [
        "The disease is a density-independent factor.",
        "Its effect depends on crowding, so it is density-dependent.",
      ],
    ],
    "B",
    "More contact between individuals means that more of them are infected.",
    "Explain how it spreads. That is what depends on density.",
  ),
  question(
    "two-shapes",
    1,
    "hard",
    "In logistic growth, when does the population add the most individuals per year?",
    [
      ["When it is at about half of the carrying capacity", null],
      ["When it is very small", "There are few parents, so few young are born."],
      ["When it is at the carrying capacity", "Births and deaths are about equal there."],
      ["When it is above the carrying capacity", "It is likely to shrink there."],
    ],
    "C",
    "Halfway up there are many parents, and resources are not yet scarce.",
    "Look for the steepest part of the S-shaped curve.",
  ),
  question(
    "limits",
    4,
    "hard",
    "Students want to test whether the amount of food limits the growth of a population of flour beetles. Which design is best?",
    [
      [
        "Give each jar a different amount of flour and a different number of beetles.",
        "Two things change at once, so the cause would be unclear.",
      ],
      [
        "Give each jar the same amount of flour and count the beetles once.",
        "Without different amounts of food, its effect cannot be seen.",
      ],
      [
        "Keep half of the jars warm and half cold, with equal amounts of flour.",
        "This tests temperature and not food.",
      ],
      ["Start all jars with 20 beetles, and vary only the amount of flour.", null],
    ],
    "A",
    "Only the independent variable, the amount of flour, should differ between the jars.",
    "Check that one thing changes and that the rest is kept the same.",
  ),
]);
