import { bank as build, question, stimulus, table } from "../../../kit.js";

const wheat = stimulus(
  table(
    "Grain lost in two wheat fields in the last outbreak of a fungus (data made up for practice)",
    ["Field", "Planted with", "Loss (%) ±2 SE"],
    [
      ["1", "one variety", "81 ±6"],
      ["2", "a mixture of eight varieties", "22 ±5"],
    ],
  ),
);

export const bank = build("7.11", [
  question(
    "bank",
    1,
    "easy",
    "Why does genetic diversity help a population when conditions change?",
    [
      [
        "It makes every individual stronger.",
        "Some may be weaker under the new conditions.",
      ],
      ["Some individuals may already be able to cope.", null],
      ["It keeps the environment from changing.", "The environment changes in any case."],
      ["It lets individuals change their own genes.", "They cannot."],
    ],
    "A",
    "A population with many alleles is more likely to include some that work in the new conditions.",
    "It is like having many different keys.",
  ),
  question(
    "small",
    1,
    "easy",
    "Which population is most at risk of dying out in a new disease?",
    [
      ["A large one with many alleles", "It is likely to include some that resist."],
      ["A large one that lives in many places", "It is spread out and probably varied."],
      [
        "A small one that has just gained new members from elsewhere",
        "Gene flow has added alleles.",
      ],
      ["A small one with few alleles", null],
    ],
    "B",
    "With little variation, it is likely that no one can resist. With few members, there is little room for loss.",
    "Identify two weaknesses at once.",
  ),
  question(
    "tradeoff",
    1,
    "easy",
    "An allele helps a plant in dry soil and harms it in wet soil. What does this demonstrate?",
    [
      ["The value of an allele depends on the environment.", null],
      [
        "All alleles are harmful somewhere, so none are kept.",
        "This one is kept where it helps.",
      ],
      ["The plant can choose which allele to use.", "It cannot."],
      ["The allele is not real.", "It has effects in both places."],
    ],
    "C",
    "The same allele can be favored in one place and selected against in another.",
    "What changed, the allele or the soil?",
  ),
  question(
    "small",
    1,
    "medium",
    "In 1995, eight female panthers from Texas were released into a small population of panthers in Florida that had heart defects and few young. Why?",
    [
      [
        "To replace the Florida panthers with Texas ones",
        "Eight animals could not do this, and it was not the aim.",
      ],
      ["To teach the Florida panthers how to hunt", "The problems were genetic."],
      ["To bring new alleles into the population", null],
      ["To make the population smaller", "The aim was for it to grow."],
    ],
    "A",
    "The Florida panthers were inbred. New alleles made it less likely that a cub would receive two copies of a harmful one.",
    "What does a small, inbred population need most?",
  ),
  question(
    "bank",
    6,
    "medium",
    "Which field is expected to lose the least grain if a new type of fungus is introduced, and why?",
    [
      [
        "Field 1, because all of its plants are the same",
        "If one is killed by the fungus, the others probably are as well.",
      ],
      ["Both the same, because both are wheat", "They differ in variety."],
      ["Neither, because wheat cannot get a fungus", "The table shows that it can."],
      ["Field 2, because some of its plants may resist", null],
    ],
    "B",
    "In the last outbreak, the mixed field lost 22% and the uniform one lost 81%.",
    "Which field is more likely to have a few lucky plants?",
    wheat,
  ),
  question(
    "bank",
    5,
    "medium",
    "What does the overlap or lack of overlap in the error bars indicate?",
    [
      ["The two fields had the same loss.", "The means are far apart."],
      ["The difference is probably not due to chance.", null],
      ["Field 2 will always lose 22%.", "One study cannot show this."],
      ["The measurements were incorrect.", "Error bars do not show mistakes."],
    ],
    "C",
    "81 ± 6 is 75 to 87, and 22 ± 5 is 17 to 27. The ranges do not overlap.",
    "Work out the two ranges, and compare them.",
    wheat,
  ),
  question(
    "tradeoff",
    6,
    "medium",
    "Bacteria that resist an antibiotic often grow more slowly than others when no antibiotic is present. What is the most likely result if a hospital stops using that antibiotic for several years?",
    [
      [
        "All of the resistant bacteria will die at once.",
        "They grow more slowly but still grow.",
      ],
      ["Resistance will become more common.", "There is no longer anything to favor it."],
      ["Resistance will probably become less common.", null],
      ["Resistance will stay exactly the same.", "The cost of resistance still matters."],
    ],
    "A",
    "Without the drug, resistance is only a cost. The bacteria without it grow faster and take over.",
    "With no antibiotic, who wins the race?",
  ),
  question(
    "small",
    6,
    "hard",
    "A zoo has 40 animals of a rare species. Which breeding plan would preserve the most genetic diversity?",
    [
      ["Give every animal about the same number of young.", null],
      [
        "Breed only the largest and healthiest male with all of the females.",
        "All of the young would share a father.",
      ],
      [
        "Let the animals from one family breed with each other.",
        "This is inbreeding, and it loses alleles.",
      ],
      [
        "Breed only the animals that people most like to see.",
        "This would be artificial selection for looks.",
      ],
    ],
    "B",
    "If every animal contributes, few alleles are lost.",
    "Whose alleles are missing from the next generation in each plan?",
  ),
  question(
    "bank",
    6,
    "hard",
    "In the 1840s, most of the potatoes in Ireland were of one variety, grown from pieces of other potatoes. A fungus-like disease destroyed the crop. How is this outcome related to the way in which potatoes are propagated?",
    [
      [
        "Potatoes grown from pieces have more alleles than others.",
        "Pieces grow by mitosis, so they are copies.",
      ],
      ["The plants were nearly identical, so most could not resist.", null],
      [
        "The disease was caused by the soil.",
        "It was caused by a living thing that spread between plants.",
      ],
      ["Pieces of potato cannot take up water.", "They can grow well."],
    ],
    "C",
    "Growing from pieces is asexual. When the disease could infect one plant, it could infect them all.",
    "How does a new potato plant compare with the one that it was cut from?",
  ),
  question(
    "tradeoff",
    6,
    "hard",
    "On an island, birds with long beaks reach nectar well, and birds with short beaks crack seeds well. Each year, flowers or seeds may be scarce. What is most likely to happen to the two types of beaks?",
    [
      [
        "Long beaks will be lost after one year.",
        "In a year with many flowers, they are favored again.",
      ],
      [
        "Short beaks will be lost after one year.",
        "In a year with many seeds, they are favored again.",
      ],
      [
        "Every bird will grow a beak of medium length.",
        "Beaks do not change to suit the year.",
      ],
      ["Both will remain in the population.", null],
    ],
    "A",
    "The direction of selection keeps changing, so neither allele is removed permanently.",
    "Does the same type of beak win every year?",
  ),
]);
