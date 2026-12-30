import { bank as build, question, stimulus, table } from "../../../kit.js";

const plots = stimulus(
  table(
    "Number of trees of each species in two forest plots (invented data for practice)",
    ["Species", "Plot X", "Plot Y"],
    [
      ["Oak", "92", "26"],
      ["Maple", "3", "24"],
      ["Pine", "3", "25"],
      ["Birch", "2", "25"],
    ],
  ),
);

export const bank = build("2.1", [
  question(
    "three-levels",
    1,
    "easy",
    "Which is an example of genetic diversity?",
    [
      ["A valley with a lake, a forest, and a meadow", "This is habitat diversity."],
      ["Corn plants that differ in how well they survive drought", null],
      [
        "A coral reef that is home to more than 400 species of fish",
        "This is species diversity.",
      ],
      [
        "A pond with more frogs than turtles",
        "This compares the numbers of two species.",
      ],
    ],
    "C",
    "Genetic diversity is variation among members of the same species. All of the plants are corn.",
    "Determine whether the variation is within one species or among several.",
  ),
  question(
    "why-it-matters",
    1,
    "easy",
    "Hunting reduces a seal population to 30 animals. After it is protected, it grows to 100,000. Why might it still be at risk from a new disease?",
    [
      [
        "The larger population has used up its food.",
        "Nothing suggests a shortage of food.",
      ],
      [
        "Protected animals cannot catch diseases.",
        "Protection from hunting does not prevent disease.",
      ],
      [
        "The seals have become a different species.",
        "A bottleneck does not create a new species in so short a time.",
      ],
      ["The seals have little genetic diversity.", null],
    ],
    "A",
    "A bottleneck removes much of the genetic variation, and growing in number does not bring it back quickly.",
    "Look past the size of the population. What matters is how many different genes it carries.",
  ),
  question(
    "three-levels",
    5,
    "medium",
    "Which of the following statements about the plots in the table is correct?",
    [
      ["They have the same species richness, but Plot Y has greater evenness.", null],
      [
        "Plot Y has greater species richness than Plot X.",
        "Both plots have four species.",
      ],
      [
        "Plot X has greater evenness, because it has more oaks.",
        "One species dominates Plot X, so its evenness is low.",
      ],
      [
        "They have the same species richness and also the same species evenness.",
        "The counts are nearly equal in Plot Y and very unequal in Plot X.",
      ],
    ],
    "B",
    "Richness counts species: 4 in each plot. Evenness compares their numbers, which are nearly equal only in Plot Y.",
    "Richness ignores how many trees there are of each kind.",
    plots,
  ),
  question(
    "habitat-loss",
    1,
    "medium",
    "A large forest is divided by roads into small pieces. Which species is most likely to disappear first?",
    [
      [
        "A mouse that eats many different types of seeds and insects",
        "It is a generalist with a small territory.",
      ],
      [
        "A crow that also lives in farms and towns",
        "It is a generalist that uses other habitats.",
      ],
      ["An owl that hunts one type of vole over a wide area", null],
      [
        "A weed that grows along the edges of roads",
        "The roads create more of its habitat.",
      ],
    ],
    "A",
    "The owl is a specialist and needs a large amount of space, so it faces both types of risk.",
    "Identify a narrow diet and a large territory together.",
  ),
  question(
    "why-it-matters",
    1,
    "medium",
    "Why is an ecosystem with many species more likely to recover from a disruption than one with few?",
    [
      [
        "Its species never compete with one another.",
        "Species in diverse ecosystems do compete.",
      ],
      ["If some species are lost, others may be able to fill their roles.", null],
      [
        "Disruptions do not happen in diverse ecosystems.",
        "Fires, storms, and droughts affect all ecosystems.",
      ],
      [
        "Its food web has fewer connections that can break.",
        "Diverse ecosystems have more connections, and that helps them recover.",
      ],
    ],
    "D",
    "With several pollinators, for example, plants can still reproduce when one kind disappears.",
    "Diversity does not prevent the disruption. It helps the ecosystem to recover afterward.",
  ),
  question(
    "three-levels",
    6,
    "medium",
    "A sample of stream insects contains 60 mayflies, 25 beetles, and 15 midges. What percent of the insects are mayflies?",
    [
      ["25%", "This is the percent that are beetles."],
      ["33%", "This assumes that the three groups are the same size."],
      ["150%", "This divides 60 by 40, the number of other insects."],
      ["60%", null],
    ],
    "B",
    "The total is 60 + 25 + 15 = 100, and 60/100 = 60%.",
    "Divide by all of the insects rather than by the number of groups.",
  ),
  question(
    "habitat-loss",
    7,
    "hard",
    "A city must build a road through a forest where a bobcat population lives. Which plan would best protect the bobcats’ genetic diversity?",
    [
      ["Build wildlife crossings that link the two sides", null],
      [
        "Fence both sides of the road along its whole length",
        "Fences prevent crashes but would separate the two groups completely.",
      ],
      [
        "Feed the bobcats on each side of the road",
        "Food may keep them alive, but the two groups would still be isolated from each other.",
      ],
      [
        "Move all of the bobcats to the smaller side of the forest",
        "Less habitat would support fewer bobcats.",
      ],
    ],
    "B",
    "Crossings let bobcats from the two sides breed, which keeps genes moving between them.",
    "The goal is genetic diversity, so the plan must let animals mix and not only survive.",
  ),
  question(
    "why-it-matters",
    4,
    "hard",
    "Researchers want to test whether genetic diversity helps seagrass recover from heat. Which design is best?",
    [
      [
        "Heat plots of seagrass in summer and plots of algae in winter",
        "The species and the season both differ, so the cause would be unclear.",
      ],
      [
        "Observe one diverse plot for ten years without heating it",
        "There is no comparison and no heat treatment.",
      ],
      [
        "Plant plots with 1, 3, or 6 genetic types, heat all of them equally, and measure regrowth",
        null,
      ],
      [
        "Plant 6 genetic types in every plot, and heat the plots by different amounts",
        "This tests the amount of heat rather than genetic diversity.",
      ],
    ],
    "D",
    "The number of genetic types is the independent variable. Everything else, including the heat, is the same.",
    "Change the variable in the question, which is diversity, and hold the heat constant.",
  ),
]);
