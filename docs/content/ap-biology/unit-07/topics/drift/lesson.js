import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("7.4", {
  summary:
    "How mutation, genetic drift, and gene flow change the allele frequencies of populations.",
  minutes: 8,
  learningGoals: [
    "7.4.A Explain how random occurrences affect the genetic makeup of a population.",
    "7.4.B Describe the role of random processes in the evolution of specific populations.",
    "7.4.C Describe the change in the genetic makeup of a population over time.",
  ],
  bigIdea:
    "Chance changes small populations quickly. Movement between populations keeps them alike.",
  context:
    "Natural selection is not the only thing that changes allele frequencies. This lesson adds mutation, drift, and gene flow.",
  sections: [
    section(
      "chance",
      "Drift",
      [
        "Toss a coin ten times, and seven heads would not surprise you. Toss it ten thousand times, and seven thousand heads would. Alleles work in the same way. In a small population, chance can change the frequencies a great deal in one generation. This is genetic drift.",
        table(
          "Frequency of the red allele in jars of beetles. All began at 0.50 (hypothetical data)",
          ["Size of group", "Jar 1", "Jar 2", "Jar 3", "Jar 4"],
          [
            ["10", "0.95", "0.00", "0.70", "0.25"],
            ["1,000", "0.52", "0.46", "0.55", "0.49"],
          ],
        ),
        "In one small jar, red is almost the only color. In another, it is gone. Nothing about red helped or hurt. Drift does not care whether an allele is useful, and it can remove a good one.",
      ],
      "The smaller the group, the stronger the drift.",
    ),
    section(
      "bottle",
      "Bottlenecks and founders",
      [
        image(
          "bottleneck",
          "Three boxes. The first, before, has many dots in five colors. The second, a chance event, has three survivors in two colors. The third, years later, has many dots again but only two colors, labeled 2 alleles, numbers are back.",
          "A bottleneck. Each color is a different allele. Original drawing by Page One.",
          [
            "The numbers have recovered. What has not?",
            "The variety. Three alleles were lost, and only new mutations can add to the two that are left.",
          ],
        ),
        "In a bottleneck, a population shrinks to a few for at least one generation. In a founder effect, a few leave and start a new population somewhere else. In both, a small sample stands in for the whole, and it is rarely a perfect sample.",
        sort(
          "Bottleneck or founder effect?",
          "Sort each case.",
          ["Bottleneck", "Founder effect"],
          [
            [
              "Hunters leave only about 20 seals alive.",
              0,
              "The population itself shrank.",
            ],
            [
              "Fifteen people settle on an empty island.",
              1,
              "A few began a new population.",
            ],
            [
              "A storm blows a few birds to a new chain of islands.",
              1,
              "They start a population of their own.",
            ],
            [
              "A fire kills most of the plants in a meadow by chance.",
              0,
              "The ones left are the parents of the next generation.",
            ],
          ],
        ),
      ],
      "Shrunk, or split off?",
    ),
    section(
      "flow",
      "Gene flow",
      [
        "When individuals or their pollen move from one population to another and breed, they bring alleles with them. This is gene flow. It makes populations more alike. As long as it goes on, they are unlikely to become separate species.",
        table(
          "Four causes of change in allele frequencies",
          ["Cause", "Random?", "What it does"],
          [
            ["Mutation", "yes", "adds new alleles, slowly"],
            [
              "Genetic drift",
              "yes",
              "changes frequencies by chance, most of all in small groups",
            ],
            ["Gene flow", "no rule", "makes populations more alike"],
            ["Natural selection", "no", "makes helpful alleles more common"],
          ],
        ),
      ],
      "Cut off the flow, and populations grow apart.",
    ),
  ],
  terms: {
    "Genetic drift":
      "A random change in allele frequencies, strongest in small populations.",
    "Bottleneck effect":
      "Drift that occurs when a population is sharply reduced in size.",
    "Founder effect": "Drift that occurs when a few individuals start a new population.",
    "Gene flow": "The movement of alleles from one population to another.",
    "Allele frequency":
      "The share of all copies of a gene in a population that are a certain allele.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Drift or selection?",
      body: "A volcano kills most of the lizards on an island. Afterward, a rare green allele is common.",
      transferQuestion: "What would you want to know before you called it drift?",
      feedback:
        "Whether being green helped the lizards to survive. If the survivors were just lucky, this is drift. If green lizards hid better on the new ground, it is selection. The same change in numbers can have either cause.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
