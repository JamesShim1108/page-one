import { bank as build, question, stimulus, table } from "../../../kit.js";

const jars = stimulus(
  table(
    "Frequency of the red allele in jars of beetles after ten generations. Every jar began at 0.50 (data made up for practice)",
    ["Size of group", "Jar 1", "Jar 2", "Jar 3", "Jar 4"],
    [
      ["10 beetles", "0.95", "0.00", "0.70", "0.25"],
      ["1,000 beetles", "0.52", "0.46", "0.55", "0.49"],
    ],
  ),
);

export const bank = build("7.4", [
  question(
    "chance",
    1,
    "easy",
    "What is genetic drift?",
    [
      ["The movement of alleles between two populations", "This is gene flow."],
      ["A random change in allele frequencies", null],
      ["The survival of the best-adapted individuals", "This is natural selection."],
      ["A change in a gene caused by radiation", "This is a mutation."],
    ],
    "A",
    "Which alleles are passed on is partly a matter of luck.",
    "To drift is to be carried along without a direction.",
  ),
  question(
    "chance",
    1,
    "easy",
    "In which population would genetic drift have the greatest effect?",
    [
      [
        "One with 10,000 individuals",
        "Chance events tend to balance out in a group this large.",
      ],
      ["One with 1,000,000 individuals", "The larger the group, the weaker the drift."],
      ["It would be the same in all of them.", "Drift depends on size."],
      ["One with 20 individuals", null],
    ],
    "B",
    "In a small group, one death or one large family can change the frequencies a great deal.",
    "Toss a coin 10 times, and then 10,000 times. When are you more likely to get 70% heads?",
  ),
  question(
    "flow",
    1,
    "easy",
    "Pollen from one field of flowers is blown to a field far away and fertilizes plants there. Of which concept is this an example?",
    [
      ["Gene flow", null],
      ["A bottleneck", "The population has not become small."],
      ["A founder effect", "No new population has been started."],
      [
        "Genetic drift",
        "Alleles are moving from one place to another here, and this is not just chance within one group.",
      ],
    ],
    "C",
    "Alleles have moved from one population to another.",
    "Alleles are flowing from one field to the other.",
  ),
  question(
    "bottle",
    1,
    "medium",
    "A storm kills all but 12 birds on an island. Which birds lived was a matter of luck. A hundred years later, there are 5,000 birds. What is likely to be true?",
    [
      [
        "They have as much genetic diversity as before the storm.",
        "Numbers recover long before diversity does.",
      ],
      ["They are better adapted to storms.", "The question says that survival was luck."],
      ["They have less genetic diversity than before.", null],
      [
        "They have become a new species.",
        "The information provided does not show that they cannot breed with others.",
      ],
    ],
    "A",
    "This is a bottleneck. The 5,000 birds carry only the alleles that the 12 had, and a few new mutations.",
    "Where did all of the alleles in the 5,000 come from?",
  ),
  question(
    "bottle",
    1,
    "medium",
    "Fifteen people settle on an empty island. One of them carries a rare allele. Two hundred years later, the allele is common there. What is this called?",
    [
      [
        "Natural selection",
        "The information provided does not indicate that the allele was helpful.",
      ],
      ["Gene flow", "No one has moved between the two populations since."],
      ["Artificial selection", "No one chose the trait."],
      ["The founder effect", null],
    ],
    "B",
    "A rare allele can become common by chance, because it was carried by one of only a few founders.",
    "Who founded the population?",
  ),
  question(
    "flow",
    1,
    "medium",
    "What does gene flow usually do to two populations of one species?",
    [
      [
        "It makes them more different from each other.",
        "Sharing alleles does the reverse.",
      ],
      ["It makes them more alike.", null],
      ["It makes one of them die out.", "New alleles often help a population."],
      ["It stops mutations.", "Mutations still occur."],
    ],
    "C",
    "As individuals move and breed, the two populations share alleles, so they do not grow apart.",
    "What happens to two colors of paint if you keep pouring some of each into the other?",
  ),
  question(
    "chance",
    6,
    "medium",
    "Which of the following conclusions do the data support?",
    [
      [
        "Red is a helpful color for beetles.",
        "In some of the small jars, red disappeared.",
      ],
      [
        "Large jars cause mutations.",
        "The information provided does not show a new allele.",
      ],
      ["Allele frequencies vary more in small groups.", null],
      ["Drift occurs only in jars.", "It occurs in all populations."],
    ],
    "A",
    "All of the jars started at 0.50. After ten generations, the small jars ranged from 0.00 to 0.95, and the large ones only from 0.46 to 0.55.",
    "Compare the spread of the numbers in the two rows.",
    jars,
  ),
  question(
    "chance",
    3,
    "hard",
    "Which null hypothesis would fit this experiment?",
    [
      ["The size of the group has no effect on how much frequencies vary.", null],
      [
        "Red beetles will survive better than black ones.",
        "This is a claim about selection and is not a null hypothesis.",
      ],
      [
        "Small jars will lose more alleles than large jars.",
        "This is the alternative hypothesis.",
      ],
      ["Beetles in small jars will be larger.", "Body size was not measured."],
    ],
    "B",
    "A null hypothesis says that the factor makes no difference.",
    "What would a person say who thinks that nothing interesting is going on?",
    jars,
  ),
  question(
    "flow",
    6,
    "hard",
    "A road divides a forest, and the frogs on one side can no longer reach the other. Each side has about 40 frogs. What is most likely to happen to the two populations over many generations?",
    [
      [
        "They will become more alike.",
        "Gene flow has stopped, so nothing keeps them alike.",
      ],
      ["Their allele frequencies will drift apart.", null],
      ["They will both gain alleles from each other.", "They can no longer meet."],
      [
        "They will stay exactly as they are now.",
        "Drift is strong in groups this small.",
      ],
    ],
    "C",
    "Without gene flow, chance changes each small group in its own way. Selection may do the same.",
    "What used to keep them alike? What happens in a small group by chance?",
  ),
  question(
    "bottle",
    6,
    "hard",
    "Two endangered populations each have 200 animals. Population 1 has always been about this size. Population 2 fell to 8 animals and then recovered. Which is more at risk from a new disease, and why?",
    [
      [
        "Population 1, because it has been small for longer",
        "It has had some drift, but it never went through so narrow a bottleneck.",
      ],
      [
        "Neither, because the two have the same number",
        "The same number can hide very different amounts of variation.",
      ],
      [
        "Population 1, because it has more alleles",
        "More alleles make it more likely that some animals can resist.",
      ],
      ["Population 2, because it has fewer alleles", null],
    ],
    "A",
    "All of population 2 comes from 8 animals. If none of them had an allele for resistance, no one has it now.",
    "Which group is more likely to have someone who is different?",
  ),
]);
