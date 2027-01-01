import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("7.3", {
  summary:
    "How humans change populations through selective breeding, and how this compares with natural selection.",
  minutes: 6,
  learningGoals: ["7.3.A Explain how humans can affect diversity within a population."],
  bigIdea:
    "Breeders cannot make a trait. They can only choose among the ones that turn up.",
  context:
    "Darwin opened his book with pigeons. He wanted readers to see something that they already believed before he asked them to believe something new.",
  sections: [
    section(
      "breeding",
      "Choosing the parents",
      [
        "In artificial selection, people decide which individuals breed. The rules are the same as in nature. There must be variation, and it must be inherited. Only the judge is different.",
        table(
          "Mean hairs per leaf (hypothetical data)",
          ["Generation", "Hairiest 10% bred", "Parents chosen at random"],
          [
            ["1", "11", "11"],
            ["2", "16", "12"],
            ["3", "22", "11"],
            ["4", "27", "11"],
          ],
        ),
        "The selected group went from 11 to 27. The random group did not change, so the light, the soil, and the season were not the cause.",
        order(
          "Breed a sweeter carrot",
          "Put the steps in order.",
          [
            "Grow many carrots, and measure the sugar in each one.",
            "Choose the sweetest to be the parents.",
            "Grow their seeds, and measure again.",
            "Repeat for many generations.",
          ],
          "If the sugar stops rising, the group may have run out of variation.",
        ),
      ],
      "Vary, choose, breed, and repeat.",
    ),
    section(
      "compare",
      "The same process, another judge",
      [
        sort(
          "Who is doing the choosing?",
          "Sort each case.",
          ["Natural selection", "Artificial selection"],
          [
            [
              "A farmer keeps seeds from the plants with the largest ears of corn.",
              1,
              "The farmer chooses the parents.",
            ],
            [
              "Hawks catch the mice that are easiest to see.",
              0,
              "Predators set the pressure.",
            ],
            [
              "Racehorses are mated with other winners.",
              1,
              "The breeders chose for speed.",
            ],
            [
              "Bacteria that resist a drug survive in a patient.",
              0,
              "Nobody meant to choose them. The drug is part of their environment.",
            ],
          ],
        ),
        "The last one is worth a second look. People changed the environment, but nobody picked the resistant bacteria to be parents. It is natural selection in a place that humans made.",
      ],
      "Artificial means that people pick the parents on purpose.",
    ),
    section(
      "cost",
      "What breeding costs",
      [
        "To get a trait quickly, breeders use few parents. Other alleles are lost on the way. Many purebred dogs share inherited illnesses, because a pup is more likely to receive the same harmful allele from both sides.",
        "The same is true in a field. If every plant is nearly identical, a disease that can kill one can kill all of them.",
      ],
      "The more narrowly you choose, the less variation is left.",
    ),
  ],
  terms: {
    "Artificial selection": "Selection in which people choose which individuals breed.",
    Inbreeding:
      "Breeding between close relatives, which makes it more likely that offspring get two copies of the same allele.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Describe a trend from a table",
      body: "A question says, “Describe the effect of selection on the number of hairs.”",
      transferQuestion: "What makes the answer complete?",
      feedback:
        "Give the direction, the numbers, and the comparison: “The mean number of hairs rose from 11 to 27 over four generations in the selected plants, and stayed at about 11 in the plants bred at random.”",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
