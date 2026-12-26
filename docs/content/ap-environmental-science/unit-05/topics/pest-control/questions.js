import { bank as build, question, stimulus, table } from "../../../kit.js";

const beetles = stimulus(
  table(
    "Potato beetles killed by the same dose of one insecticide (made up for practice)",
    ["Year of use", "Share killed"],
    [
      ["1", "98%"],
      ["3", "91%"],
      ["5", "70%"],
      ["7", "42%"],
      ["9", "18%"],
    ],
  ),
);

export const bank = build("5.6", [
  question(
    "kinds",
    1,
    "easy",
    "What does a herbicide kill?",
    [
      ["Insects", "An insecticide kills insects."],
      ["Weeds", null],
      ["Rats", "A rodenticide kills rats."],
      ["Fungi", "A fungicide kills fungi."],
    ],
    "A",
    "“Herb” refers to plants. Farmers use herbicides on plants that compete with the crop.",
    "Think of the word “herb.”",
  ),
  question(
    "kinds",
    1,
    "easy",
    "What is the main benefit of pesticides for farmers?",
    [
      ["They add nutrients to the soil.", "Fertilizers do this."],
      ["They make irrigation unnecessary.", "They do not supply water."],
      ["They increase the number of bees.", "They can kill bees."],
      ["They reduce crop damage and so raise yields.", null],
    ],
    "C",
    "With fewer pests, less of the crop is eaten or crowded out.",
    "What happens to a crop that insects do not eat?",
  ),
  question(
    "resistance",
    1,
    "medium",
    "How does a population of insects become resistant to an insecticide?",
    [
      ["Insects that already have a helpful gene survive.", null],
      [
        "The poison gives every insect a new gene to use.",
        "The gene was already present in a few insects.",
      ],
      [
        "Insects learn to avoid the fields that are sprayed.",
        "Learning is not passed on through genes.",
      ],
      [
        "Each insect gets used to the poison over time.",
        "One insect does not become resistant. The population changes.",
      ],
    ],
    "B",
    "The spray kills the insects without the gene. The survivors breed, so the gene becomes common.",
    "Which insects are the parents of the next generation?",
  ),
  question(
    "resistance",
    5,
    "medium",
    "What is the best explanation for the change shown in the table?",
    [
      [
        "The farmers used a smaller dose each year.",
        "The title says that the dose was the same.",
      ],
      [
        "The beetles moved to another crop.",
        "The table shows the share of the beetles that died.",
      ],
      ["Resistant beetles became a larger share of the population.", null],
      [
        "The insecticide killed all of the resistant beetles first.",
        "Those are the ones that survived.",
      ],
    ],
    "D",
    "The same dose killed 98% at first and only 18% after nine years. The population had changed.",
    "The dose stayed the same. What changed?",
    beetles,
  ),
  question(
    "resistance",
    6,
    "medium",
    "Of 5,000 beetles in year 7, about how many would survive the spray?",
    [
      ["2,100", "This is the number that would die."],
      ["420", "Check the place value. 42% of 5,000 is 2,100."],
      ["58", "This is the percent that survive and not the number."],
      ["2,900", null],
    ],
    "A",
    "42% die, so 58% survive. 5,000 × 0.58 = 2,900.",
    "First find the percent that survive.",
    beetles,
  ),
  question(
    "resistance",
    1,
    "medium",
    "What is the pesticide treadmill?",
    [
      [
        "A machine that spreads pesticide on fields",
        "The term is a comparison, and no machine is meant.",
      ],
      ["A cycle of resistant pests and more pesticide", null],
      [
        "A plan to use fewer chemicals on a field each year",
        "On the treadmill, farmers use more.",
      ],
      [
        "A test that shows how fast insects can move",
        "The term is about farmers and chemicals.",
      ],
    ],
    "A",
    "Each new spray selects for resistance, so farmers must spray more or change to something stronger.",
    "On a treadmill, you run and stay in the same place.",
  ),
  question(
    "gmo",
    1,
    "medium",
    "What is a benefit of a crop that is engineered to resist insects?",
    [
      [
        "It increases the genetic diversity of the crop.",
        "Planting one seed everywhere lowers diversity.",
      ],
      [
        "It can never be eaten by any insect.",
        "It targets certain insects, and those can become resistant.",
      ],
      ["It can be grown with less insecticide.", null],
      [
        "It removes the need for water.",
        "Resistance to insects has nothing to do with water.",
      ],
    ],
    "A",
    "The plant protects itself, so farmers can spray less.",
    "Why would a farmer spray a plant that kills caterpillars by itself?",
  ),
  question(
    "gmo",
    7,
    "hard",
    "A region replaces 40 local kinds of corn with one engineered variety. What is a likely unintended consequence?",
    [
      ["One new disease could spread through the whole crop.", null],
      [
        "Every insect pest in the region disappears for good.",
        "Pests can adapt, and new ones can arrive.",
      ],
      ["Soil turns to salt.", "Salinization comes from irrigation."],
      [
        "Yields fall to zero in the first year.",
        "Farmers adopt these seeds because yields are good.",
      ],
    ],
    "D",
    "The plants are genetically alike, so a disease that can infect one can infect them all.",
    "What is lost when 40 varieties become one?",
  ),
]);
